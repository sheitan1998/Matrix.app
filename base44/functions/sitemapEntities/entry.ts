import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { createResponseCache } from '../../shared/responseCache.ts';
import { escapeXml, urlsetXml, sitemapIndexXml } from '../../shared/sitemapXml.ts';
import { xmlResponse } from '../../shared/sitemapHttp.ts';
import { entityPath, normalizeMapCode } from '../../shared/entity.ts';

const SITE_URL = 'https://matrix-hub.app';
const URLS_PER_FILE = 5000;
const FS_FILES = 6;
const KINDS = ['fs-mod', 'fortnite-cosmetic', 'fortnite-map', 'rl-item'];
const SOURCES = { 'fs-mod': 'farmingModApi', 'fortnite-cosmetic': 'fortniteApi', 'rl-item': 'rocketLeagueApi' };
const readCached = createResponseCache({ maxEntries: 64 });
// Curseur de début de chaque tranche de maps (page -> curseur), rempli au fil des lectures.
const mapCursors = new Map<number, string | null>([[1, null]]);

async function remote(kind: string, page: number) {
  const response = await fetch(`${SITE_URL}/functions/${SOURCES[kind]}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'getSitemapEntries', page }),
    signal: AbortSignal.timeout(25_000),
  });
  if (!response.ok) throw Object.assign(new Error(`${kind} sitemap source ${response.status}`), { status: response.status });
  return await response.json();
}

const urlEntry = (path: string, priority: number, lastmod?: string) =>
  `  <url><loc>${escapeXml(SITE_URL + path)}</loc>${lastmod ? `<lastmod>${escapeXml(lastmod)}</lastmod>` : ''}<priority>${priority.toFixed(1)}</priority></url>`;

/** Maps Creative : uniquement les maps approuvées avec code valide et titre (garde-fou thin content). */
async function mapPage(base44, page: number) {
  const query = { is_approved: { $ne: false } };
  const read = (cursor: string | null) => base44.asServiceRole.entities.FortniteMap.filter(query, {
    sort: 'created_date', limit: URLS_PER_FILE, fields: ['map_code', 'title', 'is_featured', 'updated_date'], ...(cursor ? { cursor } : {}),
  });
  let current = 1;
  while (current < page && mapCursors.has(current + 1)) current += 1;
  let result = await read(mapCursors.get(current) ?? null);
  while (current < page) {
    if (!result.has_more || !result.next_cursor) return [];
    current += 1;
    mapCursors.set(current, result.next_cursor);
    result = await read(result.next_cursor);
  }
  return (result.items || [])
    .filter(map => normalizeMapCode(map.map_code) && String(map.title || '').trim())
    .map(map => urlEntry(entityPath('fortnite-map', normalizeMapCode(map.map_code)), map.is_featured ? 0.8 : 0.4, map.updated_date ? new Date(map.updated_date).toISOString().slice(0, 10) : undefined));
}

async function buildIndex(base44) {
  const files: string[] = [];
  const add = (kind: string, count: number) => {
    for (let page = 1; page <= Math.max(1, count); page += 1) files.push(`${SITE_URL}/functions/sitemapEntities?kind=${kind}&page=${page}`);
  };
  add('fs-mod', FS_FILES);
  const [cosmetics, items, maps] = await Promise.allSettled([
    remote('fortnite-cosmetic', 1),
    remote('rl-item', 1),
    base44.asServiceRole.entities.FortniteMap.count({ is_approved: { $ne: false } }),
  ]);
  add('fortnite-cosmetic', cosmetics.status === 'fulfilled' ? Math.ceil((cosmetics.value.total || 0) / URLS_PER_FILE) : 1);
  add('rl-item', items.status === 'fulfilled' ? Math.ceil((items.value.total || 0) / URLS_PER_FILE) : 1);
  add('fortnite-map', maps.status === 'fulfilled' ? Math.ceil(Number(maps.value || 0) / URLS_PER_FILE) : 1);
  return sitemapIndexXml(files);
}

async function buildPage(base44, kind: string, page: number) {
  if (kind === 'fortnite-map') return urlsetXml(await mapPage(base44, page));
  const { urls = [] } = await remote(kind, page);
  return urlsetXml(urls.slice(0, URLS_PER_FILE).map(entry => urlEntry(entry.path, entry.priority ?? 0.5)));
}

export default async function (req: Request) {
  try {
    const params = new URL(req.url).searchParams;
    const kind = params.get('kind');
    const page = Number(params.get('page') || 1);
    if (kind && (!KINDS.includes(kind) || !Number.isSafeInteger(page) || page < 1)) {
      return Response.json({ error: 'kind/page invalides' }, { status: 400, headers: { 'Cache-Control': 'no-store' } });
    }
    const key = kind ? `${kind}:${page}` : 'index';
    const result = await readCached(key, async () => {
      const base44 = createClientFromRequest(req);
      return kind ? await buildPage(base44, kind, page) : await buildIndex(base44);
    });
    return xmlResponse(result.body, req, result.cache, key);
  } catch (error) {
    console.error('sitemapEntities', error?.message || error);
    // Jamais de faux sitemap vide en HTTP 200 : les robots réessaieront.
    return Response.json({ error: 'Sitemap temporarily unavailable' }, { status: 503, headers: { 'Cache-Control': 'no-store', 'Retry-After': '60' } });
  }
}
