// Synchronisation des contenus GTA VI depuis le GTA Wiki (API MediaWiki, Fandom).
// Les fonctions pures (nettoyage, fusion, garde-fou) sont testables sans réseau.

export const GTA6_WIKI_API = 'https://gta.fandom.com/api.php';
export const GTA6_USER_AGENT = 'MatrixHubBot/1.0 (+https://matrix-hub.app)';

/** Catégories du wiki par rubrique du hub. `min` est le seuil sous lequel un résultat est jugé suspect. */
export const GTA6_SYNC_SOURCES = {
  personnages: { category: 'Characters_in_GTA_VI', type: 'character', min: 20 },
  vehicules: { category: 'Vehicles_in_GTA_VI', type: 'vehicle', min: 50 },
  armes: { category: 'Weapons_in_GTA_VI', type: 'weapon', min: 10 },
  lieux: { category: 'Locations_in_GTA_VI', type: 'location', min: 5 },
  missions: { category: 'Missions_in_GTA_VI', type: 'activity', min: 5 },
  succes: { category: 'Achievements_and_Trophies_in_GTA_VI', type: 'trophy', min: 0 },
  wiki: { category: 'Grand_Theft_Auto_VI', type: 'wiki', min: 0 },
} as const;

export type Gta6SyncKey = keyof typeof GTA6_SYNC_SOURCES;

export type Gta6DynamicEntry = {
  id: string;
  type: string;
  name: string;
  desc: string;
  image: string | null;
  gallery: string[];
  source: 'gta-wiki';
  sourceUrl: string;
};

const WIKI_IMAGE = /^https:\/\/static\.wikia\.nocookie\.net\//;

export function slugifyGta6(title: string) {
  return title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function stripTemplates(text: string) {
  let out = '';
  let depth = 0;
  for (let i = 0; i < text.length; i += 1) {
    if (text.startsWith('{{', i)) { depth += 1; i += 1; continue; }
    if (text.startsWith('}}', i) && depth) { depth -= 1; i += 1; continue; }
    if (!depth) out += text[i];
  }
  return out;
}

/** Première phrase descriptive d'une page : wikitext sans modèles, liens ni balises. */
export function extractIntro(wikitext: string, maxLength = 600) {
  const cleaned = stripTemplates(wikitext || '')
    .replace(/<ref[^>]*>[\s\S]*?<\/ref>|<ref[^>]*\/>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\[\[(?:File|Image|Category):[^\]]*\]\]/gi, '')
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2')
    .replace(/\[\[([^\]]+)\]\]/g, '$1')
    .replace(/'{2,}/g, '')
    .replace(/(?:\s*,){2,}/g, '')
    .replace(/\s+([,.])/g, '$1')
    .replace(/\s{2,}/g, ' ');
  const paragraph = cleaned.split(/\n\s*\n|\n/).map((line) => line.trim()).find((line) => line.length >= 60 && !/^[|!*#:=]/.test(line));
  if (!paragraph) return '';
  return paragraph.length > maxLength ? `${paragraph.slice(0, maxLength - 1).trimEnd()}…` : paragraph;
}

export function normalizeWikiPage(page: any, type: string): Gta6DynamicEntry | null {
  const title = String(page?.title || '').trim();
  if (!title || title.includes(':')) return null;
  const image = page?.original?.source && WIKI_IMAGE.test(page.original.source) ? String(page.original.source) : null;
  const content = page?.revisions?.[0]?.slots?.main?.content ?? '';
  const desc = extractIntro(content);
  return {
    id: slugifyGta6(title),
    type,
    name: title,
    desc,
    image,
    gallery: image ? [image] : [],
    source: 'gta-wiki',
    sourceUrl: `https://gta.fandom.com/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`,
  };
}

/** Une entrée n'est publiée que si elle a un nom, une description exploitable et un visuel. */
export function isPublishable(entry: Gta6DynamicEntry | null): entry is Gta6DynamicEntry {
  return !!entry && !!entry.id && entry.desc.length >= 60 && !!entry.image;
}

async function wikiFetch(params: Record<string, string>) {
  const url = `${GTA6_WIKI_API}?${new URLSearchParams({ format: 'json', formatversion: '2', ...params })}`;
  const response = await fetch(url, { headers: { 'User-Agent': GTA6_USER_AGENT, Accept: 'application/json' }, signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw Object.assign(new Error(`wiki_http_${response.status}`), { status: response.status });
  return response.json();
}

export async function listCategoryTitles(category: string, maxPages = 4) {
  const titles: string[] = [];
  let cursor = '';
  for (let page = 0; page < maxPages; page += 1) {
    const data = await wikiFetch({ action: 'query', list: 'categorymembers', cmtitle: `Category:${category}`, cmnamespace: '0', cmlimit: '500', ...(cursor ? { cmcontinue: cursor } : {}) });
    for (const member of data?.query?.categorymembers || []) titles.push(member.title);
    cursor = data?.continue?.cmcontinue || '';
    if (!cursor) break;
  }
  return titles;
}

export async function fetchWikiPages(titles: string[], type: string, concurrency = 4) {
  const chunks: string[][] = [];
  for (let i = 0; i < titles.length; i += 25) chunks.push(titles.slice(i, i + 25));
  const entries: Gta6DynamicEntry[] = [];
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(concurrency, chunks.length) }, async () => {
    while (next < chunks.length) {
      const chunk = chunks[next++];
      const data = await wikiFetch({ action: 'query', titles: chunk.join('|'), prop: 'revisions|pageimages', rvprop: 'content', rvslots: 'main', rvsection: '0', piprop: 'original', pilimit: '50' });
      for (const page of data?.query?.pages || []) {
        const entry = normalizeWikiPage(page, type);
        if (isPublishable(entry)) entries.push(entry);
      }
    }
  }));
  return entries.sort((a, b) => a.name.localeCompare(b.name, 'en'));
}

export async function syncGta6Source(key: Gta6SyncKey) {
  const source = GTA6_SYNC_SOURCES[key];
  const titles = await listCategoryTitles(source.category);
  return { titles: titles.length, entries: await fetchWikiPages(titles, source.type) };
}

/**
 * Garde-fou anti-pages vides : un résultat vide ou qui perd plus de la moitié des fiches
 * par rapport au dernier jeu valide est rejeté et l'ancien jeu est conservé.
 */
export function guardSyncResult(previous: Gta6DynamicEntry[] | undefined, next: Gta6DynamicEntry[], min = 0) {
  const before = previous?.length || 0;
  if (!next.length && (before > 0 || min > 0)) return { accepted: false as const, reason: 'empty' };
  if (next.length < min) return { accepted: false as const, reason: 'below_minimum' };
  if (before >= 10 && next.length < before / 2) return { accepted: false as const, reason: 'sharp_drop' };
  return { accepted: true as const, reason: 'ok' };
}

/** Fusionne le contenu dynamique avec le statique : le statique (vérifié à la main) garde la priorité. */
export function mergeGta6Entries<T extends { id: string; name?: string }>(staticItems: T[], dynamic: T[]) {
  const ids = new Set(staticItems.map((item) => item.id));
  const names = new Set(staticItems.map((item) => String(item.name || '').toLowerCase()));
  return [...staticItems, ...dynamic.filter((item) => !ids.has(item.id) && !names.has(String(item.name || '').toLowerCase()))];
}
