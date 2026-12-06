import { createClientFromRequest } from "npm:@base44/sdk@0.8.54";
import { dofusItemSlug } from "../../shared/dofusData.ts";
import { escapeXml, urlsetXml, sitemapIndexXml } from "../../shared/sitemapXml.ts";

const SITE_URL = "https://matrix-hub.app";
const URLS_PER_FILE = 5000;
// DofusDB plafonne $limit a 50 : une tranche de 5 000 objets se lit en 100 appels.
const API_PAGE_SIZE = 50;
const FETCH_CONCURRENCY = 40;
const CACHE_TTL = 24 * 60 * 60 * 1000;
const STALE_TTL = 7 * 24 * 60 * 60 * 1000;
const MAX_FILES = 200;
const CACHE_ENTITY = "SitemapCache";
// Un champ texte est limite a moins de 50 000 caracteres : on decoupe la page en morceaux.
const CHUNK_SIZE = 16000;

// Cache memoire court : evite de relire l'entite pour chaque passage de Googlebot.
const memory = new Map();

const cacheKey = (key) => `dofus-items:${key}`;

/** Journalise l'erreur avec le premier cadre de pile, pour identifier l'appel fautif. */
function logError(event, error, extra = {}) {
  const stack = String(error?.stack || "").split("\n").slice(0, 3).join(" | ");
  console.error(JSON.stringify({ event, ...extra, message: error?.message || String(error), stack }));
}

function xmlResponse(body, req, cache, page) {
  return new Response(req.method === "HEAD" ? null : body, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-if-error=604800",
      "X-Sitemap-Cache": cache,
      "X-Sitemap-Page": page,
    },
  });
}

/** XML minimal toujours valide : sert de repli si la generation echoue. */
function fallbackBody(key) {
  return key === "index" ? sitemapIndexXml([]) : urlsetXml([]);
}

function bodyForEntries(entries) {
  const urls = entries.map(
    (entry) => `  <url><loc>${escapeXml(`${SITE_URL}/dofus/items/${entry}`)}</loc></url>`
  );
  return urlsetXml(urls);
}

function bodyForIndex(fileCount) {
  const urls = [];
  for (let page = 1; page <= fileCount; page += 1) {
    urls.push(`${SITE_URL}/functions/sitemapDofusItems?page=${page}`);
  }
  return sitemapIndexXml(urls);
}

/** Un appel DofusDB (limite serveur : 50 objets). Un seul nouvel essai sur 429/5xx. */
async function fetchItems(skip, limit, attempt = 0) {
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
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) {
    if (attempt === 0 && (res.status === 429 || res.status >= 500)) {
      await new Promise((resolve) => setTimeout(resolve, 400));
      return fetchItems(skip, limit, 1);
    }
    throw new Error(`DofusDB items (${res.status}) skip=${skip}`);
  }
  return res.json();
}

async function fetchTotal() {
  const first = await fetchItems(0, 1);
  return Math.max(0, Number(first?.total) || 0);
}

/**
 * Lit une tranche d'objets bruts en appels paralleles.
 * Un lot en echec ne fait pas perdre les autres : on garde les reponses recues.
 */
async function fetchRawSlice(skip, count) {
  const offsets = [];
  for (let offset = 0; offset < count; offset += API_PAGE_SIZE) offsets.push(skip + offset);

  const rows = [];
  let lastError = null;
  let succeeded = 0;

  for (let index = 0; index < offsets.length; index += FETCH_CONCURRENCY) {
    const chunk = offsets.slice(index, index + FETCH_CONCURRENCY);
    const settled = await Promise.allSettled(chunk.map((offset) => fetchItems(offset, API_PAGE_SIZE)));
    for (const result of settled) {
      if (result.status === "fulfilled") {
        succeeded += 1;
        rows.push(...(result.value?.data || []));
      } else {
        lastError = result.reason;
      }
    }
  }

  if (succeeded === 0 && lastError) throw lastError;
  if (lastError) logError("sitemapDofusItems.fetch_partial", lastError, { skip, count, failed: offsets.length - succeeded });
  return rows;
}

/** Objets nommes et categorises uniquement, sans doublon ; un item casse est ignore. */
function toEntries(rows) {
  const seen = new Set();
  const entries = [];
  for (const row of rows) {
    try {
      const id = Number(row?.id);
      const typeId = Number(row?.typeId);
      const name = String(row?.name?.fr || row?.name?.en || "").trim();
      if (!Number.isSafeInteger(id) || id <= 0 || !name || !(typeId > 0)) continue;

      const slug = dofusItemSlug(row?.slug?.fr || row?.name?.fr || name);
      if (!slug) continue;

      const entry = `${slug}-${id}`;
      if (seen.has(entry)) continue;
      seen.add(entry);
      entries.push(entry);
    } catch (error) {
      logError("sitemapDofusItems.item_skipped", error, { item_id: row?.id ?? null });
    }
  }
  return entries;
}

async function buildIndex() {
  const total = await fetchTotal();
  const fileCount = Math.max(1, Math.min(MAX_FILES, Math.ceil(total / URLS_PER_FILE)));
  return { entries: "", itemCount: fileCount, total, generatedAt: Date.now() };
}

