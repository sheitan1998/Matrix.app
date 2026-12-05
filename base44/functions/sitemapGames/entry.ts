import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

const SITE_URL = "https://matrix-hub.app";
// Google limite un fichier sitemap a 50 000 URLs : on decoupe par tranches de 10 000.
const URLS_PER_FILE = 10000;
const QUERY_LIMIT = 1000;

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function xmlResponse(body) {
  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

function urlsetResponse(urls) {
  return xmlResponse(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`
  );
}

/** Index maximal du catalogue : sert a calculer le nombre de sous-sitemaps. */
async function readMaxSortIndex(base44) {
  const page = await base44.asServiceRole.entities.NexusCatalogGame.list({ sort: "-sort_index", limit: 1 });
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

  return xmlResponse(
    `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</sitemapindex>`
  );
}

/** Une tranche de catalogue : 10 000 URLs maximum, lues en 10 requetes. */
async function buildPage(base44, page) {
  const start = (page - 1) * URLS_PER_FILE;
  const end = start + URLS_PER_FILE - 1;
  const urls = [];
  const seen = new Set();
  let cursor = null;

  while (urls.length < URLS_PER_FILE) {
    const options = { limit: QUERY_LIMIT, sort: "sort_index" };
    if (cursor) options.cursor = cursor;

    const result = await base44.asServiceRole.entities.NexusCatalogGame.filter(
      { sort_index: { $gte: start, $lte: end } },
      options
    );
    const items = result?.items || [];

    for (const game of items) {
      const slug = String(game?.slug || "").trim();
      if (!slug || seen.has(slug)) continue;
      seen.add(slug);
      urls.push(`  <url><loc>${escapeXml(`${SITE_URL}/nexus-game/${slug}`)}</loc></url>`);
    }

    if (!result?.has_more || !result?.next_cursor) break;
    cursor = result.next_cursor;
  }

  return urlsetResponse(urls);
}

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const requested = new URL(req.url).searchParams.get("page");

    // Sans parametre : index sitemap (soumis a Google Search Console).
    if (!requested) return await buildIndex(base44);

    const page = Number.parseInt(requested, 10);
    if (!Number.isFinite(page) || page < 1) return urlsetResponse([]);

    return await buildPage(base44, page);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}