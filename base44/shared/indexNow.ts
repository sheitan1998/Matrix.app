export const INDEXNOW_HOST = "matrix-hub.app";
export const INDEXNOW_KEY = "c8d162271a9b4168bb0741136d2330ff";
export const INDEXNOW_KEY_LOCATION = `https://${INDEXNOW_HOST}/${INDEXNOW_KEY}.txt`;
export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/IndexNow";
export const INDEXNOW_MAX_URLS = 500;
export const INDEXNOW_BATCH_SIZE = 100;

/**
 * Même politique noindex que src/lib/seoRoutes.js.
 * Ce module est côté serveur : il ne peut pas importer src/.
 */
const NOINDEX_PREFIXES = [
  "/admin",
  "/mon-profil",
  "/profil-createur",
  "/profile",
  "/creator",
  "/wallet",
  "/notifications",
  "/oauth",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/mfa",
  "/dashboard",
  "/upload",
  "/studio",
  "/live-bot",
  "/affiliate",
  "/boutique-matrix",
  "/boutique-nexus",
  "/market",
  "/recherche-joueur",
  "/recherche-createur",
  "/playlists",
  "/subscriptions",
  "/trending",
  "/watch",
  "/live",
  "/channel",
  "/search",
  "/stream",
  "/twitch",
  "/shorts",
  "/community/subscription",
  "/progression",
  "/nexus/invite",
  "/auth",
  "/experience",
  "/vue",
  "/nexus",
  "/api",
  "/functions",
  "/assets",
  "/icons",
  "/images",
  "/media",
  "/downloads",
  "/child-games",
  "/sitemap",
  "/robots.txt",
  "/404",
];

/** Anciennes URLs redirigées : jamais soumises à IndexNow. */
const NON_CANONICAL_PATHS = new Set([
  "/casino",
  "/roulette",
  "/prospecteurs",
  "/community",
  "/fortnite",
  "/fortnite-map",
  "/tuto-gaming/dofus",
  "/tuto-gaming/rocket-league",
  "/tuto-gaming/farming-simulator-25",
]);

const NON_CANONICAL_PREFIXES = ["/prospecteurs/"];

const BLOCKED_EXTENSIONS = new Set([
  "xml",
  "txt",
  "json",
  "png",
  "jpg",
  "jpeg",
  "webp",
  "gif",
  "svg",
  "ico",
  "pdf",
  "js",
  "css",
  "map",
  "webmanifest",
]);

export type IndexNowRejected = { url: string; reason: string };
export type IndexNowValidation = { accepted: string[]; rejected: IndexNowRejected[] };
export type IndexNowBatchResult = {
  status: number;
  ok: boolean;
  count: number;
  message: string;
  response?: string;
  retry_after?: string | null;
};

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function isNoindexPath(pathname: string): boolean {
  const path = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  if (path === "/404" || path.startsWith("/404/")) return true;
  if (path.endsWith("/api")) return true;
  return NOINDEX_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}

function isNonCanonicalPath(pathname: string): boolean {
  const path = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  if (NON_CANONICAL_PATHS.has(path)) return true;
  return NON_CANONICAL_PREFIXES.some((prefix) => path.startsWith(prefix));
}

function hasBlockedExtension(pathname: string): boolean {
  const lastSegment = pathname.split("/").pop() || "";
  const dot = lastSegment.lastIndexOf(".");
  if (dot <= 0) return false;
  return BLOCKED_EXTENSIONS.has(lastSegment.slice(dot + 1).toLowerCase());
}

function cleanText(value: unknown): string {
  return String(value || "").replace(/\s+/g, " ").trim();
}

/** Mêmes règles d'éligibilité que src/lib/bestServeurDirectory.js. */
function isExpiredAd(server: any): boolean {
  const raw = server?.expires_at;
  if (!raw) return false;
  const time = new Date(raw).getTime();
  return Number.isFinite(time) && time < Date.now();
}

function hasServerContent(server: any): boolean {
  const description = cleanText(server?.description);
  const games = [...(server?.games || []), server?.game].filter(Boolean);
  const categories = [...(server?.categories || []), server?.category].filter(
    (name: any) =>
      name && !["discord", "nexus"].includes(String(name).trim().toLowerCase())
  );
  const tags = server?.tags || [];
  return (
    description.length >= 30 ||
    games.length > 0 ||
    categories.length > 0 ||
    tags.length > 0
  );
}

function isServerIndexable(server: any): boolean {
  return (
    !!server &&
    !!server.title &&
    !isExpiredAd(server) &&
    hasServerContent(server)
  );
}

