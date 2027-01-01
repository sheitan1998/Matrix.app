import { createClientFromRequest } from 'npm:@base44/sdk@0.8.52';
import { getCatalogPage, getCatalog, clearCatalogCache } from './catalog.ts';
import { creativePage, enrichMaps, islandDetails, islandSnapshot } from './creative.ts';
import { loadHistory, snapshotActiveMaps, touchTracking } from './history.ts';
import { cached } from './cache.ts';
import { creditMeter, LIVE_TTL_MS, MONTHLY_CREDIT_LIMIT, STATIC_TTL_MS } from './quota.ts';
import { waitUntil } from 'base44:runtime';
import { createApiCache, dataResponse } from "../../shared/apiCache.ts";
import { createEntityCache, entityErrorResponse, entityResponse, EntityNotFoundError } from "../../shared/entityCache.ts";
import { entityPath, entitySlug, fortniteCosmeticToEntity, fortniteMapToEntity, normalizeMapCode } from "../../shared/entity.ts";
import { rateLimitByIp } from "../../shared/security.ts";

// ─── In-memory cache (shared module, fn: prefix) ───
const { getCached: rawGetCached, setCached: rawSetCached, purgeAll: rawPurgeAll } = createApiCache(120);
const CACHE_PREFIX = 'fn:';
function getCached(key, ttlMinutes) { return rawGetCached(CACHE_PREFIX + key, ttlMinutes * 60 * 1000); }
function setCached(key, data) { rawSetCached(CACHE_PREFIX + key, data); }
function purgeAllCache() { rawPurgeAll(CACHE_PREFIX); clearCatalogCache(); }

// ─── Config ───
let configPending = null;
async function getConfig(base44, fresh = false) {
  const cached = !fresh && getCached('config', 1);
  if (cached) return cached.value;
  const load = async () => {
    const result = await base44.asServiceRole.entities.FortniteConfig.filter({}, { limit: 1 });
    const value = result.items?.[0] || null;
    setCached('config', { value });
    return value;
  };
  if (fresh) return await load();
  if (!configPending) configPending = load().finally(() => { configPending = null; });
  return await configPending;
}

// ─── Compteur mensuel de crédits (coupe-circuit) : persisté dans FortniteConfig, réconcilié au plus tous les 5 min ───
let creditsHydratedAt = 0;
async function hydrateCredits(base44) {
  if (Date.now() - creditsHydratedAt < 300_000) return;
  creditsHydratedAt = Date.now();
  try {
    const record = (await base44.asServiceRole.entities.FortniteConfig.filter({}, { limit: 1 })).items?.[0];
    if (!record) return;
    creditMeter.hydrate({ month: record.credits_month, used: record.credits_used });
    let lastSaved = Date.now();
    creditMeter.onChange(usage => {
      if (Date.now() - lastSaved < 10_000 && usage.used < MONTHLY_CREDIT_LIMIT) return;
      lastSaved = Date.now();
      waitUntil(base44.asServiceRole.entities.FortniteConfig.update(record.id, { credits_month: usage.month, credits_used: usage.used }).catch(() => {}));
    });
  } catch { /* compteur en mémoire seulement */ }
}

// ─── EOS OAuth (client_credentials) ───
async function getEosToken(config) {
  const cached = getCached('eos_token', 55);
  if (cached) return cached;

  const basicAuth = btoa(`${config.client_id}:${config.client_secret}`);
  const res = await fetch('https://api.epicgames.dev/auth/v1/oauth/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Authorization': `Basic ${basicAuth}`,
    },
    body: `grant_type=client_credentials&deployment_id=${config.sandbox_id}`,
    signal: AbortSignal.timeout(10000),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`EOS auth failed (${res.status}): ${text}`);
  }
  const data = await res.json();
  setCached('eos_token', data.access_token);
  return data.access_token;
}

