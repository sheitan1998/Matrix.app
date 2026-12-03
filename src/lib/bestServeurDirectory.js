/**
 * Règles pures de l'annuaire Best Serveur.
 * Aucun import : ces fonctions sont partagées par les pages, les fiches,
 * le sitemap et testables directement avec `node --test`.
 */

export const DIRECTORY_SORTS = ["votes_month", "newest", "general"];
export const DEFAULT_SORT = "votes_month";

const PLATFORM_MARKERS = new Set(["discord", "nexus"]);

export const cleanText = (value) => String(value ?? "").replace(/\s+/g, " ").trim();

export const slugify = (text) =>
  cleanText(text)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export function normalizeTag(raw) {
  return String(raw || "").replace(/^#+/, "").replace(/\s+/g, " ").trim().slice(0, 24);
}

export function serverTagsOf(server) {
  const raw = Array.isArray(server?.tags)
    ? server.tags
    : typeof server?.tags === "string"
      ? server.tags.split(",")
      : [];
  const seen = new Set();
  const out = [];
  for (const item of raw) {
    const tag = normalizeTag(item);
    if (!tag) continue;
    const key = tag.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(tag);
    if (out.length >= 5) break;
  }
  return out;
}

export function serverHasTag(server, tag) {
  const clean = normalizeTag(tag);
  if (!clean) return true;
  const wanted = clean.toLowerCase();
  return serverTagsOf(server).some((item) => item.toLowerCase() === wanted);
}

const uniqueList = (raw) => {
  const seen = new Set();
  const out = [];
  for (const item of raw) {
    const name = cleanText(item);
    if (!name) continue;
    const key = name.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(name);
  }
  return out;
};

export function serverGamesOf(server) {
  return uniqueList([...(server?.games || []), server?.game]);
}

/** Catégories thématiques : les marqueurs de plateforme (DISCORD / NEXUS) sont exclus. */
export function serverCategoriesOf(server) {
  return uniqueList([...(server?.categories || []), server?.category]).filter(
    (name) => !PLATFORM_MARKERS.has(name.toLowerCase())
  );
}

/**
 * Catégories d'un serveur, limitées aux catégories réellement publiées.
 * `allowedSlugs` doit être fourni (tableau ou Set) : sans cette liste, aucun
 * lien n'est produit, pour ne jamais pointer vers une page de catégorie absente.
 */
export function serverCategoryLinks(server, allowedSlugs) {
  const allowed =
    allowedSlugs instanceof Set
      ? allowedSlugs
      : Array.isArray(allowedSlugs)
        ? new Set(allowedSlugs.map(String))
        : null;
  if (!allowed) return [];

  const names = Array.isArray(server?.categories) && server.categories.length
    ? server.categories
    : server?.category
      ? [server.category]
      : [];
  const slugs = Array.isArray(server?.category_slugs) && server.category_slugs.length
    ? server.category_slugs
    : server?.category_slug
      ? [server.category_slug]
      : [];

  const seen = new Set();
  const out = [];
  names.forEach((rawName, index) => {
    const name = cleanText(rawName);
    if (!name || PLATFORM_MARKERS.has(name.toLowerCase())) return;
    const slug = String(slugs[index] || slugify(name));
    if (!slug || !allowed.has(slug) || seen.has(slug)) return;
    seen.add(slug);
    out.push({ name, slug });
  });
  return out;
}

/** Une annonce expirée (recherche de joueurs) ne doit ni être indexée ni listée dans le sitemap. */
export function isExpiredAd(server, now = Date.now()) {
  const raw = server?.expires_at;
  if (!raw) return false;
  const time = new Date(raw).getTime();
  return Number.isFinite(time) && time < now;
}

export function hasIndexableContent(server) {
  if (!server) return false;
  return (
    cleanText(server.description).length >= 30 ||
    serverGamesOf(server).length > 0 ||
    serverCategoriesOf(server).length > 0 ||
    serverTagsOf(server).length > 0
  );
}

/** Règle unique d'indexation des fiches (page + sitemap). */
export function isServerIndexable(server, now = Date.now()) {
  return !!server && !isExpiredAd(server, now) && hasIndexableContent(server);
}

const normalizeSort = (value) => (DIRECTORY_SORTS.includes(value) ? value : DEFAULT_SORT);

/** Paramètres de l'annuaire lus dans l'URL (view, q, tag, sort). */
export function parseDirectoryParams(search = "") {
  const params = new URLSearchParams(search);
  const q = cleanText(params.get("q"));
  const tag = cleanText(params.get("tag"));
  return {
    view: params.get("view") === "list" || q || tag ? "list" : "categories",
    q,
    tag,
    sort: normalizeSort(params.get("sort")),
  };
}

/** Query string de l'annuaire — jamais de chemin, le canonique reste la page nue. */
export function buildDirectoryQuery({ view = "categories", q = "", tag = "", sort = DEFAULT_SORT } = {}) {
  const params = new URLSearchParams();
  const query = cleanText(q);
  const activeTag = cleanText(tag);
  const activeSort = normalizeSort(sort);
  if (view === "list" || query || activeTag) params.set("view", "list");
  if (query) params.set("q", query);
  if (activeTag) params.set("tag", activeTag);
  if (activeSort !== DEFAULT_SORT) params.set("sort", activeSort);
  const value = params.toString();
  return value ? `?${value}` : "";
}

export function parseCategoryParams(search = "") {
  const params = new URLSearchParams(search);
  return {
    q: cleanText(params.get("q")),
    tag: cleanText(params.get("tag")),
    sort: normalizeSort(params.get("sort")),
  };
}

export function buildCategoryQuery({ q = "", tag = "", sort = DEFAULT_SORT } = {}) {
  const params = new URLSearchParams();
  const query = cleanText(q);
  const activeTag = cleanText(tag);
  const activeSort = normalizeSort(sort);
  if (query) params.set("q", query);
  if (activeTag) params.set("tag", activeTag);
  if (activeSort !== DEFAULT_SORT) params.set("sort", activeSort);
  const value = params.toString();
  return value ? `?${value}` : "";
}

export function filterServers(servers = [], { search = "", tag = "" } = {}) {
  let list = Array.isArray(servers) ? servers : [];
  if (tag) list = list.filter((server) => serverHasTag(server, tag));
  const query = cleanText(search).toLowerCase();
  if (!query) return list;
  return list.filter(
    (server) =>
      cleanText(server?.title).toLowerCase().includes(query) ||
      cleanText(server?.description).toLowerCase().includes(query) ||
      serverGamesOf(server).some((game) => game.toLowerCase().includes(query)) ||
      serverTagsOf(server).some((item) => item.toLowerCase().includes(query))
  );
}

export function sortServers(servers = [], sortBy = DEFAULT_SORT) {
  const list = [...(Array.isArray(servers) ? servers : [])];
  if (sortBy === "newest") {
    return list.sort((a, b) =>
      String(b?.created_date || "").localeCompare(String(a?.created_date || ""))
    );
  }
  if (sortBy === "general") {
    return list.sort((a, b) => (Number(b?.votes) || 0) - (Number(a?.votes) || 0));
  }
  return list.sort(
    (a, b) =>
      (Number(b?.votes_month) || 0) - (Number(a?.votes_month) || 0) ||
      (Number(b?.votes) || 0) - (Number(a?.votes) || 0)
  );
}