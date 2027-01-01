// Médias et description des maps Fortnite : variantes d'images vérifiées, galerie, métriques Epic,
// description générée quand la source n'en fournit pas. Fonctions pures (testables) + I/O isolé.
export const QSTV_HOST = /^https:\/\/cdn-[\w-]+\.qstv\.on\.epicgames\.com\//;
const IMAGE_FIELDS = ['image_url', 'imageUrl', 'thumbnail_url', 'thumbnailUrl', 'bannerUrl', 'banner_url', 'coverUrl', 'cover_url', 'heroUrl', 'logoUrl'];
const LIST_FIELDS = ['images', 'gallery', 'screenshots', 'media', 'galleryUrls'];
const isHttps = (value: unknown): value is string => typeof value === 'string' && /^https:\/\/[^\s]+$/i.test(value);

/** Toutes les URL d'images annoncées par une source (champs simples, listes, objets { url }). */
export function extractMediaUrls(...sources: any[]) {
  const urls: string[] = [];
  const add = (value: any) => {
    const candidate = typeof value === 'string' ? value : value?.url || value?.src;
    if (isHttps(candidate)) urls.push(candidate);
  };
  for (const source of sources) {
    if (!source || typeof source !== 'object') continue;
    for (const field of IMAGE_FIELDS) add(source[field]);
    for (const field of LIST_FIELDS) if (Array.isArray(source[field])) source[field].forEach(add);
  }
  return [...new Set(urls)];
}

/** Variantes connues d'une vignette du CDN Epic (même visuel, autres cadrages/résolutions). */
export function thumbnailVariants(url: string | null | undefined) {
  if (!url || !QSTV_HOST.test(url)) return url ? [url] : [];
  const base = url.replace(/landscape_comp(?:_s)?(?:_b)?\.jpeg$/, '');
  if (base === url) return [url];
  return [...new Set([`${base}landscape_comp.jpeg`, url, `${base}landscape_comp_s.jpeg`, `${base}landscape_comp_s_b.jpeg`, `${base}portrait_comp.jpeg`])];
}

const SERIES = ['peakCCU', 'favorites', 'plays', 'uniquePlayers', 'recommendations', 'minutesPlayed', 'averageMinutesPerPlayer'] as const;

/** Réduit les séries journalières Epic : pic pour le CCU, somme pour les cumuls, dernière valeur pour les moyennes. */
export function summarizeMetrics(payload: any) {
  const out: Record<string, number> = {};
  for (const key of SERIES) {
    const values = (Array.isArray(payload?.[key]) ? payload[key] : []).map((point: any) => Number(point?.value)).filter((value: number) => Number.isFinite(value));
    if (!values.length) continue;
    out[key] = key === 'peakCCU' ? Math.max(...values) : key === 'averageMinutesPerPlayer' ? values[values.length - 1] : values.reduce((sum: number, value: number) => sum + value, 0);
  }
  return out;
}

const CATEGORY_LABELS: Record<string, string> = {
  tycoon: 'tycoon', horreur: 'horreur', deathrun: 'deathrun', parkour: 'parkour', battle_royale: 'battle royale',
  pve: 'PVE / aventure', rp: 'jeu de rôle', music: 'musique / rythme', puzzle: 'réflexion', autre: 'mini-jeux',
};

/** Description exploitable construite uniquement à partir de champs réels de la map. */
export function describeMap(map: { title?: string; creator_name?: string; created_in?: string | null; tags?: string[]; category?: string; map_code?: string; metrics?: Record<string, number> }) {
  const parts = [`${map.title || map.map_code} est une île Fortnite Créatif${map.creator_name && !/non fourni/i.test(map.creator_name) ? ` créée par ${map.creator_name}` : ''}${map.created_in ? ` avec ${map.created_in}` : ''}.`];
  if (map.category && map.category !== 'autre') parts.push(`Catégorie : ${CATEGORY_LABELS[map.category] || map.category}.`);
  if (map.tags?.length) parts.push(`Mots-clés : ${map.tags.slice(0, 8).join(', ')}.`);
  const metrics = map.metrics || {};
  const stats = [
    metrics.peakCCU != null ? `pic de ${metrics.peakCCU} joueurs simultanés` : '',
    metrics.plays != null ? `${metrics.plays} parties` : '',
    metrics.favorites != null ? `${metrics.favorites} favoris` : '',
    metrics.uniquePlayers != null ? `${metrics.uniquePlayers} joueurs uniques` : '',
  ].filter(Boolean);
  if (stats.length) parts.push(`Derniers jours : ${stats.join(', ')}.`);
  if (map.map_code) parts.push(`Code d’île : ${map.map_code}.`);
  return parts.join(' ');
}