// ─── Player stats (fortnite-api.com, needs API key) ───
async function getPlayerStats(pseudo, apiKey) {
  if (!apiKey) {
    return { error: 'Les statistiques joueur ne sont pas configurées.', code: 'KEY_NOT_CONFIGURED' };
  }
  const headers = { 'Accept': 'application/json' };
  headers['Authorization'] = apiKey;
  const res = await fetch(`https://fortnite-api.com/v2/stats/br/v2?name=${encodeURIComponent(pseudo)}`, {
    headers,
    signal: AbortSignal.timeout(15000),
  });
  if (res.status === 401) return { error: 'La clé du service de statistiques est invalide.', code: 'KEY_NOT_CONFIGURED' };
  if (res.status === 403 || res.status === 404) return { error: 'Joueur introuvable ou statistiques privées.', code: 'NOT_FOUND' };
  if (res.status === 429) return { error: 'Trop de requêtes. Réessayez dans quelques minutes.', code: 'RATE_LIMITED' };
  if (!res.ok) return { error: 'Le service de statistiques est temporairement indisponible.', code: 'UPSTREAM_ERROR' };
  const payload = await res.json();
  if (!payload?.data) return { error: 'Aucune statistique publique disponible pour ce joueur.', code: 'EMPTY' };
  return payload.data;
}

// Public catalogues and Creative discovery use shared stale-while-revalidate caches.

// ─── Fiches dédiées (cosmétiques / maps) : cache SWR + coalescing + retry ───
const entityCache = createEntityCache({ maxEntries: 2000 });

async function cosmeticEntity(id) {
  const catalog = await getCatalog('cosmetics');
  const item = catalog.items.find(entry => entry.id === id);
  if (!item) throw new EntityNotFoundError('Cosmétique introuvable.');
  const setName = item.set_name || item.series;
  const siblings = setName ? catalog.items.filter(entry => (entry.set_name || entry.series) === setName) : [];
  return fortniteCosmeticToEntity(item, siblings);
}