/** Même règle que CreatorAdProfile : description >= 80 et fiche active. */
function isCreatorIndexable(creator: any): boolean {
  return (
    !!creator &&
    creator.is_active !== false &&
    cleanText(creator.description).length >= 80
  );
}

/** Même règle que le sitemap : page publiée et active uniquement. */
function isDynamicPageIndexable(page: any): boolean {
  return (
    !!page &&
    page.status === "published" &&
    page.is_active !== false
  );
}

/**
 * Vérifie les noindex dynamiques que la liste statique ne peut pas connaître :
 * fiches serveur incomplètes/expirées, créateurs inactifs ou sans description,
 * pages éditoriales non publiées. Les lectures sont groupées par type.
 */
export async function filterIndexableUrls(
  base44: any,
  urls: string[]
): Promise<IndexNowValidation> {
  const rejected: IndexNowRejected[] = [];
  const accepted: string[] = [];
  const serverSlugs = new Set<string>();
  const creatorSlugs = new Set<string>();
  const pageSlugs = new Set<string>();
  const gameSlugs = new Set<string>();
  const nexusGameSlugs = new Set<string>();
  const categorySlugs = new Set<string>();
  const partsByUrl = new Map<string, string[]>();
  const isRecordId = (value: string) => /^[0-9a-f]{24}$/i.test(value);

  for (const url of urls) {
    const path = new URL(url).pathname.replace(/\/+$/, "") || "/";
    const parts = path.split("/").filter(Boolean).map((part) => safeDecode(part));
    partsByUrl.set(url, parts);

    if (parts[0] === "servers" && parts.length === 2) serverSlugs.add(parts[1]);
    else if (parts[0] === "createur" && parts.length === 2) creatorSlugs.add(parts[1]);
    else if (parts[0] === "page" && parts.length === 2) pageSlugs.add(parts[1]);
    else if (parts[0] === "tuto-gaming" && parts.length === 2) gameSlugs.add(parts[1]);
    else if (parts[0] === "nexus-game" && parts.length === 2) nexusGameSlugs.add(parts[1]);
    else if (parts[0] === "best-serveurs" && parts[1] === "category" && parts.length === 3) {
      categorySlugs.add(parts[2]);
    }
  }

  const serverIds = [...serverSlugs].filter(isRecordId);
  const creatorIds = [...creatorSlugs].filter(isRecordId);
  const pageIds = [...pageSlugs].filter(isRecordId);

  const [
    serversBySlug,
    serversById,
    creatorsBySlug,
    creatorsById,
    pagesBySlug,
    pagesById,
    gamesBySlug,
    nexusGamesBySlug,
    categoriesBySlug,
  ] = await Promise.all([
    serverSlugs.size
      ? base44.asServiceRole.entities.ServerAd.filter(
          { slug: { $in: [...serverSlugs] } },
          { limit: 500 }
        )
      : Promise.resolve({ items: [] }),
    serverIds.length
      ? base44.asServiceRole.entities.ServerAd.filter(
          { id: { $in: serverIds } },
          { limit: 500 }
        )
      : Promise.resolve({ items: [] }),
    creatorSlugs.size
      ? base44.asServiceRole.entities.CreatorChannel.filter(
          { slug: { $in: [...creatorSlugs] } },
          { limit: 500 }
        )
      : Promise.resolve({ items: [] }),
    creatorIds.length
      ? base44.asServiceRole.entities.CreatorChannel.filter(
          { id: { $in: creatorIds } },
          { limit: 500 }
        )
      : Promise.resolve({ items: [] }),
    pageSlugs.size
      ? base44.asServiceRole.entities.DynamicPage.filter(
          { slug: { $in: [...pageSlugs] } },
          { limit: 500 }
        )
      : Promise.resolve({ items: [] }),
    pageIds.length
      ? base44.asServiceRole.entities.DynamicPage.filter(
          { id: { $in: pageIds } },
          { limit: 500 }
        )
      : Promise.resolve({ items: [] }),
    gameSlugs.size
      ? base44.asServiceRole.entities.Game.filter(
          { slug: { $in: [...gameSlugs] }, is_active: true },
          { limit: 500 }
        )
      : Promise.resolve({ items: [] }),
    nexusGameSlugs.size
      ? base44.asServiceRole.entities.NexusCatalogGame.filter(
          { slug: { $in: [...nexusGameSlugs] }, is_active: true },
          { limit: 500 }
        )
      : Promise.resolve({ items: [] }),
    categorySlugs.size
      ? base44.asServiceRole.entities.ServerCategory.filter(
          { slug: { $in: [...categorySlugs] }, is_active: true },
          { limit: 500 }
        )
      : Promise.resolve({ items: [] }),
  ]);

  const serverMap = new Map<string, any>();
  for (const server of [
    ...(serversBySlug?.items || []),
    ...(serversById?.items || []),
  ]) {
    if (server.slug) serverMap.set(String(server.slug), server);
    if (server.id) serverMap.set(String(server.id), server);
  }

  const creatorMap = new Map<string, any>();
  for (const creator of [
    ...(creatorsBySlug?.items || []),
    ...(creatorsById?.items || []),
  ]) {
    if (creator.slug) creatorMap.set(String(creator.slug), creator);
    if (creator.id) creatorMap.set(String(creator.id), creator);
  }

  const pageMap = new Map<string, any>();
  for (const page of [
    ...(pagesBySlug?.items || []),
    ...(pagesById?.items || []),
  ]) {
    if (page.slug) pageMap.set(String(page.slug), page);
    if (page.id) pageMap.set(String(page.id), page);
  }

  const gameMap = new Map<string, any>();
  for (const game of gamesBySlug?.items || []) {
    if (game.slug) gameMap.set(String(game.slug), game);
  }

  const nexusGameMap = new Map<string, any>();
  for (const game of nexusGamesBySlug?.items || []) {
    if (game.slug) nexusGameMap.set(String(game.slug), game);
  }

  const categoryMap = new Map<string, any>();
  for (const category of categoriesBySlug?.items || []) {
    if (category.slug) categoryMap.set(String(category.slug), category);
  }

  // Même règle que le sitemap : une catégorie n'est indexable que si au moins
  // une fiche serveur éligible l'utilise.
  const usedCategorySlugs = new Set<string>();
  const usedCategoryNames = new Set<string>();
  if (categorySlugs.size) {
    const serversPage = await base44.asServiceRole.entities.ServerAd.filter(
      { type: "server" },
      { limit: 2000 }
    );
    for (const server of serversPage?.items || []) {
      if (!isServerIndexable(server)) continue;
      for (const slug of [
        ...(server.category_slugs || []),
        server.category_slug,
      ]) {
        if (slug) usedCategorySlugs.add(String(slug));
      }
      for (const name of [...(server.categories || []), server.category]) {
        if (name) usedCategoryNames.add(String(name));
      }
    }
  }

  for (const url of urls) {
    const parts = partsByUrl.get(url) || [];
    const type = parts[0];

    if (type === "servers") {
      if (parts.length !== 2) {
        rejected.push({ url, reason: "unsupported_path" });
        continue;
      }
      const server = serverMap.get(parts[1]);
      if (!server || !isServerIndexable(server)) {
        rejected.push({ url, reason: "listing_noindex" });
        continue;
      }
    } else if (type === "createur") {
      if (parts.length !== 2) {
        rejected.push({ url, reason: "unsupported_path" });
        continue;
      }
      const creator = creatorMap.get(parts[1]);
      if (!creator || !isCreatorIndexable(creator)) {
        rejected.push({ url, reason: "listing_noindex" });
        continue;
      }
    } else if (type === "page") {
      if (parts.length !== 2) {
        rejected.push({ url, reason: "unsupported_path" });
        continue;
      }
      const page = pageMap.get(parts[1]);
      if (!page || !isDynamicPageIndexable(page)) {
        rejected.push({ url, reason: "listing_noindex" });
        continue;
      }
    } else if (type === "tuto-gaming" && parts.length === 2) {
      const game = gameMap.get(parts[1]);
      if (!game || game.is_active === false) {
        rejected.push({ url, reason: "game_noindex" });
        continue;
      }
    } else if (type === "nexus-game" && parts.length === 2) {
      const game = nexusGameMap.get(parts[1]);
      if (!game || game.is_active === false) {
        rejected.push({ url, reason: "game_noindex" });
        continue;
      }
    } else if (
      type === "best-serveurs" &&
      parts[1] === "category" &&
      parts.length === 3
    ) {
      const category = categoryMap.get(parts[2]);
      if (!category || category.is_active === false) {
        rejected.push({ url, reason: "category_noindex" });
        continue;
      }
      if (
        !usedCategorySlugs.has(parts[2]) &&
        !usedCategoryNames.has(String(category.name || ""))
      ) {
        rejected.push({ url, reason: "category_noindex" });
        continue;
      }
    }

    accepted.push(url);
  }

  return { accepted, rejected };
}

