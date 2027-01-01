import { createApiCache, dataResponse } from "../../shared/apiCache.ts";
import { createEntityCache, entityErrorResponse, entityResponse, EntityNotFoundError } from "../../shared/entityCache.ts";
import { entityIdFromSlug, entityPath, entitySlug, rocketLeagueItemToEntity, slugify } from "../../shared/entity.ts";
import { rateLimitByIp } from "../../shared/security.ts";
import {
  COMMUNITY_CATALOG_URL,
  COMMUNITY_CATALOG_VERSION,
  normalizeRocketLeagueCatalogPayload,
  paginateRocketLeagueCatalog,
} from "../../shared/rocketLeagueCatalog.ts";
import {
  EpicCatalogError,
  requestEpicRocketLeagueCatalog,
} from "../../shared/rocketLeagueEpicCatalog.ts";
import {
  requestRocketLeaguePlayerStats,
} from "../../shared/rocketLeagueTracker.ts";

const CACHE_TTL_STATS = 5 * 60 * 1000;
const CACHE_TTL_CATALOG = 60 * 60 * 1000;
const MAX_CATALOG_BYTES = 8 * 1024 * 1024;
const { getCached, setCached } = createApiCache(80);

function trackerHttpStatus(code, upstreamStatus) {
  if (code === 'invalid_request') return 400;
  if (code === 'not_found') return 404;
  if (code === 'private_or_forbidden') return 403;
  if (code === 'rate_limited') return 429;
  if (code === 'timeout') return 504;
  if (code === 'invalid_api_key' || code === 'missing_api_key') return 503;
  if (upstreamStatus && upstreamStatus >= 500) return 502;
  return 502;
}
function configuredImageHosts() {
  return new Set(String(process.env.ROCKET_LEAGUE_IMAGE_HOSTS || '')
    .split(',')
    .map(value => value.trim().toLowerCase())
    .filter(Boolean));
}

