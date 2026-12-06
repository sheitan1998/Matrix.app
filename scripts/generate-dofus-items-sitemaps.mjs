/**
 * Genere public/sitemap-dofus-items-1.xml ... N.xml (fichiers statiques servis
 * directement par l'hebergeur, sans reecriture ni fonction) depuis DofusDB.
 * A relancer une fois par mois, puis deployer.
 * Usage : node scripts/generate-dofus-items-sitemaps.mjs
 */
import { writeFileSync } from "node:fs";

const SITE = "https://matrix-hub.app";
const URLS_PER_FILE = 5000;
const API_PAGE_SIZE = 50;
const CONCURRENCY = 6;

const slugify = (value) => String(value || "")
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "");

async function fetchItems(skip, limit) {
  const query = new URLSearchParams({ "$limit": String(limit), "$skip": String(skip), "$sort[id]": "1" });
  for (const field of ["id", "name", "slug", "typeId"]) query.append("$select[]", field);
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(`https://api.dofusdb.fr/items?${query}`, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(20000) });
      if (!response.ok) throw new Error(`DofusDB ${response.status} skip=${skip}`);
      const result = await response.json();
      if (!Array.isArray(result?.data)) throw new Error("Invalid DofusDB response");
      return result;
    } catch (error) {
      if (attempt >= 4) throw error;
      await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
    }
  }
}

const first = await fetchItems(0, 1);
const total = Number(first.total);
if (!Number.isSafeInteger(total) || total < 1) throw new Error("Invalid DofusDB total");

const rows = [];
const offsets = [];
for (let offset = 0; offset < total; offset += API_PAGE_SIZE) offsets.push(offset);
for (let i = 0; i < offsets.length; i += CONCURRENCY) {
  const batch = await Promise.all(offsets.slice(i, i + CONCURRENCY).map((offset) => fetchItems(offset, Math.min(API_PAGE_SIZE, total - offset))));
  for (const result of batch) rows.push(...result.data);
}

const seen = new Set();
const entries = [];
for (const row of rows.sort((a, b) => Number(a.id) - Number(b.id))) {
  const id = Number(row?.id);
  const name = String(row?.name?.fr || row?.name?.en || "").trim();
  if (!Number.isSafeInteger(id) || id <= 0 || !name || !(Number(row?.typeId) > 0) || seen.has(id)) continue;
  const slug = slugify(row?.slug?.fr || row?.name?.fr || name);
  if (!slug) continue;
  seen.add(id);
  entries.push(`${slug}-${id}`);
}

const files = Math.ceil(entries.length / URLS_PER_FILE);
for (let page = 1; page <= files; page++) {
  const urls = entries.slice((page - 1) * URLS_PER_FILE, page * URLS_PER_FILE).map((entry) => `  <url><loc>${SITE}/dofus/items/${entry}</loc></url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
  writeFileSync(new URL(`../public/sitemap-dofus-items-${page}.xml`, import.meta.url), xml);
  console.log(`sitemap-dofus-items-${page}.xml : ${urls.length} URLs`);
}
if (files !== 5) console.warn(`ATTENTION : ${files} fichiers generes, l'index public/sitemap.xml en reference 5.`);
