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

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
  .map((path) => `  <url><loc>${SITE}${path}</loc></url>`)
  .join("\n")}\n</urlset>\n`;
writeFileSync(new URL("../public/sitemap-dofus-pages.xml", import.meta.url), xml);
console.log(`sitemap-dofus-pages.xml : ${urls.length} URLs`);