/**
 * Valide et normalise une liste d'URLs :
 * - HTTPS uniquement, host matrix-hub.app exact, sans port, userinfo, query ni hash ;
 * - rejette les routes noindex, privées, techniques et non canoniques ;
 * - déduplique les URLs normalisées.
 */
export function validateIndexNowUrls(input: unknown): IndexNowValidation {
  const values = Array.isArray(input) ? input : [];
  const accepted: string[] = [];
  const rejected: IndexNowRejected[] = [];
  const seen = new Set<string>();

  for (const raw of values) {
    const value = typeof raw === "string" ? raw.trim() : "";
    if (!value) {
      rejected.push({ url: "", reason: "url_empty" });
      continue;
    }
    if (value.length > 2048) {
      rejected.push({ url: "url_too_long", reason: "url_too_long" });
      continue;
    }

    let parsed: URL;
    try {
      parsed = new URL(value);
    } catch {
      rejected.push({ url: "invalid_url", reason: "url_invalid" });
      continue;
    }

    // Jamais de credentials, query ou hash dans les URLs renvoyées/loguées.
    const safeUrl = `${parsed.origin}${parsed.pathname}`;

    if (parsed.protocol !== "https:") {
      rejected.push({ url: safeUrl, reason: "https_required" });
      continue;
    }
    if (parsed.hostname !== INDEXNOW_HOST) {
      rejected.push({ url: safeUrl, reason: "host_not_allowed" });
      continue;
    }
    if (parsed.port) {
      rejected.push({ url: safeUrl, reason: "port_not_allowed" });
      continue;
    }
    if (parsed.username || parsed.password) {
      rejected.push({ url: safeUrl, reason: "credentials_not_allowed" });
      continue;
    }
    if (parsed.search) {
      rejected.push({ url: safeUrl, reason: "query_not_allowed" });
      continue;
    }
    if (parsed.hash) {
      rejected.push({ url: safeUrl, reason: "hash_not_allowed" });
      continue;
    }

    const rawPath = parsed.pathname.replace(/\/+$/, "") || "/";
    const checkPath = safeDecode(rawPath);

    if (isNoindexPath(checkPath)) {
      rejected.push({ url: safeUrl, reason: "noindex" });
      continue;
    }
    if (isNonCanonicalPath(checkPath)) {
      rejected.push({ url: safeUrl, reason: "non_canonical" });
      continue;
    }
    if (hasBlockedExtension(checkPath)) {
      rejected.push({ url: safeUrl, reason: "asset_not_allowed" });
      continue;
    }

    const normalized = `https://${INDEXNOW_HOST}${rawPath}`;
    if (seen.has(normalized)) {
      rejected.push({ url: normalized, reason: "duplicate" });
      continue;
    }
    seen.add(normalized);
    accepted.push(normalized);
  }

  return { accepted, rejected };
}