async function fetchCatalog(endpoint, source) {
  let catalogUrl;
  try {
    catalogUrl = new URL(endpoint);
  } catch {
    throw new Error('catalog_url_invalid');
  }
  if (catalogUrl.protocol !== 'https:') throw new Error('catalog_url_invalid');
  const cacheKey = `catalog:${source}:${endpoint}`;
  const cached = getCached(cacheKey, CACHE_TTL_CATALOG);
  if (cached) return cached;
  const response = await fetch(endpoint, {
    headers: {
      Accept: 'application/json',
      ...(source === 'bakkesmod' && process.env.ROCKET_LEAGUE_CATALOG_API_KEY
        ? { Authorization: `Bearer ${process.env.ROCKET_LEAGUE_CATALOG_API_KEY}` }
        : {}),
    },
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`catalog_http_${response.status}`);
  const contentLength = Number(response.headers.get('content-length') || 0);
  if (contentLength > MAX_CATALOG_BYTES) throw new Error('catalog_too_large');
  const rawPayload = await response.text();
  if (rawPayload.length > MAX_CATALOG_BYTES) throw new Error('catalog_too_large');
  let payload;
  try {
    payload = JSON.parse(rawPayload);
  } catch {
    throw new Error('catalog_malformed');
  }
  const items = normalizeRocketLeagueCatalogPayload(payload, {
    allowedImageHosts: configuredImageHosts(),
    source,
  });
  if (!items.length) throw new Error('catalog_empty');
  const result = {
    items,
    fetchedAt: new Date().toISOString(),
    source,
    version: source === 'community-snapshot' ? COMMUNITY_CATALOG_VERSION : null,
  };
  setCached(cacheKey, result);
  return result;
}

async function loadCatalogResult() {
  const epicEndpoint = process.env.ROCKET_LEAGUE_EPIC_CATALOG_URL;
  const epicToken = process.env.ROCKET_LEAGUE_EPIC_ACCESS_TOKEN;
  let fallbackReason = epicEndpoint && epicToken ? null : 'epic_not_configured';
  let result;
  try {
    const cacheKey = `catalog:epic:${epicEndpoint || 'unconfigured'}`;
    const cached = getCached(cacheKey, CACHE_TTL_CATALOG);
    if (cached) {
      result = cached;
    } else {
      const items = await requestEpicRocketLeagueCatalog({
        endpoint: epicEndpoint,
        accessToken: epicToken,
        allowedImageHosts: configuredImageHosts(),
      });
      result = {
        items,
        fetchedAt: new Date().toISOString(),
        source: 'epic',
        version: null,
      };
      setCached(cacheKey, result);
    }
  } catch (error) {
    fallbackReason = error instanceof EpicCatalogError ? error.code : 'epic_unavailable';
    result = await fetchCatalog(COMMUNITY_CATALOG_URL, 'community-snapshot');
  }
  return { result, fallbackReason };
}

async function catalogResponse(body) {
  const { result, fallbackReason } = await loadCatalogResult();
  const query = String(body.query || '').trim().toLowerCase();
  const category = String(body.category || 'all');
  const filtered = result.items.filter(item => (
    (category === 'all' || item.category === category)
    && (!query || `${item.name} ${item.type} ${item.rarity}`.toLowerCase().includes(query))
  ));
  return {
    ...paginateRocketLeagueCatalog(filtered, body.page, body.limit),
    source: result.source,
    version: result.version,
    fallbackReason,
    fetchedAt: result.fetchedAt,
  };
}

const entityCache = createEntityCache({ maxEntries: 1000 });
const baseItemId = id => String(id || '').replace(/:paint-.*$/i, '');

async function itemEntity(id, nameSlug = '') {
  const { result } = await loadCatalogResult();
  const wanted = baseItemId(id);
  const item = result.items.find(entry => entry.id === id) || result.items.find(entry => baseItemId(entry.id) === wanted)
    // Les ids de la boutique du jour (itemshop.gg) peuvent différer du catalogue : repli sur le nom.
    || (nameSlug ? result.items.find(entry => slugify(entry.name) === nameSlug) : undefined);
  if (!item) throw new EntityNotFoundError('Item introuvable.');
  const similar = result.items.filter(entry => entry.id !== item.id && baseItemId(entry.id) !== wanted
    && entry.type === item.type && entry.rarity === item.rarity);
  return rocketLeagueItemToEntity(item, similar);
}

const nameSlugOf = slug => { const value = String(slug ?? ''); return value.includes('--') ? value.slice(0, value.indexOf('--')) : ''; };

async function getEntity(req, body) {
  if (!rateLimitByIp(req, 'rocketLeagueEntity', 120, 60_000)) {
    return entityErrorResponse(Object.assign(new Error('Trop de requêtes.'), { status: 429 }));
  }
  try {
    const id = entityIdFromSlug('rl-item', body.slug ?? body.id);
    if (!id) throw new EntityNotFoundError('Item introuvable.');
    const { value, state } = await entityCache.read(`rl-item:${id}`, () => itemEntity(id, nameSlugOf(body.slug)));
    return entityResponse(value, state);
  } catch (error) {
    return entityErrorResponse(error);
  }
}

export default async function(req) {
  try {
    const body = await req.json().catch(() => ({}));
    const action = body.action;

    if (action === 'getItemShop' || action === 'getGarageCatalog' || action === 'searchItems') {
      return dataResponse(await catalogResponse(body), 3600);
    }

    if (action === 'getEntity') return await getEntity(req, body);

    if (action === 'getSitemapEntries') {
      const size = 5000;
      const page = Math.max(1, Math.floor(Number(body.page) || 1));
      const { result } = await loadCatalogResult();
      const seen = new Set();
      const eligible = result.items.filter(item => {
        const id = baseItemId(item.id);
        if (!id || !item.name || !(item.image || item.images?.length) || seen.has(id)) return false;
        seen.add(id);
        return true;
      });
      const urls = eligible.slice((page - 1) * size, page * size).map(item => ({
        path: entityPath('rl-item', entitySlug('rl-item', baseItemId(item.id), item.name)), priority: 0.5,
      }));
      return dataResponse({ urls, total: eligible.length }, 3600);
    }

    if (action === 'getDailyShop') {
      const cacheKey = 'dailyshop:rocket-league';
      const cached = getCached(cacheKey, CACHE_TTL_STATS);
      if (cached) return dataResponse(cached, 300);
      const shopResponse = await fetch('https://itemshop.gg/api/v1/shop/rocket-league', {
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(15_000),
      });
      if (!shopResponse.ok) throw new Error(`dailyshop_http_${shopResponse.status}`);
      const shopData = await shopResponse.json();
      const shop = shopData?.data;
      if (!shop || !Array.isArray(shop.sections)) throw new Error('dailyshop_malformed');
      const items = [];
      for (const section of shop.sections) {
        for (const raw of section.items || []) {
          const typeStr = String(raw.type || '');
          let category = 'other';
          const t = typeStr.toLowerCase();
          if (t.includes('body') || t.includes('car')) category = 'body';
          else if (t.includes('wheel')) category = 'wheels';
          else if (t.includes('decal')) category = 'decal';
          else if (t.includes('goal') || t.includes('explosion')) category = 'goalExplosion';
          else if (t.includes('boost')) category = 'boost';
          else if (t.includes('topper') || t.includes('hat')) category = 'topper';
          else if (t.includes('antenna')) category = 'antenna';
          else if (t.includes('banner')) category = 'banner';
          items.push({
            id: raw.id || raw.itemKey || '',
            name: raw.name || 'Objet',
            type: typeStr,
            category,
            rarity: raw.rarity?.name || 'Common',
            rarityColor: raw.rarity?.color || '#94a3b8',
            price: raw.price?.amount ?? null,
            currency: raw.price?.currency || 'Credits',
            image: raw.images?.render || raw.images?.card || '',
            cardImage: raw.images?.card || raw.images?.render || '',
            paint: raw.paint?.name || null,
            paintColor: raw.paint?.color || null,
            section: section.title || '',
            sourceUrl: raw.sourceUrl || '',
            availableUntil: raw.availability?.until || section.endsAt || null,
            soldOut: Boolean(raw.soldOut),
            videoUrl: raw.videoUrl || raw.animatedPreview || null,
          });
        }
      }
      const result = {
        items,
        shopDate: shop.shopDate || null,
        updatedAt: shop.updatedAt || null,
        expiresAt: shop.expiresAt || null,
        source: 'itemshop.gg',
        itemCount: items.length,
      };
      setCached(cacheKey, result);
      return dataResponse(result, 300);
    }

    if (action === 'getPlayerStats') {
      const platform = String(body.platform || '');
      const gamertag = String(body.gamertag || '').trim();

      const cacheKey = `stats:${platform}:${gamertag.toLowerCase()}`;
      const cached = getCached(cacheKey, CACHE_TTL_STATS);
      if (cached) return dataResponse(cached, 300);

      const result = await requestRocketLeaguePlayerStats({
        platform,
        playerId: gamertag,
        apiKey: process.env.TRN_API_KEY,
      });
      if (!result.ok) {
        console.warn('Rocket League Tracker lookup failed', {
          code: result.error.code,
          upstreamStatus: result.error.upstreamStatus,
          platform,
        });
        const status = trackerHttpStatus(result.error.code, result.error.upstreamStatus);
        return Response.json({
          error: result.error.message,
          code: result.error.code,
        }, { status });
      }

      setCached(cacheKey, result.profile);
      return dataResponse(result.profile, 300);
    }

    return Response.json({ error: 'Action inconnue' }, { status: 400 });
  } catch (error) {
    console.error('Rocket League API request failed', error);
    return Response.json({
      error: 'Le service Rocket League est temporairement indisponible.',
      code: 'internal_error',
    }, { status: 500 });
  }
}