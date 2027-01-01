/**
 * Génère public/sitemap-gta6.xml : catégories du hub GTA VI et fiches statiques indexables
 * (visuel + description >= 40 caractères, même règle que le noindex de GTA6ItemPage).
 * Les fiches synchronisées depuis le GTA Wiki sont servies par functions/sitemapGta6.
 * Usage : node scripts/generate-gta6-sitemap.mjs
 */
import { register } from "node:module";
import { writeFileSync } from "node:fs";

const SITE = "https://matrix-hub.app";
const MAX_URLS = 5000;
const srcUrl = new URL("../src/", import.meta.url).href;

// Résolution de l'alias "@/" et des extensions omises, comme le fait Vite.
const hooks = `
import { existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
const SRC = ${JSON.stringify(srcUrl)};
const isFile = (url) => { const path = fileURLToPath(url); return existsSync(path) && statSync(path).isFile(); };
export async function resolve(specifier, context, next) {
  let target = null;
  if (specifier.startsWith("@/")) target = new URL(specifier.slice(2), SRC).href;
  else if (specifier.startsWith(".") && context.parentURL?.startsWith(SRC)) target = new URL(specifier, context.parentURL).href;
  if (target) {
    for (const candidate of [target, target + ".js", target + ".jsx", target + "/index.js"]) {
      if (isFile(candidate)) return next(candidate, context);
    }
  }
  return next(specifier, context);
}
`;
register("data:text/javascript," + encodeURIComponent(hooks), import.meta.url);

const { GTA6_HUB_CATEGORIES, getGta6HubItems, gta6CategoryPath, gta6ItemPath, isGta6ItemComplete } = await import(
  new URL("../src/components/tuto-gaming/gta6/gta6Hub.js", import.meta.url).href
);

const urls = [];
const seen = new Set();
const add = (path) => {
  const loc = `${SITE}${path}`;
  if (seen.has(loc)) return;
  seen.add(loc);
  urls.push(loc);
};

for (const category of GTA6_HUB_CATEGORIES) add(gta6CategoryPath(category.key));
for (const category of GTA6_HUB_CATEGORIES) {
  // « wiki » et « carte » réexposent les fiches d'autres rubriques : pas de doublons à lister.
  if (category.key === "wiki" || category.key === "carte") continue;
  for (const item of getGta6HubItems(category.key)) {
    if (isGta6ItemComplete(item)) add(gta6ItemPath(category.key, item.id));
  }
}

if (urls.length > MAX_URLS) throw new Error(`sitemap-gta6.xml dépasse ${MAX_URLS} URLs (${urls.length})`);

const escapeXml = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
  .map((loc) => `  <url><loc>${escapeXml(loc)}</loc></url>`)
  .join("\n")}\n</urlset>\n`;

writeFileSync(new URL("../public/sitemap-gta6.xml", import.meta.url), xml);
console.log(`sitemap-gta6.xml : ${urls.length} URLs`);
