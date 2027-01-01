import { islandCcuSample } from './creative.ts';
import { creditMeter } from './quota.ts';

const RETENTION_DAYS = 30;
const TOUCH_INTERVAL_MS = 6 * 3600_000;
// Suivi limité au Top 10, une fois par jour : ~300 crédits/mois.
const MAX_TRACKED_PER_RUN = 10;
const BATCH = 8;

/** Relevés stockés + pic historique d'une map ; une lecture échouée ne doit jamais casser la fiche. */
export async function loadHistory(base44, code) {
  const [samples, peak] = await Promise.all([
    base44.entities.FortniteMapSnapshot.filter({ map_code: code }, { sort: '-taken_at', limit: 96 }).catch(() => null),
    base44.entities.FortniteMapPeak.filter({ map_code: code }, { limit: 1 }).catch(() => null),
  ]);
  const record = peak?.items?.[0] || null;
  return {
    snapshots: (samples?.items || []).map(item => ({ t: item.taken_at, ccu: Number(item.ccu) })).reverse(),
    peakAllTime: record?.peak_all_time > 0 ? Number(record.peak_all_time) : null,
    peakAllTimeAt: record?.peak_all_time_at || null,
    since: record?.tracking_since || null,
    record,
  };
}

/** Inscrit la map au suivi (première consultation) et rafraîchit `last_seen_at` au plus toutes les 6 h. */
export async function touchTracking(base44, code, record) {
  const now = new Date().toISOString();
  if (!record) {
    await base44.asServiceRole.entities.FortniteMapPeak.create({ map_code: code, tracking_since: now, last_seen_at: now });
  } else if (!record.last_seen_at || Date.now() - Date.parse(record.last_seen_at) > TOUCH_INTERVAL_MS) {
    await base44.asServiceRole.entities.FortniteMapPeak.update(record.id, { last_seen_at: now });
  }
}

/**
 * Collecte quotidienne : une requête Epic (série horaire) par map du Top 10 du catalogue (jamais plus de
 * 10 maps par passage). Elle s'arrête dès que le coupe-circuit mensuel est atteint. Les relevés de plus
 * de 30 jours sont purgés.
 */
export async function snapshotActiveMaps(base44) {
  const db = base44.asServiceRole.entities;
  const [curated, viewed] = await Promise.all([
    db.FortniteMap.filter({ is_approved: true }, { sort: '-live_players', limit: MAX_TRACKED_PER_RUN }).catch(() => null),
    db.FortniteMapPeak.filter({}, { sort: '-last_seen_at', limit: MAX_TRACKED_PER_RUN }).catch(() => null),
  ]);
  const peaks = new Map((viewed?.items || []).map(item => [item.map_code, item]));
  const codes = [...new Set((curated?.items || []).map(item => item.map_code))]
    .filter(code => /^\d{4}-\d{4}-\d{4}$/.test(code || ''))
    .slice(0, MAX_TRACKED_PER_RUN);

  let stored = 0;
  for (let i = 0; i < codes.length; i += BATCH) {
    if (creditMeter.isBlocked()) break;
    await Promise.all(codes.slice(i, i + BATCH).map(async code => {
      const sample = await islandCcuSample(code).catch(() => null);
      if (!sample) return;
      const recent = await db.FortniteMapSnapshot.filter({ map_code: code }, { sort: '-taken_at', limit: 1 }).catch(() => null);
      if (recent?.items?.[0]?.taken_at === sample.at) return;
      await db.FortniteMapSnapshot.create({ map_code: code, ccu: sample.ccu, peak_24h: sample.peak24h ?? sample.ccu, taken_at: sample.at });
      stored += 1;
      const candidate = Math.max(sample.ccu, sample.peak24h ?? 0);
      const record = peaks.get(code) || (await db.FortniteMapPeak.filter({ map_code: code }, { limit: 1 }).catch(() => null))?.items?.[0];
      const now = new Date().toISOString();
      if (!record) await db.FortniteMapPeak.create({ map_code: code, peak_all_time: candidate, peak_all_time_at: sample.at, tracking_since: now, last_sampled_at: now });
      else await db.FortniteMapPeak.update(record.id, { last_sampled_at: now, ...(candidate > (record.peak_all_time || 0) ? { peak_all_time: candidate, peak_all_time_at: sample.at } : {}) });
    }));
  }

  const cutoff = new Date(Date.now() - RETENTION_DAYS * 86_400_000).toISOString();
  const old = await db.FortniteMapSnapshot.filter({ taken_at: { $lt: cutoff } }, { limit: 200 }).catch(() => null);
  for (const item of old?.items || []) await db.FortniteMapSnapshot.delete(item.id).catch(() => {});
  return { tracked: codes.length, stored, purged: old?.items?.length || 0, blocked: creditMeter.isBlocked() };
}