// Description officielle via le service Liens d'Epic (nécessite le jeton EOS configuré) ; null si indisponible.
async function officialDescription(base44, code) {
  try {
    return await cached(`description:${code}`, STATIC_TTL_MS, async () => {
      const config = await getConfig(base44);
      if (!config?.client_id || !config?.client_secret) return null;
      creditMeter.charge();
      const token = await getEosToken(config);
      const response = await fetch(`https://links-public-service-live.ol.epicgames.com/links/api/fn/mnemonic/${code}`, {
        headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) return null;
      const metadata = (await response.json())?.metadata || {};
      return String(metadata.introduction || metadata.description || '').trim() || null;
    });
  } catch {
    return null;
  }
}

async function mapEntity(base44, code) {
  const stored = await base44.entities.FortniteMap.filter({ map_code: code }, { limit: 1 }).catch(() => null);
  const record = stored?.items?.[0];
  const base = record ? (await enrichMaps([record]))[0] : null;
  const history = await loadHistory(base44, code).catch(() => null);
  const map = await islandDetails(code, base, { history: history || undefined, fetchDescription: id => officialDescription(base44, id) });
  if (!map) throw new EntityNotFoundError('Map introuvable.');
  waitUntil(touchTracking(base44, code, history?.record || null).catch(() => {}));
  return fortniteMapToEntity(map);
}

async function getEntity(req, base44, body) {
  if (!rateLimitByIp(req, 'fortniteEntity', 120, 60_000)) {
    return entityErrorResponse(Object.assign(new Error('Trop de requêtes.'), { status: 429 }));
  }
  try {
    if (body.kind === 'map') {
      const code = normalizeMapCode(body.code);
      if (!code) throw new EntityNotFoundError('Code de map invalide.');
      if (creditMeter.isBlocked()) {
        // Coupe-circuit : on sert le cache existant (« Dernier relevé : … »), sans aucun appel Fortnite.
        const stale = entityCache.peek(`map:${code}`) || await mapEntity(base44, code);
        const flagged = { ...stale, extra: { ...stale.extra, quotaBlocked: true } };
        return entityResponse(flagged, 'QUOTA', { maxAge: 300, sMaxAge: 300, swr: 0 });
      }
      const { value, state } = await entityCache.read(`map:${code}`, () => mapEntity(base44, code), { ttlMs: LIVE_TTL_MS, staleMs: STATIC_TTL_MS, waitUntil: promise => waitUntil(promise.catch(() => {})) });
      return entityResponse(value, state, { sMaxAge: 3600 });
    }
    if (body.kind === 'cosmetic') {
      const id = String(body.id || '').trim().slice(0, 200);
      if (!id) throw new EntityNotFoundError('Identifiant requis.');
      const { value, state } = await entityCache.read(`cosmetic:${id}`, () => cosmeticEntity(id), { ttlMs: 3_600_000, staleMs: 86_400_000, waitUntil: promise => waitUntil(promise.catch(() => {})) });
      return entityResponse(value, state);
    }
    throw new EntityNotFoundError('Type de fiche inconnu.');
  } catch (error) {
    return entityErrorResponse(error);
  }
}

// ─── Main handler ───
export default async function(req) {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));
    const action = body.action;
    if (['getMaps', 'getEntity', 'getMapDetails', 'getCreativeMaps', 'getApiFeaturedMaps', 'snapshotActiveMaps'].includes(action)) await hydrateCredits(base44);
    // Stored maps are returned immediately, without any external island API call.
    if (action === 'getMaps') {
      const query = {};
      if (body.category && body.category !== 'all') query.category = String(body.category);
      const term = String(body.search || '').trim().slice(0, 100);
      if (term) {
        const pattern = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        query.$or = [{ title: { $regex: pattern, $options: 'i' } }, { creator_name: { $regex: pattern, $options: 'i' } }];
      }
      const limit = Math.min(24, Math.max(1, Math.floor(Number(body.limit) || 24)));
      const [page, total] = await Promise.all([
        base44.entities.FortniteMap.filter(query, { sort: '-created_date', limit, ...(body.cursor ? { cursor: body.cursor } : {}) }),
        base44.entities.FortniteMap.count(query),
      ]);
      const items = await enrichMaps(page.items || []);
      return dataResponse({ items, total, has_more: page.has_more, next_cursor: page.next_cursor }, 900);
    }

    if (action === 'getEntity') return await getEntity(req, base44, body);

    if (action === 'snapshotActiveMaps') {
      const secret = req.headers.get('x-cron-secret') || req.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
      let user = null;
      try { user = await base44.auth.me(); } catch { /* non authentifié */ }
      const allowed = (secret && secret === process.env.CRON_SECRET) || user?.role === 'admin';
      if (!allowed) return Response.json({ error: user ? 'Forbidden' : 'Unauthorized' }, { status: user ? 403 : 401 });
      return Response.json(await snapshotActiveMaps(base44));
    }

    if (action === 'getSitemapEntries') {
      const size = 5000;
      const page = Math.max(1, Math.floor(Number(body.page) || 1));
      const catalog = await getCatalog('cosmetics');
      const eligible = catalog.items.filter(item => item?.id && item?.name && (item.image || item.images?.icon || item.images?.featured));
      const urls = eligible.slice((page - 1) * size, page * size).map(item => ({
        path: entityPath('fortnite-cosmetic', entitySlug('fortnite-cosmetic', item.id, item.name)),
        priority: ['legendary', 'mythic', 'icon', 'marvel', 'dc', 'starwars'].some(rarity => String(item.rarity || '').toLowerCase().includes(rarity)) ? 0.7 : 0.5,
      }));
      return dataResponse({ urls, total: eligible.length }, 3600);
    }

    if (action === 'getMapDetails') {
      const code = String(body.code || '').trim().toUpperCase();
      if (!/^\d{4}-\d{4}-\d{4}$/.test(code)) {
        return Response.json({ error: 'Code de carte invalide' }, { status: 400 });
      }
      const stored = await base44.entities.FortniteMap.filter({ map_code: code }, { limit: 1 });
      if (stored.items?.[0]) {
        const [map] = await enrichMaps([stored.items[0]]);
        return dataResponse(map, 900);
      }
      return dataResponse(await islandSnapshot(code), 900);
    }

    const adminAction = ['purgeCache', 'getConfig', 'updateConfig', 'testConnection'].includes(action);
    const config = await getConfig(base44, adminAction);
    const cacheTtl = config?.cache_ttl_minutes || 12;

    if (action === 'getCreativeMaps' || action === 'getApiFeaturedMaps') {
      if (config?.show_api_maps === false) return Response.json(action === 'getApiFeaturedMaps' ? [] : { items: [], has_more: false });
      const result = await creativePage(body);
      return dataResponse(action === 'getApiFeaturedMaps' ? result.items : result, 900);
    }

    if (action === 'getFeaturedMaps') {
      const result = await cached('featured:stored', 15 * 60 * 1000, async () => {
        const page = await base44.entities.FortniteMap.filter(
          { is_featured: true, is_approved: { $ne: false } }, { sort: 'sort_order', limit: 24 }
        );
        return await enrichMaps(page.items || []);
      });
      return dataResponse(result, 900);
    }

    if (action === 'getCosmeticDetails') {
      const id = String(body.id || '').trim().slice(0, 200);
      if (!id) return Response.json({ error: 'Identifiant requis' }, { status: 400 });
      const catalog = await getCatalog('cosmetics');
      return dataResponse(catalog.items.find(item => item.id === id) || null);
    }

    // ── Public: 24-item pages, shared hourly catalogue cache ──
    if (action === 'getDailyShop') {
      if (config?.show_daily_shop === false) return Response.json({ entries: [], total: 0, has_more: false, next_page: null });
      return dataResponse(await getCatalogPage('shop', body));
    }
    if (action === 'searchCosmetics') {
      if (config?.show_cosmetics === false) return Response.json({ items: [], total: 0, has_more: false, next_page: null });
      return dataResponse(await getCatalogPage('cosmetics', body));
    }

    // ── Public: Player stats ──
    if (action === 'getPlayerStats') {
      if (config?.show_player_stats === false) return Response.json({ error: 'Section désactivée' });
      const pseudo = typeof body.pseudo === 'string' ? body.pseudo.trim() : '';
      if (pseudo.length < 2 || pseudo.length > 32 || !/^[\p{L}\p{N}_.\-\s]+$/u.test(pseudo)) {
        return Response.json({ error: 'Le pseudo doit contenir 2 à 32 caractères valides.', code: 'INVALID_USERNAME' });
      }

      const cacheKey = `player:${pseudo.toLocaleLowerCase()}`;
      const cached = getCached(cacheKey, cacheTtl);
      if (cached) return Response.json(cached);

      const stats = await getPlayerStats(pseudo, config?.fortnite_api_key);
      if (!stats?.error) setCached(cacheKey, stats);
      return Response.json(stats);
    }

    // ── Public: Vote on a cosmetic ──
    if (action === 'voteCosmetic') {
      const user = await base44.auth.me();
      if (!user) return Response.json({ error: 'Connexion requise pour voter' }, { status: 401 });
      const { cosmetic_id, cosmetic_name, cosmetic_type, cosmetic_image, cosmetic_rarity, vote_type } = body;
      if (!cosmetic_id || !vote_type) return Response.json({ error: 'cosmetic_id et vote_type requis' }, { status: 400 });
      const score = vote_type === 'fire' ? 2 : vote_type === 'love' ? 1 : vote_type === 'meh' ? -1 : vote_type === 'trash' ? -2 : 0;
      const existing = await base44.asServiceRole.entities.FortniteCosmeticVote.filter(
        { cosmetic_id, user_email: user.email }, { limit: 1 }
      );
      const existingVote = existing?.items?.[0] || existing?.[0];
      if (existingVote) {
        await base44.asServiceRole.entities.FortniteCosmeticVote.update(existingVote.id, {
          vote_type, score, cosmetic_name, cosmetic_type, cosmetic_image, cosmetic_rarity,
        });
        return Response.json({ ok: true, vote_type, score, updated: true });
      }
      await base44.asServiceRole.entities.FortniteCosmeticVote.create({
        cosmetic_id, cosmetic_name, cosmetic_type, cosmetic_image, cosmetic_rarity,
        vote_type, score, user_email: user.email,
      });
      return Response.json({ ok: true, vote_type, score, created: true });
    }

    // ── Public: Get user's vote for a cosmetic ──
    if (action === 'getUserCosmeticVote') {
      const user = await base44.auth.me();
      if (!user) return Response.json({ vote_type: null });
      const { cosmetic_id } = body;
      if (!cosmetic_id) return Response.json({ vote_type: null });
      const existing = await base44.asServiceRole.entities.FortniteCosmeticVote.filter(
        { cosmetic_id, user_email: user.email }, { limit: 1 }
      );
      const existingVote = existing?.items?.[0] || existing?.[0];
      return Response.json({ vote_type: existingVote?.vote_type || null });
    }

    // ── Public: Cosmetic leaderboard ──
    if (action === 'getCosmeticLeaderboard') {
      const cacheKey = 'cosmetic_leaderboard';
      const cached = getCached(cacheKey, 15);
      if (cached) return Response.json(cached);
      const aggResult = await base44.asServiceRole.entities.FortniteCosmeticVote.aggregate({
        groupBy: 'cosmetic_id', sum: 'score', count: true, sort: '-sum_score', limit: 50,
      });
      const rows = aggResult?.rows || [];
      if (rows.length === 0) return Response.json([]);
      const cosmeticIds = rows.map(r => r.cosmetic_id);
      const metaResult = await base44.asServiceRole.entities.FortniteCosmeticVote.filter(
        { cosmetic_id: { $in: cosmeticIds } }, { sort: '-created_date', limit: 100 }
      );
      const metaRecords = metaResult?.items || metaResult || [];
      const metaMap = {};
      for (const rec of metaRecords) {
        if (!metaMap[rec.cosmetic_id]) metaMap[rec.cosmetic_id] = rec;
      }
      const leaderboard = rows.map(r => ({
        cosmetic_id: r.cosmetic_id,
        score: r.sum_score || 0,
        votes: r.count || 0,
        cosmetic_name: metaMap[r.cosmetic_id]?.cosmetic_name || 'Inconnu',
        cosmetic_type: metaMap[r.cosmetic_id]?.cosmetic_type || 'item',
        cosmetic_image: metaMap[r.cosmetic_id]?.cosmetic_image || null,
        cosmetic_rarity: metaMap[r.cosmetic_id]?.cosmetic_rarity || 'common',
      }));
      setCached(cacheKey, leaderboard);
      return Response.json(leaderboard);
    }

    // ── Public: Vote counts for a batch of cosmetics ──
    if (action === 'getCosmeticVoteCounts') {
      const ids = Array.isArray(body.cosmetic_ids) ? body.cosmetic_ids.filter(id => id && typeof id === 'string') : [];
      if (ids.length === 0) return Response.json({});
      const user = await base44.auth.isAuthenticated() ? await base44.auth.me() : null;
      const [aggResult, ownVotes] = await Promise.all([
        base44.asServiceRole.entities.FortniteCosmeticVote.aggregate({
          query: { cosmetic_id: { $in: ids } }, groupBy: ['cosmetic_id', 'vote_type'], limit: 1000,
        }),
        user ? base44.entities.FortniteCosmeticVote.filter({ cosmetic_id: { $in: ids }, user_email: user.email },
          { limit: Math.min(ids.length, 1000), fields: ['cosmetic_id', 'vote_type'] }) : Promise.resolve({ items: [] }),
      ]);
      const counts = Object.fromEntries(ids.map(id => [id, { total: 0, user_vote: null }]));
      for (const row of aggResult.rows || []) {
        counts[row.cosmetic_id][row.vote_type] = row.count || 0;
        counts[row.cosmetic_id].total += row.count || 0;
      }
      for (const vote of ownVotes.items || []) counts[vote.cosmetic_id].user_vote = vote.vote_type;
      return Response.json(counts);
    }

    // ── Public: Items from the same set/series ──
    if (action === 'getSetItems') {
      const setName = String(body.set || body.series || '').trim();
      if (!setName) return Response.json([]);
      const cacheKey = `set:${setName.toLowerCase()}`;
      const cached = getCached(cacheKey, 30);
      if (cached) return Response.json(cached);
      const catalog = await getCatalog('cosmetics').catch(() => null);
      if (!catalog) return Response.json([]);
      const items = catalog.items.filter(i => (i.set_name || i.series || '').toLowerCase() === setName.toLowerCase()).slice(0, 12);
      setCached(cacheKey, items);
      return dataResponse(items);
    }

    // ── Public: Section visibility config ──
    if (action === 'getSectionsConfig') {
      return Response.json({
        show_api_maps: config?.show_api_maps ?? true,
        show_daily_shop: config?.show_daily_shop ?? true,
        show_cosmetics: config?.show_cosmetics ?? true,
        show_player_stats: config?.show_player_stats ?? true,
      });
    }

    // ── Admin actions ──
    if (action === 'purgeCache' || action === 'getConfig' || action === 'updateConfig' || action === 'testConnection') {
      const user = await base44.auth.me();
      if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
      if (user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });

      if (action === 'purgeCache') {
        purgeAllCache();
        return Response.json({ ok: true, cleared: true, message: 'Cache purgé avec succès' });
      }

      if (action === 'getConfig') {
        return Response.json({
          cache_ttl_minutes: config?.cache_ttl_minutes || 12,
          sync_enabled: config?.sync_enabled ?? true,
          last_sync_at: config?.last_sync_at || null,
          show_api_maps: config?.show_api_maps ?? true,
          show_daily_shop: config?.show_daily_shop ?? true,
          show_cosmetics: config?.show_cosmetics ?? true,
          show_player_stats: config?.show_player_stats ?? true,
          product_id: config?.product_id ? '✓ Configuré' : 'Non configuré',
          application_id: config?.application_id ? '✓ Configuré' : 'Non configuré',
          sandbox_id: config?.sandbox_id ? '✓ Configuré' : 'Non configuré',
          client_id: config?.client_id ? config.client_id.slice(0, 4) + '••••••••' : 'Non configuré',
          client_secret: config?.client_secret ? '✓ Configuré' : 'Non configuré',
          fortnite_api_key: config?.fortnite_api_key ? '✓ Configuré' : 'Non configuré',
        });
      }

      if (action === 'updateConfig') {
        const updateData = {};
        if (body.cache_ttl_minutes !== undefined) updateData.cache_ttl_minutes = body.cache_ttl_minutes;
        if (body.sync_enabled !== undefined) updateData.sync_enabled = body.sync_enabled;
        if (body.show_api_maps !== undefined) updateData.show_api_maps = body.show_api_maps;
        if (body.show_daily_shop !== undefined) updateData.show_daily_shop = body.show_daily_shop;
        if (body.show_cosmetics !== undefined) updateData.show_cosmetics = body.show_cosmetics;
        if (body.show_player_stats !== undefined) updateData.show_player_stats = body.show_player_stats;
        if (body.client_id) updateData.client_id = body.client_id;
        if (body.client_secret) updateData.client_secret = body.client_secret;
        if (body.product_id) updateData.product_id = body.product_id;
        if (body.sandbox_id) updateData.sandbox_id = body.sandbox_id;
        if (body.fortnite_api_key) updateData.fortnite_api_key = body.fortnite_api_key;
        if (body.application_id) updateData.application_id = body.application_id;

        if (config) {
          await base44.asServiceRole.entities.FortniteConfig.update(config.id, updateData);
        } else {
          await base44.asServiceRole.entities.FortniteConfig.create({
            cache_ttl_minutes: 12,
            sync_enabled: true,
            ...updateData,
          });
        }
        purgeAllCache();
        return Response.json({ ok: true, message: 'Configuration mise à jour' });
      }

      if (action === 'testConnection') {
        if (!config?.client_id || !config?.client_secret) {
          return Response.json({ ok: false, error: 'Clés EOS non configurées' });
        }
        try {
          const token = await getEosToken(config);
          return Response.json({ ok: true, message: 'Connexion EOS réussie', token_preview: token?.slice(0, 8) + '...' });
        } catch (e) {
          return Response.json({ ok: false, error: e.message });
        }
      }
    }

    return Response.json({ error: 'Action inconnue' }, { status: 400 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}