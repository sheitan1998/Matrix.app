import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { createResponseCache } from "./responseCache.js";

const SITE_URL = "https://matrix-hub.app";
const URLS_PER_FILE = 5000;
const QUERY_LIMIT = 5000;
const readCached = createResponseCache();

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function xmlResponse(body, req, cache, page) {
  return new Response(req.method === "HEAD" ? null : body, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-if-error=86400",
      "X-Sitemap-Cache": cache,
      "X-Sitemap-Page": page,
    },
  });
}

function urlsetXml(urls) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`;
}

/** Index maximal du catalogue : sert a calculer le nombre de sous-sitemaps. */
async function readMaxSortIndex(base44) {
  const page = await base44.asServiceRole.entities.NexusCatalogGame.list({ sort: "-sort_index", limit: 1, fields: ["sort_index"] });
  const value = Number((page?.items || [])[0]?.sort_index);
  return Number.isFinite(value) ? value : 0;
}

/**
 * Index sitemap des pages dediees du catalogue Nexus Game.
 * Chaque sous-sitemap couvre une tranche de sort_index : la generation reste
 * rapide et legere pour Googlebot, sans doublon entre les fichiers.
 */
async function buildIndex(base44) {
  const maxSortIndex = await readMaxSortIndex(base44);
  const fileCount = Math.max(1, Math.ceil((maxSortIndex + 1) / URLS_PER_FILE));
  const entries = [];

  for (let page = 1; page <= fileCount; page += 1) {
    entries.push(
      `  <sitemap><loc>${escapeXml(`${SITE_URL}/functions/sitemapGames?page=${page}`)}</loc></sitemap>`
    );
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</sitemapindex>`;
}

/** Ne lit que les métadonnées nécessaires, jamais les descriptions et médias. */
async function fetchSlice(base44, start, end, cursor) {
  const options = { limit: QUERY_LIMIT, sort: "sort_index", fields: ["slug", "sort_index"] };
  if (cursor) options.cursor = cursor;
  return await base44.asServiceRole.entities.NexusCatalogGame.filter(
    { sort_index: { $gte: start, $lte: end } },
    options
  );
}

/** Une tranche de catalogue : 5 000 URLs maximum, une seule requete. */
async function buildPage(base44, page) {
  const start = (page - 1) * URLS_PER_FILE;
  const end = start + URLS_PER_FILE - 1;
  const urls = [];
  const seen = new Set();
  let cursor = null;

  while (urls.length < URLS_PER_FILE) {
    const result = await fetchSlice(base44, start, end, cursor);
    const items = result?.items || [];

    for (const game of items) {
      const slug = String(game?.slug || "").trim();
      if (!slug || seen.has(slug)) continue;
      seen.add(slug);
      urls.push(`  <url><loc>${escapeXml(`${SITE_URL}/nexus-game/${slug}`)}</loc></url>`);
      if (urls.length >= URLS_PER_FILE) break;
    }

    if (!result?.has_more || !result?.next_cursor) break;
    cursor = result.next_cursor;
  }

  return urlsetXml(urls);
}

export default async function (req) {
  const startedAt = Date.now();
  let key = "index";
  try {
    // GET/HEAD publics : query string. POST SDK : même page via le payload.
    const body = req.method === "POST" ? await req.json().catch(() => ({})) : {};
    const requested = new URL(req.url).searchParams.get("page") ?? body?.page;
    const page = requested == null || requested === "" ? null : Number(requested);
    if (page !== null && (!/^\d+$/.test(String(requested)) || !Number.isSafeInteger(page) || page < 1)) {
      return Response.json({ error: "page must be a positive integer" }, { status: 400, headers: { "Cache-Control": "no-store" } });
    }
    key = page === null ? "index" : String(page);
    const result = await readCached(key, async () => {
      // Lecture volontairement publique de métadonnées du catalogue public uniquement.
      // Aucun appel auth.me() et aucune donnée utilisateur.
      const base44 = createClientFromRequest(req);
      return page === null ? await buildIndex(base44) : await buildPage(base44, page);
    });
    if (result.error) {
      console.warn(JSON.stringify({ event: "sitemapGames.stale", page: key, upstream_status: Number(result.error?.status || result.error?.response?.status || 500), message: result.error?.message }));
    }
    console.info(JSON.stringify({ event: "sitemapGames.response", method: req.method, page: key, status: 200, cache: result.cache, duration_ms: Date.now() - startedAt }));
    return xmlResponse(result.body, req, result.cache, key);
  } catch (error) {
    const upstreamStatus = Number(error?.status || error?.response?.status);
    const status = Number.isInteger(upstreamStatus) && upstreamStatus >= 400 && upstreamStatus <= 599 ? upstreamStatus : 500;
    console.error(JSON.stringify({ event: "sitemapGames.error", method: req.method, page: key, status, upstream_status: Number.isFinite(upstreamStatus) ? upstreamStatus : null, message: error?.message || String(error), duration_ms: Date.now() - startedAt }));
    const headers = { "Cache-Control": "no-store" };
    if (status === 429 || status === 503) headers["Retry-After"] = "60";
    // Ne jamais déguiser un échec en sitemap vide avec HTTP 200.
    return Response.json({ error: "Sitemap temporarily unavailable" }, { status, headers });
  }
}