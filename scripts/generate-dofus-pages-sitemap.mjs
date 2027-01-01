/**
 * Génère public/sitemap-dofus-pages.xml : monstres, panoplies et thèmes de havre-sac
 * à partir des snapshots public/data/dofus/*.json. À relancer après `npm run seed:dofus`.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dofusSlug } from "../src/lib/dofusSnapshotBuilders.js";

const SITE = "https://matrix-hub.app";
const read = (name) => JSON.parse(readFileSync(new URL(`../public/data/dofus/${name}.json`, import.meta.url), "utf8")).items || [];

const urls = [];
for (const m of read("monsters")) urls.push(`/dofus/monstres/${m.s || dofusSlug(m.n, m.i)}`);
for (const s of read("sets")) urls.push(`/dofus/panoplies/${s.s || dofusSlug(s.n, s.i)}`);
for (const h of read("havenbag")) urls.push(`/dofus/havresac/${h.s || dofusSlug(h.n, h.i)}`);

// Limite du protocole sitemap : 5 000 URLs par fichier -> sitemap-dofus-pages.xml, puis -2, -3...
const MAX_URLS = 5000;
const render = (chunk) => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${chunk
  .map((path) => `  <url><loc>${SITE}${path}</loc></url>`)
  .join("\n")}\n</urlset>\n`;
const files = Math.max(1, Math.ceil(urls.length / MAX_URLS));
for (let index = 0; index < files; index += 1) {
  const name = index === 0 ? "sitemap-dofus-pages.xml" : `sitemap-dofus-pages-${index + 1}.xml`;
  const chunk = urls.slice(index * MAX_URLS, (index + 1) * MAX_URLS);
  writeFileSync(new URL(`../public/${name}`, import.meta.url), render(chunk));
  console.log(`${name} : ${chunk.length} URLs`);
}