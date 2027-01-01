/**
 * Genere les sitemaps statiques Farming Simulator, Fortnite (cosmetiques) et Rocket League
 * (public/sitemap-fs-mods-N.xml, sitemap-fortnite-cosmetics-N.xml, sitemap-rocket-league-items-N.xml)
 * depuis /functions/sitemapEntities, pour que Googlebot lise de simples fichiers statiques
 * (sans fonction ni query string). A relancer regulierement, puis deployer.
 * Usage : node scripts/generate-entity-sitemaps.mjs
 */
import { writeFileSync } from "node:fs";

const SITE = "https://matrix-hub.app";
const MAX_PAGES = 20;
const KINDS = [
  { kind: "fs-mod", prefix: "sitemap-fs-mods" },
  { kind: "fortnite-cosmetic", prefix: "sitemap-fortnite-cosmetics" },
  { kind: "rl-item", prefix: "sitemap-rocket-league-items" },
];

async function fetchPage(kind, page) {
  const url = `${SITE}/functions/sitemapEntities?kind=${kind}&page=${page}`;
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
      if (!response.ok) throw new Error(`${url} -> ${response.status}`);
      if (!/application\/xml/.test(response.headers.get("content-type") || "")) throw new Error(`${url} : Content-Type invalide`);
      const xml = await response.text();
      if (!xml.includes("<urlset")) throw new Error(`${url} : urlset manquant`);
      return xml;
    } catch (error) {
      if (attempt >= 4) throw error;
      await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
    }
  }
}

for (const { kind, prefix } of KINDS) {
  let file = 0;
  for (let page = 1; page <= MAX_PAGES; page++) {
    const xml = await fetchPage(kind, page);
    const count = (xml.match(/<url>/g) || []).length;
    if (count === 0) break;
    if (!xml.split("<loc>").slice(1).every((part) => part.startsWith(`${SITE}/`))) throw new Error(`${kind} p${page} : domaine invalide`);
    file += 1;
    writeFileSync(new URL(`../public/${prefix}-${file}.xml`, import.meta.url), xml);
    console.log(`${prefix}-${file}.xml : ${count} URLs`);
  }
  if (file === 0) throw new Error(`${kind} : aucun sitemap genere`);
}
