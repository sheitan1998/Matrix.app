import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

const SITE_URL = "https://matrix-hub.app";
// Limite d'un fichier sitemap : 50 000 URLs. On garde une marge de securite.
const MAX_URLS = 45000;
const PAGE_SIZE = 1000;

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Sitemap des pages dédiées du catalogue Nexus Game (/nexus-game/:slug).
 * Une seule page par jeu, sans doublon, lecture paginée du catalogue complet.
 */
export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);

    const urls = [];
    const seen = new Set<string>();
    let cursor = null;

    while (urls.length < MAX_URLS) {
      const options: any = { limit: PAGE_SIZE, sort: "sort_index" };
      if (cursor) options.cursor = cursor;
      const page = await base44.asServiceRole.entities.NexusCatalogGame.list(options);
      const items = page?.items || [];

      for (const game of items) {
        const slug = String(game?.slug || "").trim();
        if (!slug || seen.has(slug)) continue;
        seen.add(slug);
        urls.push(`  <url><loc>${escapeXml(`${SITE_URL}/nexus-game/${slug}`)}</loc></url>`);
        if (urls.length >= MAX_URLS) break;
      }

      if (!page?.has_more || !page?.next_cursor) break;
      cursor = page.next_cursor;
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`;

    return new Response(xml, {
      status: 200,
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}