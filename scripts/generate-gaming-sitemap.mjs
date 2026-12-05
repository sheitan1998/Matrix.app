/**
 * Génère public/sitemap-gaming.xml : sous-pages Tuto Gaming issues des données
 * locales (quêtes/succès Dofus, jeux ouverts). À relancer quand ces données changent.
 * Usage : node scripts/generate-gaming-sitemap.mjs
 */
import { writeFileSync } from "node:fs";
import { ALL_LISTED_QUESTS, questListingPath, SUCCESS_SLUGS } from "../src/components/tuto-gaming/dofusQuestListing.js";
import { OPEN_GAMES } from "../src/lib/openGames.js";

const SITE = "https://matrix-hub.app";
// /dofus et /dofus/quetes sont deja listes dans sitemap-pages.xml (pas de doublon).
const urls = [];
const seen = new Set(urls);

const add = (path) => {
  if (!path) return;
  const loc = `${SITE}${path}`;
  if (seen.has(loc)) return;
  seen.add(loc);
  urls.push(loc);
};

for (const quest of ALL_LISTED_QUESTS) add(questListingPath(quest.slug));
for (const slug of SUCCESS_SLUGS) add(`/dofus/succes/${slug}`);
for (const game of OPEN_GAMES) {
  const slug = game.slug || game.id;
  if (slug) add(`/jeu/${slug}`);
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
  .map((loc) => `  <url><loc>${loc}</loc></url>`)
  .join("\n")}\n</urlset>\n`;

writeFileSync(new URL("../public/sitemap-gaming.xml", import.meta.url), xml);
console.log(`sitemap-gaming.xml : ${urls.length} URLs`);