export function chunkUrls(urls: string[], size = INDEXNOW_BATCH_SIZE): string[][] {
  const chunks: string[][] = [];
  for (let index = 0; index < urls.length; index += size) {
    chunks.push(urls.slice(index, index + size));
  }
  return chunks;
}

const STATUS_MESSAGES: Record<number, string> = {
  200: "URLs submitted successfully",
  202: "URLs accepted; key validation is pending",
  400: "Bad request: invalid URL format or payload",
  403: "Forbidden: key not valid or not authorized for the host",
  422: "Unprocessable: URLs do not belong to the host or key mismatch",
  429: "Too many requests: retry later",
};

/** Envoie un lot à IndexNow et renvoie un résultat exploitable, sans lever. */
export async function submitIndexNowBatch(urls: string[]): Promise<IndexNowBatchResult> {
  try {
    const response = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: INDEXNOW_HOST,
        key: INDEXNOW_KEY,
        keyLocation: INDEXNOW_KEY_LOCATION,
        urlList: urls,
      }),
      signal: AbortSignal.timeout(15000),
    });

    const body = await response.text().catch(() => "");
    const status = response.status;

    return {
      status,
      ok: status === 200 || status === 202,
      count: urls.length,
      message: STATUS_MESSAGES[status] || `IndexNow returned HTTP ${status}`,
      response: body.slice(0, 500),
      retry_after: response.headers.get("retry-after"),
    };
  } catch (error) {
    return {
      status: 0,
      ok: false,
      count: urls.length,
      message: error instanceof Error ? error.message : "IndexNow request failed",
      response: "",
      retry_after: null,
    };
  }
}