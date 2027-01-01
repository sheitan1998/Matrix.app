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
    const values = finiteValues(payload?.[key]);
    if (!values.length) continue;
    out[key] = key === 'peakCCU' ? Math.max(...values) : key === 'averageMinutesPerPlayer' ? values[values.length - 1] : values.reduce((sum: number, value: number) => sum + value, 0);
  }
  const d1 = latestRetention(payload, 'd1');
  const d7 = latestRetention(payload, 'd7');
  if (d1 != null) out.retentionD1 = d1;
  if (d7 != null) out.retentionD7 = d7;
  // Le dernier point journalier est la journée en cours (partielle) : exclu de la moyenne quand une journée complète existe.
  const minutes = finiteValues(payload?.minutesPlayed);
  const complete = minutes.length > 1 ? minutes.slice(0, -1) : minutes;
  if (complete.length) out.minutesPerDay = complete.reduce((sum, value) => sum + value, 0) / complete.length;
  return out;
}

const numberOrNull = (value: unknown) => (value == null || value === '' || !Number.isFinite(Number(value)) ? null : Number(value));
const finiteValues = (series: any) => (Array.isArray(series) ? series : []).map((point: any) => numberOrNull(point?.value)).filter((value): value is number => value != null);

/** Dernière valeur non nulle d'une série de rétention Epic (`d1` / `d7`), en pourcentage 0-100 ; null si absente. */
export function latestRetention(payload: any, key: 'd1' | 'd7') {
  const points = Array.isArray(payload?.retention) ? payload.retention : [];
  for (let i = points.length - 1; i >= 0; i--) {
    const value = numberOrNull(points[i]?.[key]);
    if (value != null) return value <= 1 ? Math.round(value * 1000) / 10 : Math.round(value * 10) / 10;
  }
  return null;
}

/** Série horaire Epic (24 h) : pic sur 24 h, dernier CCU connu et courbe. Rien n'est inventé si la série est vide. */
export function summarizeHourly(payload: any) {
  const points = (Array.isArray(payload?.peakCCU) ? payload.peakCCU : [])
    .map((point: any) => ({ t: String(point?.timestamp || ''), ccu: numberOrNull(point?.value) }))
    .filter((point: { t: string; ccu: number | null }) => point.t && point.ccu != null) as Array<{ t: string; ccu: number }>;
  if (!points.length) return { peak24h: null, latestCcu: null, latestAt: null, history: [] as Array<{ t: string; ccu: number }> };
  const last = points[points.length - 1];
  return { peak24h: Math.max(...points.map(point => point.ccu)), latestCcu: last.ccu, latestAt: last.t, history: points.slice(-48) };
}

const GENERATED_MARKERS = [/est une île Fortnite Créatif/i, /Code d’île : \d{4}-\d{4}-\d{4}\.?\s*$/];
/** Reconnaît le texte de secours produit par `describeMap` (jamais une vraie description officielle). */
export function isGeneratedDescription(text: unknown) {
  const value = String(text ?? '').trim();
  return Boolean(value) && GENERATED_MARKERS.every(marker => marker.test(value));
}

/** Description officielle (API) > description saisie/stockée non générée > texte de secours signalé comme généré. */
export function resolveDescription(sources: { api?: unknown; stored?: unknown }, fallback: () => string) {
  const api = String(sources.api ?? '').trim();
  if (api && !isGeneratedDescription(api)) return { description: api, source: 'api' as const };
  const stored = String(sources.stored ?? '').trim();
  if (stored && !isGeneratedDescription(stored)) return { description: stored, source: 'stored' as const };
  return { description: fallback(), source: 'generated' as const };
}

type Point = { t: string; ccu: number };
/** Bloc de stats affichable : chaque champ vaut `null` quand la source ne l'expose pas (aucune valeur inventée). */
export function buildMapStats({ live, metrics = {}, hourly, history }: {
  live?: number | null;
  metrics?: Record<string, number>;
  hourly?: ReturnType<typeof summarizeHourly>;
  history?: { snapshots?: Point[]; peakAllTime?: number | null; peakAllTimeAt?: string | null; since?: string | null };
}) {
  const since24h = Date.now() - 24 * 3600_000;
  const snapshots = (history?.snapshots || []).filter(point => Number.isFinite(point.ccu) && Date.parse(point.t) >= since24h);
  const candidates24h = [hourly?.peak24h, ...snapshots.map(point => point.ccu)].filter((value): value is number => value != null);
  const peak24h = candidates24h.length ? Math.max(...candidates24h) : null;
  const liveNow = live ?? hourly?.latestCcu ?? null;
  const allTimeCandidates = [history?.peakAllTime, peak24h, metrics.peakCCU, liveNow].filter((value): value is number => numberOrNull(value) != null);
  const curve = snapshots.length >= 2 ? snapshots : hourly?.history || [];
  return {
    liveNow,
    liveSource: live != null ? 'live' : hourly?.latestCcu != null ? 'hourly' : null,
    liveAt: hourly?.latestAt || null,
    peak24h,
    peakAllTime: allTimeCandidates.length ? Math.max(...allTimeCandidates) : null,
    peakAllTimeAt: history?.peakAllTimeAt || null,
    trackingSince: history?.since || null,
    curve: curve.slice(-96),
    uniquePlayers: metrics.uniquePlayers ?? null,
    favorites: metrics.favorites ?? null,
    recommendations: metrics.recommendations ?? null,
    averageMinutesPerPlayer: metrics.averageMinutesPerPlayer ?? null,
    totalMinutes: metrics.minutesPlayed ?? null,
    plays: metrics.plays ?? null,
    retentionD1: metrics.retentionD1 ?? null,
    retentionD7: metrics.retentionD7 ?? null,
    sessions: metrics.plays ?? null,
    averageSessionMinutes: metrics.plays && metrics.minutesPlayed != null ? Math.round((metrics.minutesPlayed / metrics.plays) * 10) / 10 : null,
    // Non exposée par l'API publique Epic Ecosystem : laissée à null (affichée « N/D »).
    platformShare: null as null | Record<string, number>,
  };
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
