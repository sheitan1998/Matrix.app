import { createResponseCache } from "../../shared/responseCache.ts";
import { dofusItemSlug } from "../../shared/dofusData.ts";
import { escapeXml, urlsetXml, sitemapIndexXml } from "../../shared/sitemapXml.ts";

const SITE_URL = "https://matrix-hub.app";
const URLS_PER_FILE = 5000;
const CACHE_TTL = 24 * 60 * 60 * 1000;
const readCached = createResponseCache({ ttlMs: CACHE_TTL, staleMs: 7 * 24 * 60 * 60 * 1000, maxEntries: 12 });

function indexXml(fileCount) {
  const urls = [];
  for (let page = 1; page <= fileCount; page += 1) {
    urls.push(`${SITE_URL}/functions/sitemapDofusItems?page=${page}`);
  }
  return sitemapIndexXml(urls);
}

/** Projection légère : id, nom, slug et type uniquement (pas d'effets ni d'images). */
async function fetchItemsPage(skip, limit) {
  const query = [
    `$limit=${limit}`,
    `$skip=${skip}`,
    "$sort[id]=1",
    "$select[]=id",
    "$select[]=name",
    "$select[]=slug",
    "$select[]=typeId",
  ].join("&");
  const res = await fetch(`https://api.dofusdb.fr/items?${query}`, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`DofusDB items (${res.status})`);
  return res.json();
}

/** Index : un sous-sitemap par tranche de 5 000 fiches. */
async function buildIndex() {
  const first = await fetchItemsPage(0, 1);
  const total = Math.max(0, Number(first.total) || 0);
  const fileCount = Math.max(1, Math.min(200, Math.ceil(total / URLS_PER_FILE)));
  return indexXml(fileCount);
}

/** Une tranche de 5 000 fiches, filtrée sur les objets nommés et catégorisés. */
async function buildPage(page) {
  const { data = [] } = await fetchItemsPage((page - 1) * URLS_PER_FILE, URLS_PER_FILE);
  const urls = [];
  const seen = new Set();

  for (const row of data) {
    const id = Number(row?.id);
    const typeId = Number(row?.typeId);
    const name = String(row?.name?.fr || row?.name?.en || "").trim();
    if (!Number.isSafeInteger(id) || id <= 0 || !name || !(typeId > 0)) continue;

    const slug = dofusItemSlug(row?.slug?.fr || row?.name?.fr || name);
    if (!slug) continue;

    const path = `${SITE_URL}/dofus/items/${slug}-${id}`;
    if (seen.has(path)) continue;
    seen.add(path);
    urls.push(`  <url><loc>${escapeXml(path)}</loc></url>`);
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
    const result = await readCached(key, () => (page === null ? buildIndex() : buildPage(page)));
    if (result.error) {
      console.warn(JSON.stringify({ event: "sitemapDofusItems.stale", page: key, status: Number(result.error?.status || 500), message: result.error?.message }));
    }
    console.info(JSON.stringify({ event: "sitemapDofusItems.response", method: req.method, page: key, status: 200, cache: result.cache, duration_ms: Date.now() - startedAt }));
    return new Response(req.method === "HEAD" ? null : result.body, {
      status: 200,
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=86400, stale-if-error=604800",
        "X-Sitemap-Cache": result.cache,
        "X-Sitemap-Page": key,
      },
    });
  } catch (error) {
    const upstreamStatus = Number(error?.status || error?.response?.status);
    const status = Number.isInteger(upstreamStatus) && upstreamStatus >= 400 && upstreamStatus <= 599 ? upstreamStatus : 500;
    console.error(JSON.stringify({ event: "sitemapDofusItems.error", method: req.method, page: key, status, upstream_status: Number.isFinite(upstreamStatus) ? upstreamStatus : null, message: error?.message || String(error), duration_ms: Date.now() - startedAt }));
    const headers = { "Cache-Control": "no-store" };
    if (status === 429 || status === 503) headers["Retry-After"] = "60";
    // Ne jamais déguiser un échec en sitemap vide avec HTTP 200.
    return Response.json({ error: "Sitemap temporarily unavailable" }, { status, headers });
  }
}