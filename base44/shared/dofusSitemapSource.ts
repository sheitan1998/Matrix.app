import { dofusItemSlug } from "./dofusData.ts";
import { URLS_PER_FILE, MAX_FILES } from "./dofusSitemapCache.ts";

const API_PAGE_SIZE = 50;
const FETCH_CONCURRENCY = 6;

/** Appele uniquement par le prechauffage admin, jamais pendant un GET public. */
async function fetchItems(skip, limit) {
  const query = new URLSearchParams({ "$limit": String(limit), "$skip": String(skip), "$sort[id]": "1" });
  for (const field of ["id", "name", "slug", "typeId"]) query.append("$select[]", field);
  const response = await fetch(`https://api.dofusdb.fr/items?${query}`, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) throw new Error(`DofusDB items (${response.status}) skip=${skip}`);
  const result = await response.json();
  if (!Array.isArray(result?.data)) throw new Error("Invalid DofusDB response");
  return result;
}

function toEntries(rows) {
  const seen = new Set();
  const entries = [];
  for (const row of rows) {
    const id = Number(row?.id);
    const name = String(row?.name?.fr || row?.name?.en || "").trim();
    if (!Number.isSafeInteger(id) || id <= 0 || !name || !(Number(row?.typeId) > 0) || seen.has(id)) continue;
    const slug = dofusItemSlug(row?.slug?.fr || row?.name?.fr || name);
    if (!slug) continue;
    seen.add(id);
    entries.push(`${slug}-${id}`);
  }
  return entries;
}

export async function buildDofusSitemap(page) {
  const first = await fetchItems(0, 1);
  const total = Number(first.total);
  if (!Number.isSafeInteger(total) || total < 1) throw new Error("Invalid DofusDB total; previous cache preserved");
  if (page === null) {
    const fileCount = Math.ceil(total / URLS_PER_FILE);
    if (fileCount > MAX_FILES) throw new Error("Dofus sitemap file limit exceeded");
    return { entries: "", itemCount: fileCount, total, generatedAt: Date.now() };
  }
  const skip = (page - 1) * URLS_PER_FILE;
  const count = Math.max(0, Math.min(URLS_PER_FILE, total - skip));
  if (!count) throw new Error("Dofus page outside catalog; previous cache preserved");
  const rows = [];
  for (let start = 0; start < count; start += API_PAGE_SIZE * FETCH_CONCURRENCY) {
    const offsets = [];
    for (let offset = start; offset < Math.min(count, start + API_PAGE_SIZE * FETCH_CONCURRENCY); offset += API_PAGE_SIZE) offsets.push(offset);
    const batch = await Promise.allSettled(offsets.map((offset) => fetchItems(skip + offset, Math.min(API_PAGE_SIZE, count - offset))));
    for (const result of batch) {
      if (result.status === "rejected") throw result.reason;
      if (Number(result.value.total) !== total) throw new Error("Dofus catalog changed during refresh; previous cache preserved");
      rows.push(...result.value.data);
    }
  }
  if (rows.length !== count) throw new Error("Incomplete DofusDB slice; previous cache preserved");
  const entries = toEntries(rows);
  if (!entries.length) throw new Error("No named and categorized items; previous cache preserved");
  return { entries: entries.join("\n"), itemCount: entries.length, total, generatedAt: Date.now() };
}