import { createResponseCache } from '../../shared/responseCache.ts';
import { escapeXml, urlsetXml } from '../../shared/sitemapXml.ts';
import { xmlResponse } from '../../shared/sitemapHttp.ts';
import { GTA6_SYNC_SOURCES, syncGta6Source, type Gta6SyncKey } from '../../shared/gta6Wiki.ts';

const SITE_URL = 'https://matrix-hub.app';
const URLS_PER_FILE = 5000;
const readCached = createResponseCache({ maxEntries: 4 });

/** Fiches GTA VI synchronisées depuis le GTA Wiki (déjà filtrées : visuel + description exploitable). */
async function buildUrlset() {
  const keys = Object.keys(GTA6_SYNC_SOURCES) as Gta6SyncKey[];
  const results = await Promise.all(keys.map(async (key) => ({ key, ...(await syncGta6Source(key)) })));
  if (results.every((result) => result.entries.length === 0)) throw new Error('GTA VI wiki: aucune fiche');
  const seen = new Set<string>();
  const urls: string[] = [];
  for (const { key, entries } of results) {
    for (const entry of entries) {
      const loc = `${SITE_URL}/gta-6/${key}/${encodeURIComponent(entry.id)}`;
      if (seen.has(loc)) continue;
      seen.add(loc);
      urls.push(`  <url><loc>${escapeXml(loc)}</loc><priority>0.5</priority></url>`);
    }
  }
  return urlsetXml(urls.slice(0, URLS_PER_FILE));
}

export default async function (req: Request) {
  try {
    const result = await readCached('gta6', buildUrlset);
    return xmlResponse(result.body, req, result.cache, 'gta6');
  } catch (error) {
    console.error('sitemapGta6', error?.message || error);
    // Jamais de faux sitemap vide en HTTP 200 : les robots réessaieront.
    return Response.json({ error: 'Sitemap temporarily unavailable' }, { status: 503, headers: { 'Cache-Control': 'no-store', 'Retry-After': '60' } });
  }
}
