import { cached } from './cache.ts';
import { buildMapStats, describeMap, extractMediaUrls, resolveDescription, summarizeHourly, summarizeMetrics, thumbnailVariants } from './media.ts';

import { creditMeter, LIVE_TTL_MS, QuotaExceededError, STATIC_TTL_MS } from './quota.ts';

const TTL = 15 * 60 * 1000;
const EPIC = 'https://api.fortnite.com/ecosystem/v1';
const FYI = 'https://hnnpaewhugfyoomcuiyg.supabase.co/functions/v1';
const GENRES = { tycoon: 'simulation-tycoon', horreur: 'horror', deathrun: 'deathrun-platformer', parkour: 'deathrun-platformer', battle_royale: 'battle-royale', pve: 'adventure-rpg', rp: 'roleplaying-social', music: 'music-rhythm', puzzle: 'strategy', autre: 'party-mini-games' };
const POPULAR = ['shooter', 'simulation-tycoon', 'survival', 'party-mini-games'];
async function json(url) {
  creditMeter.charge();
  const response = await fetch(url, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw Object.assign(new Error(`Source Créatif indisponible (${response.status})`), { status: response.status });
  return await response.json();
}
async function batches(items, callback, size = 8) {
  const results = [];
  for (let i = 0; i < items.length; i += size) results.push(...await Promise.all(items.slice(i, i + size).map(callback)));
  return results;
}
export async function thumbnailHD(url) {
  if (!url || !/^https:\/\/cdn-[\w-]+\.qstv\.on\.epicgames\.com\//.test(url)) return url || null;
  const candidate = url.replace(/landscape_comp_s(?:_b)?\.jpeg$/, 'landscape_comp.jpeg');
  if (candidate === url) return url;
  return await cached(`thumbnail:${candidate}`, STATIC_TTL_MS, async () => {
    const response = await fetch(candidate, { method: 'HEAD', signal: AbortSignal.timeout(5000) }).catch(() => null);
    return response?.ok && response.headers.get('content-type')?.startsWith('image/') ? candidate : url;
  });
}
function category(tags = []) {
  tags = tags.map(tag => String(tag).trim().toLocaleLowerCase());
  const rules = [['tycoon', 'tycoon'], ['horror', 'horreur'], ['deathrun', 'deathrun'], ['parkour', 'parkour'], ['battle royale', 'battle_royale'], ['pve', 'pve'], ['roleplay', 'rp'], ['music', 'music'], ['puzzle', 'puzzle']];
  return rules.find(([tag]) => tags.some(value => value === tag || value.includes(tag)))?.[1] || 'autre';
}
// Métadonnées statiques (titre, description, visuels) : séparées des stats, rafraîchies au plus tous les 30 jours.
async function islandMeta(code) {
  return await cached(`meta:${code}`, STATIC_TTL_MS, async () => {
    try {
      return await json(`${EPIC}/islands/${code}`);
    } catch (error) {
      if (error?.status === 404) return null;
      throw error;
    }
  });
}
// Stats live : rafraîchies à la demande seulement (cache 48 h), jamais par cron.
async function islandLive(code) {
  return await cached(`live:${code}`, LIVE_TTL_MS, () => json(`${FYI}/public-ccu?code=${code}`));
}
function settledValue(result) {
  if (result.status === 'fulfilled') return result.value;
  if (result.reason instanceof QuotaExceededError) throw result.reason;
  return null;
}
export async function islandSnapshot(code) {
  if (!/^\d{4}-\d{4}-\d{4}$/.test(code)) return null;
  return await cached(`island:${code}`, LIVE_TTL_MS, async () => {
    const [epic, fyi] = await Promise.allSettled([islandMeta(code), islandLive(code)]);
    const meta = settledValue(epic);
    const live = settledValue(fyi);
    if (!meta && !live?.title) return null;
    const known = Number.isFinite(live?.ccu) && live?.updatedAt && Date.now() - Date.parse(live.updatedAt) < 3600000;
    const thumbnail = live?.thumbnailUrl || null;
    const image = await thumbnailHD(thumbnail);
    return { id: `api_${code}`, map_code: code, title: meta?.title || live?.title || code,
      creator_name: meta?.creatorCode || live?.creatorName || 'Créateur non fourni',
      image_url: image, thumbnail_url: thumbnail, live_players: known ? live.ccu : null,
      last_synced_at: known ? live.updatedAt : null, category: category(meta?.tags), tags: meta?.tags || [],
      created_in: meta?.createdIn || null, description: meta?.description || meta?.longDescription || live?.description || '', earns_payout: meta?.earnsPayout ?? null, media_urls: extractMediaUrls(meta, live), is_api: true, players_kind: 'peak_ccu_10_minutes',
      source: 'Epic Games + fortnite.fyi', cached_at: new Date().toISOString() };
  });
}
async function download(options) {
  const search = String(options.search || '').trim().slice(0, 100);
  const selected = String(options.category || 'all');
  const mode = options.mode === 'recent' ? 'recent' : 'popular';
  let cursor = {};
  if (options.cursor) {
    try {
      cursor = JSON.parse(String(options.cursor));
    } catch {
      cursor = {};
    }
  }
  let candidates = [], next = null, total = null;
  if (search) {
    if (/^\d{4}-\d{4}-\d{4}$/.test(search)) candidates = [{ code: search }];
    else {
      const result = await json(`${FYI}/public-island-search?q=${encodeURIComponent(search)}&limit=24`);
      candidates = (result.results || []).slice(0, 24);
    }
  } else if (mode === 'recent') {
    const result = await json(`${EPIC}/islands?size=24${cursor.after ? `&after=${encodeURIComponent(cursor.after)}` : ''}`);
    candidates = result.data || [];
    if (result.meta?.page?.nextCursor) next = JSON.stringify({ after: result.meta.page.nextCursor });
  } else {
    const genres = GENRES[selected] ? [GENRES[selected]] : POPULAR;
    const settledPages = await Promise.allSettled(genres.map(async genre => {
      if (cursor.done?.includes(genre)) return { genre, data: [], meta: {} };
      const params = new URLSearchParams({ size: String(Math.floor(24 / genres.length)) });
      if (cursor[genre]) params.set('after', cursor[genre]);
      if (cursor.at) params.set('at', cursor.at);
      return { genre, ...await json(`${EPIC}/genres/${genre}/rankings?${params}`) };
    }));
    const pages = settledPages
      .filter(result => result.status === 'fulfilled')
      .map(result => result.value);
    if (!pages.length) throw new Error('Classements Créatif temporairement indisponibles');
    const nextState = { at: pages.find(p => p.meta?.snapshot)?.meta.snapshot || cursor.at, done: [...(cursor.done || [])] };
    for (const page of pages) {
      candidates.push(...(page.data || []).map(i => ({ code: i.islandCode, rank: i.rank, genre: page.genre })));
      if (page.meta?.page?.nextCursor) nextState[page.genre] = page.meta.page.nextCursor;
      else if (!nextState.done.includes(page.genre)) nextState.done.push(page.genre);
    }
    if (genres.some(genre => nextState[genre])) next = JSON.stringify(nextState);
    if (genres.length === 1) total = pages[0].meta?.total ?? null;
  }
  candidates = [...new Map(candidates.map(item => [item.code, item])).values()];
  const results = await batches(candidates, async candidate => {
    const map = await islandSnapshot(candidate.code);
    return map ? { ...map, thumbnail_url: map.thumbnail_url || candidate.thumbnail || null,
      image_url: map.image_url || await thumbnailHD(candidate.thumbnail), rank: candidate.rank ?? null, genre: candidate.genre ?? null } : null;
  });
  const items = results.filter(Boolean).filter(map => !search || selected === 'all' || map.category === selected);
  return { items, total, has_more: !!next, next_cursor: next, mode, cached_at: new Date().toISOString(),
    source: 'Epic Games + fortnite.fyi', players_kind: 'peak_ccu_10_minutes' };
}
export async function creativePage(options = {}) {
  return await cached(`creative:${JSON.stringify({ search: options.search || '', category: options.category || 'all', mode: options.mode || 'popular', cursor: options.cursor || null })}`, TTL, () => download(options));
}
export async function enrichMaps(maps) {
  return await batches(maps, async map => {
    const snapshot = await islandSnapshot(map.map_code);
    return { ...map, api_title: snapshot?.title || null, api_creator: snapshot?.creator_name || null,
      api_thumbnail: snapshot?.image_url || null, api_thumbnail_url: snapshot?.thumbnail_url || null,
      gallery: [...new Set([...(map.gallery || []), map.image_url, map.thumbnail_url, snapshot?.image_url, snapshot?.thumbnail_url,
        ...thumbnailVariants(snapshot?.image_url), ...(snapshot?.media_urls || []), ...extractMediaUrls(map)]
        .filter(url => typeof url === 'string' && /^https:\/\//i.test(url)))].slice(0, 12),
      live_players: snapshot?.live_players ?? null,
      last_synced_at: snapshot?.last_synced_at || null, api_description: snapshot?.description || null,
      players_kind: 'peak_ccu_10_minutes' };
  });
}
async function imageExists(url) {
  return await cached(`media:${url}`, STATIC_TTL_MS, async () => {
    const response = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(5000) }).catch(() => null);
    return Boolean(response?.ok && response.headers.get('content-type')?.startsWith('image/'));
  }).catch(() => false);
}
async function islandMetrics(code) {
  return await cached(`metrics:${code}`, LIVE_TTL_MS, async () => summarizeMetrics(await json(`${EPIC}/islands/${code}/metrics/day`))).catch(() => ({}));
}
async function islandHourly(code) {
  return await cached(`hourly:${code}`, LIVE_TTL_MS, async () => summarizeHourly(await json(`${EPIC}/islands/${code}/metrics/hour`))).catch(() => summarizeHourly(null));
}

/** Relevé CCU léger pour la collecte périodique : une seule requête par île (série horaire Epic). */
export async function islandCcuSample(code) {
  const hourly = summarizeHourly(await json(`${EPIC}/islands/${code}/metrics/hour`));
  return hourly.latestCcu != null ? { code, ccu: hourly.latestCcu, peak24h: hourly.peak24h, at: hourly.latestAt } : null;
}

/**
 * Fiche complète : visuels vérifiés côté serveur (jamais d'URL morte), métriques, stats et description réelle.
 * `options.fetchDescription(code)` : source officielle optionnelle (service Liens Epic) ; `options.history` : relevés stockés.
 */
export async function islandDetails(code, base = null, options = {}) {
  // Quota atteint : on sert le cache (ou la fiche stockée) sans nouvel appel sortant.
  const snapshot = await islandSnapshot(code).catch(error => {
    if (error instanceof QuotaExceededError && base) return null;
    throw error;
  });
  if (!snapshot && !base) return null;
  const filled = Object.fromEntries(Object.entries(base || {}).filter(([, value]) => value != null && value !== '' && !(Array.isArray(value) && !value.length)));
  const map = { ...(snapshot || {}), ...filled };
  const [metrics, hourly, official, verified] = await Promise.all([
    islandMetrics(code),
    islandHourly(code),
    snapshot?.description ? Promise.resolve(snapshot.description) : Promise.resolve(options.fetchDescription?.(code)).catch(() => null),
    (async () => {
      const candidates = [...new Set([
        ...thumbnailVariants(snapshot?.image_url), ...thumbnailVariants(snapshot?.thumbnail_url),
        ...(snapshot?.media_urls || []), ...extractMediaUrls(base),
      ])].slice(0, 12);
      const checks = await Promise.all(candidates.map(async url => (await imageExists(url)) ? url : null));
      return checks.filter(Boolean);
    })(),
  ]);
  const { description, source } = resolveDescription(
    { api: official, stored: base?.description },
    () => describeMap({ ...map, metrics }),
  );
  return {
    ...map,
    gallery: verified,
    image_url: verified[0] || map.image_url || null,
    metrics,
    stats: buildMapStats({ live: snapshot?.live_players ?? null, metrics, hourly, history: options.history }),
    views: map.views ?? metrics.plays ?? null,
    votes: map.votes ?? map.likes ?? metrics.favorites ?? null,
    description,
    description_source: source,
  };
}