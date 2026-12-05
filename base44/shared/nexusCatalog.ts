const FEED_URL = "https://gamemonetize.com/feed.php";
// Le flux accepte de grands lots : 2000 jeux par page réduit fortement le nombre
// de requêtes nécessaires pour parcourir tout le catalogue.
export const FEED_PAGE_SIZE = 2000;
const REQUEST_TIMEOUT_MS = 20000;
const PAGE_ATTEMPTS = 2;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Slug stable et lisible : titre sans accents + identifiant du flux (unicite garantie). */
export function slugifyGameTitle(value) {
  const base = String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/g, "");
  return base || "jeu";
}

export function gameSlug(raw) {
  const id = String(raw?.id ?? raw?.external_id ?? "").trim();
  return `${slugifyGameTitle(raw?.title)}-${id}`.replace(/-+$/g, "");
}

const CATEGORY_RULES = [
  { key: "Action", words: ["action", "shoot", "shooter", "fight", "combat", "battle", "war", "zombie", "ninja", "survival"] },
  { key: "Aventure", words: ["adventure", "rpg", "quest", "explore", "platform"] },
  { key: "Course", words: ["racing", "race", "car", "driving", "driver", "moto", "bike", "truck"] },
  { key: "Sport", words: ["sport", "soccer", "football", "basket", "golf", "tennis", "pool", "boxing"] },
  { key: "Puzzle", words: ["puzzle", "match", "mahjong", "block", "jigsaw", "bubble", "tile"] },
  { key: "Arcade", words: ["arcade", "retro", "classic", "runner", "endless", "flyer", "stack"] },
  { key: "Stratégie", words: ["strategy", "tower", "defense", "defence", "management", "empire", "war"] },
  { key: "Simulation", words: ["simulation", "simulator", "farm", "life", "build", "city", "tycoon"] },
  { key: "Casual", words: ["casual", "clicker", "idle", "girls", "cooking", "dress", "makeover", "hyper"] },
  { key: "Réflexion", words: ["brain", "logic", "quiz", "trivia", "math", "memory", "thinking"] },
  { key: "Multijoueur", words: ["multiplayer", "multi player", "2 player", "2player", ".io", "io game", "duo"] },
];

function deriveCategories(text) {
  return CATEGORY_RULES.filter((rule) => rule.words.some((word) => text.includes(word))).map((rule) => rule.key);
}

function normalize(raw, sortIndex) {
  const tags = String(raw.tags || "").split(",").map((tag) => tag.trim()).filter(Boolean);
  const category = raw.category || "Casual";
  const text = `${raw.title || ""} ${category} ${tags.join(" ")}`.toLowerCase();
  const width = Number(raw.width) || 0;
  const height = Number(raw.height) || 0;

  const shortGame = ["casual", "arcade", "clicker", "cooking", "girls", "puzzle"].some((word) => text.includes(word));
  const hardGame = ["shoot", "battle", "survival", "war", "racing", "boss"].some((word) => text.includes(word));
  const mediumGame = ["puzzle", "strategy", "logic", "brain", "tower"].some((word) => text.includes(word));

  return {
    external_id: String(raw.id),
    slug: gameSlug(raw),
    title: raw.title || "Jeu sans titre",
    description: String(raw.description || "").slice(0, 600),
    instructions: String(raw.instructions || "").slice(0, 600),
    url: raw.url,
    thumb: raw.thumb || "",
    category,
    categories: Array.from(new Set([category, ...deriveCategories(text)])),
    tags: tags.slice(0, 6),
    width,
    height,
    format: height > width ? "portrait" : "landscape",
    compatibility: height > width ? "mobile" : "desktop",
    duration: shortGame ? "short" : "long",
    difficulty: hardGame ? "hard" : mediumGame ? "medium" : "easy",
    sort_index: Number.isFinite(sortIndex) ? sortIndex : 0,
    is_active: true,
  };
}

async function fetchFeedPage(page) {
  let lastError;
  for (let attempt = 1; attempt <= PAGE_ATTEMPTS; attempt++) {
    try {
      const response = await fetch(`${FEED_URL}?format=0&num=${FEED_PAGE_SIZE}&page=${page}`, {
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        headers: { "User-Agent": "MATRIX-NexusGame/2.0" },
      });
      if (response.status === 429) {
        lastError = new Error("HTTP 429 (limite du flux)");
        await sleep(2500 * attempt);
        continue;
      }
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      return Array.isArray(data) ? data : [];
    } catch (error) {
      lastError = error;
      if (attempt < PAGE_ATTEMPTS) await sleep(1500 * attempt);
    }
  }
  throw lastError;
}

async function upsertGames(base44, games) {
  const entities = base44.asServiceRole.entities.NexusCatalogGame;
  let created = 0;
  let updated = 0;

  for (let i = 0; i < games.length; i += 500) {
    const chunk = games.slice(i, i + 500);
    const ids = chunk.map((game) => game.external_id);
    const existingPage = await entities.filter({ external_id: { $in: ids } }, { limit: 500 });
    const existing = existingPage?.items || [];
    const byExternalId = new Map(existing.map((row) => [row.external_id, row]));

    const toCreate = [];
    const toUpdate = [];
    for (const game of chunk) {
      const found = byExternalId.get(game.external_id);
      if (found?.id) toUpdate.push({ id: found.id, ...game });
      else toCreate.push(game);
    }

    if (toCreate.length) {
      await entities.bulkCreate(toCreate);
      created += toCreate.length;
    }
    if (toUpdate.length) {
      await entities.bulkUpdate(toUpdate);
      updated += toUpdate.length;
    }
  }

  return { created, updated };
}

/**
 * Récupère une tranche de pages du flux (pagination complète, sans doublon)
 * et l'enregistre dans NexusCatalogGame. Une page vide signifie la fin du flux.
 */
export async function syncCatalogChunk(base44, { startPage = 1, pages = 8 } = {}) {
  const collected = [];
  const seen = new Set();
  let lastPage = startPage - 1;
  let complete = false;

  for (let offset = 0; offset < pages; offset++) {
    const page = startPage + offset;
    let batch;
    try {
      batch = await fetchFeedPage(page);
    } catch (error) {
      console.warn(`[nexusCatalog] page ${page} ignorée: ${error?.message || error}`);
      break;
    }

    if (!batch.length) {
      complete = true;
      lastPage = page - 1;
      break;
    }

    lastPage = page;
    batch.forEach((raw, index) => {
      if (!raw?.id || !raw?.url) return;
      const id = String(raw.id);
      if (seen.has(id)) return;
      seen.add(id);
      collected.push(normalize(raw, (page - 1) * FEED_PAGE_SIZE + index));
    });

    // Une page incomplète signale la fin du flux.
    if (batch.length < FEED_PAGE_SIZE) {
      complete = true;
      break;
    }

    if (offset < pages - 1) await sleep(1200);
  }

  const { created, updated } = await upsertGames(base44, collected);
  // advanced = au moins une page du flux a réellement été lue (sinon le flux a refusé).
  return { fetched: collected.length, created, updated, lastPage, complete, advanced: lastPage >= startPage };
}