async function buildPage(page) {
  const total = await fetchTotal();
  const skip = (page - 1) * URLS_PER_FILE;
  const count = Math.max(0, Math.min(URLS_PER_FILE, total - skip));
  const rows = count > 0 ? await fetchRawSlice(skip, count) : [];
  const entries = toEntries(rows);
  return { entries: entries.join("\n"), itemCount: entries.length, total, generatedAt: Date.now() };
}

/** Reconstruit la page depuis ses morceaux persistants. */
async function readStored(base44, key) {
  const pageKey = cacheKey(key);
  try {
    const result = await base44.asServiceRole.entities[CACHE_ENTITY].filter(
      { page_key: pageKey },
      { limit: 100, sort: "chunk_index" }
    );
    const records = result?.items || [];
    if (!records.length) return null;

    const generatedAt = new Date(records[0].generated_at).getTime();
    const itemCount = Number(records[0].item_count) || 0;
    const fileCount = Math.max(1, Math.min(MAX_FILES, itemCount || 1));
    const body =
      key === "index"
        ? bodyForIndex(fileCount)
        : bodyForEntries(records.map((record) => record.entries || "").join("").split("\n").filter(Boolean));

    return {
      records,
      generatedAt: Number.isFinite(generatedAt) ? generatedAt : 0,
      entry: { body, itemCount, generatedAt },
    };
  } catch (error) {
    logError("sitemapDofusItems.cache_read_error", error, { key });
    return null;
  }
}

/** Remplace tous les morceaux d'une page par la version fraiche. */
async function writeStored(base44, key, entry, existingRecords) {
  const pageKey = cacheKey(key);
  try {
    if (existingRecords?.length) {
      await base44.asServiceRole.entities[CACHE_ENTITY].deleteMany({ page_key: pageKey });
    }

    const text = entry.entries || "";
    const chunks = [];
    for (let index = 0; index < text.length; index += CHUNK_SIZE) {
      chunks.push(text.slice(index, index + CHUNK_SIZE));
    }
    if (!chunks.length) chunks.push("");

    const common = {
      page_key: pageKey,
      item_count: entry.itemCount,
      total: entry.total,
      generated_at: new Date(entry.generatedAt).toISOString(),
    };
    await base44.asServiceRole.entities[CACHE_ENTITY].bulkCreate(
      chunks.map((content, index) => ({
        ...common,
        key: `${pageKey}:${index}`,
        chunk_index: index,
        entries: content,
      }))
    );
  } catch (error) {
    logError("sitemapDofusItems.cache_write_error", error, { key });
  }
}

/**
 * Cache persistant 24h par page.
 * Repli : version perimee (7 jours), puis XML minimal valide. Jamais d'exception.
 */
async function loadEntry(base44, key, page) {
  const stored = await readStored(base44, key);
  const now = Date.now();
  if (stored && now - stored.generatedAt < CACHE_TTL) {
    return { ...stored.entry, cache: "HIT" };
  }

  try {
    const entry = page === null ? await buildIndex() : await buildPage(page);
    await writeStored(base44, key, entry, stored?.records);
    return { ...entry, cache: "MISS" };
  } catch (error) {
    logError("sitemapDofusItems.build_error", error, { key });
    if (stored && now - stored.generatedAt < STALE_TTL) {
      return { ...stored.entry, cache: "STALE" };
    }
    return { body: fallbackBody(key), itemCount: 0, generatedAt: 0, cache: "FALLBACK" };
  }
}

export default async function (req) {
  const startedAt = Date.now();
  let key = "index";
  try {
    // GET/HEAD publics : query string. POST SDK/workflow : meme page via le payload.
    const body = req.method === "POST" ? await req.json().catch(() => ({})) : {};
    const requested = new URL(req.url).searchParams.get("page") ?? body?.page;
    const warm = body?.warm === true;
    const page = requested == null || requested === "" ? null : Number(requested);
    if (page !== null && (!/^\d+$/.test(String(requested)) || !Number.isSafeInteger(page) || page < 1)) {
      return Response.json({ error: "page must be a positive integer" }, { status: 400, headers: { "Cache-Control": "no-store" } });
    }

    key = page === null ? "index" : String(page);

    const inMemory = memory.get(key);
    let entry;
    if (inMemory && Date.now() - inMemory.generatedAt < CACHE_TTL) {
      entry = { ...inMemory, cache: "HIT" };
    } else {
      const base44 = createClientFromRequest(req);
      entry = await loadEntry(base44, key, page);
      if (entry.cache === "HIT" || entry.cache === "MISS") {
        memory.set(key, { body: entry.body, itemCount: entry.itemCount, generatedAt: entry.generatedAt || Date.now() });
        while (memory.size > 8) memory.delete(memory.keys().next().value);
      }
    }

    console.info(JSON.stringify({ event: "sitemapDofusItems.response", method: req.method, page: key, status: 200, cache: entry.cache, urls: entry.itemCount, duration_ms: Date.now() - startedAt }));

    // Pre-chauffage (workflow) : reponse JSON legere, sans le XML complet.
    if (warm) {
      return Response.json(
        { ok: true, page: key, urls: entry.itemCount, cache: entry.cache, duration_ms: Date.now() - startedAt },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    return xmlResponse(entry.body, req, entry.cache, key);
  } catch (error) {
    // Dernier filet : jamais de 500/502/504, toujours un XML valide pour Googlebot.
    logError("sitemapDofusItems.fatal", error, { method: req.method, page: key, duration_ms: Date.now() - startedAt });
    return xmlResponse(fallbackBody(key), req, "FALLBACK", key);
  }
}