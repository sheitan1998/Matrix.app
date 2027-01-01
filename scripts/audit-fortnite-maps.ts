// Audit des maps Fortnite : images et descriptions par map, avant/après enrichissement.
// Usage : node scripts/audit-fortnite-maps.ts [nombre]   (réseau requis : api.fortnite.com + fortnite.fyi)
import { describeMap, extractMediaUrls, summarizeMetrics, thumbnailVariants } from '../base44/functions/fortniteApi/media.ts';
import { fortniteMapToEntity } from '../base44/shared/entity.ts';

const EPIC = 'https://api.fortnite.com/ecosystem/v1';
const FYI = 'https://hnnpaewhugfyoomcuiyg.supabase.co/functions/v1';
const get = async (url: string) => { const r = await fetch(url, { signal: AbortSignal.timeout(15000) }).catch(() => null); return r?.ok ? r.json() : null; };
const exists = async (url: string) => { const r = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(5000) }).catch(() => null); return Boolean(r?.ok && r.headers.get('content-type')?.startsWith('image/')); };

const size = Number(process.argv[2]) || 30;
const list = await get(`${EPIC}/genres/shooter/rankings?size=${size}`) || await get(`${EPIC}/islands?size=${size}`);
const codes: string[] = (list?.data || []).map((entry: any) => entry.islandCode || entry.code).filter(Boolean);

const rows = [];
for (const code of codes) {
  const [meta, live, metricsPayload] = await Promise.all([get(`${EPIC}/islands/${code}`), get(`${FYI}/public-ccu?code=${code}`), get(`${EPIC}/islands/${code}/metrics/day`)]);
  if (!meta && !live?.title) continue;
  const thumbnail = live?.thumbnailUrl || null;
  const description = meta?.description || meta?.longDescription || live?.description || '';
  const map: any = {
    map_code: code, title: meta?.title || live?.title, creator_name: meta?.creatorCode || live?.creatorName, category: 'autre', tags: meta?.tags || [],
    created_in: meta?.createdIn, image_url: thumbnail, thumbnail_url: thumbnail, description,
  };
  const before = fortniteMapToEntity(map);
  const candidates = [...new Set([...thumbnailVariants(thumbnail), ...extractMediaUrls(meta, live)])];
  const verified = (await Promise.all(candidates.map(async url => (await exists(url)) ? url : null))).filter(Boolean);
  const metrics = summarizeMetrics(metricsPayload);
  const after = fortniteMapToEntity({ ...map, gallery: verified, metrics, description: description || describeMap({ ...map, metrics }) });
  rows.push({ before, after });
}
const avg = (pick: (row: any) => number) => (rows.reduce((sum, row) => sum + pick(row), 0) / rows.length).toFixed(2);
console.log(JSON.stringify({
  maps: rows.length,
  imagesPerMapBefore: avg(row => row.before.images.length),
  imagesPerMapAfter: avg(row => row.after.images.length),
  mapsWithImageBefore: rows.filter(row => row.before.images.length).length,
  mapsWithImageAfter: rows.filter(row => row.after.images.length).length,
  descriptionsBefore: rows.filter(row => row.before.description.length >= 40).length,
  descriptionsAfter: rows.filter(row => row.after.description.length >= 40).length,
  avgDescriptionCharsBefore: avg(row => row.before.description.length),
  avgDescriptionCharsAfter: avg(row => row.after.description.length),
  avgFactsBefore: avg(row => row.before.facts.length),
  avgFactsAfter: avg(row => row.after.facts.length),
  indexableBefore: rows.filter(row => row.before.indexable).length,
  indexableAfter: rows.filter(row => row.after.indexable).length,
}, null, 2));
