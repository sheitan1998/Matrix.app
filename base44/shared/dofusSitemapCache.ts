import { escapeXml, urlsetXml, sitemapIndexXml } from "./sitemapXml.ts";

export const SITE_URL = "https://matrix-hub.app";
export const URLS_PER_FILE = 5000;
// 30 jours : le dernier cache valide reste servi jusqu'au rafraichissement mensuel suivant.
export const CACHE_TTL = 30 * 24 * 60 * 60 * 1000;
export const MAX_FILES = 200;
const CHUNK_SIZE = 16000;
const MAX_XML_BYTES = 50 * 1024 * 1024;
const pageKey = (key) => `dofus-items:${key}`;

export function bodyForIndex(fileCount = 5) {
  return sitemapIndexXml(Array.from({ length: fileCount }, (_, i) => `${SITE_URL}/functions/sitemapDofusItems?page=${i + 1}`));
}

export function bodyForEntries(entries) {
  if (entries.length > URLS_PER_FILE || new Set(entries).size !== entries.length || entries.some((entry) => !/^[a-z0-9-]+-\d+$/.test(entry))) {
    throw new Error("Invalid Dofus sitemap entries");
  }
  const body = urlsetXml(entries.map((entry) => `  <url><loc>${escapeXml(`${SITE_URL}/dofus/items/${entry}`)}</loc></url>`));
  if (new TextEncoder().encode(body).byteLength >= MAX_XML_BYTES) throw new Error("Dofus sitemap exceeds 50 MB");
  return body;
}

/** Une seule lecture bornee, compatible avec les anciens morceaux deja prechauffes.
 * On selectionne la derniere generation COMPLETE, jamais un melange de versions.
 */
export async function readStored(base44, key) {
  const result = await base44.asServiceRole.entities.SitemapCache.filter(
    { page_key: pageKey(key) },
    { limit: 100, sort: "-generated_at", fields: ["id", "key", "entries", "chunk_index", "item_count", "total", "generated_at"] }
  );
  const records = result?.items || [];
  const generations = new Map();
  for (const record of records) {
    const version = `${record.generated_at}|${String(record.key).replace(/:\d+$/, "")}`;
    if (!generations.has(version)) generations.set(version, []);
    generations.get(version).push(record);
  }
  const ordered = [...generations.values()].sort((a, b) => Date.parse(b[0].generated_at) - Date.parse(a[0].generated_at));
  for (const chunks of ordered) {
    chunks.sort((a, b) => a.chunk_index - b.chunk_index);
    const first = chunks[0];
    const itemCount = Number(first.item_count);
    const generatedAt = Date.parse(first.generated_at);
    if (!Number.isFinite(generatedAt) || !Number.isSafeInteger(itemCount) || itemCount < 1) continue;
    if (!chunks.every((chunk, i) => chunk.chunk_index === i && Number(chunk.item_count) === itemCount && Number(chunk.total) === Number(first.total))) continue;
    if (key === "index") {
      if (itemCount > MAX_FILES) continue;
      return { records, body: bodyForIndex(itemCount), itemCount, total: Number(first.total), generatedAt };
    }
    const entries = chunks.map((chunk) => chunk.entries || "").join("").split("\n").filter(Boolean);
    if (entries.length !== itemCount || itemCount > URLS_PER_FILE || new Set(entries).size !== entries.length) continue;
    if (entries.some((entry) => !/^[a-z0-9-]+-\d+$/.test(entry))) continue;
    return { records, body: bodyForEntries(entries), itemCount, total: Number(first.total), generatedAt };
  }
  return null;
}

/** Publication sans trou de cache : nouveaux morceaux AVANT le retrait des anciens.
 * Une creation incomplete laisse l'ancienne generation intacte et lisible.
 */
export async function writeStored(base44, key, entry, existingRecords = []) {
  const text = entry.entries || "";
  // Valider AVANT toute ecriture : un lot invalide ne doit pas remplacer le dernier cache sain.
  if (!Number.isSafeInteger(entry.itemCount) || entry.itemCount < 1 || !Number.isFinite(entry.generatedAt)) {
    throw new Error("Invalid sitemap cache metadata; previous generation preserved");
  }
  if (key === "index") {
    if (entry.itemCount > MAX_FILES) throw new Error("Invalid sitemap index size");
    bodyForIndex(entry.itemCount);
  } else {
    const entries = text.split("\n");
    if (entries.length !== entry.itemCount) throw new Error("Incomplete sitemap cache; previous generation preserved");
    bodyForEntries(entries);
  }
  const contents = [];
  for (let index = 0; index < text.length; index += CHUNK_SIZE) contents.push(text.slice(index, index + CHUNK_SIZE));
  if (!contents.length) contents.push("");
  const version = crypto.randomUUID();
  const records = contents.map((entries, chunk_index) => ({
    page_key: pageKey(key),
    key: `${pageKey(key)}:${version}:${chunk_index}`,
    chunk_index,
    entries,
    item_count: entry.itemCount,
    total: entry.total,
    generated_at: new Date(entry.generatedAt).toISOString(),
  }));
  const created = await base44.asServiceRole.entities.SitemapCache.bulkCreate(records);
  if (!Array.isArray(created) || created.length !== records.length) throw new Error("Incomplete sitemap cache write; previous generation preserved");
  if (existingRecords.length) {
    await base44.asServiceRole.entities.SitemapCache.deleteMany({ id: { $in: existingRecords.map((record) => record.id) } });
  }
}

/** Le visiteur n'attend JAMAIS une regeneration ou une lecture bloquee. */
export async function readStoredWithin(base44, key, timeoutMs = 1400) {
  let timer;
  try {
    return await Promise.race([
      readStored(base44, key),
      new Promise((_, reject) => { timer = setTimeout(() => reject(new Error("Dofus sitemap cache read deadline")), timeoutMs); }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}