// Résolution des items Rocket League : le catalogue communautaire n'a pas les mêmes identifiants que la
// boutique du jour (itemshop.gg, ex. « 52:3239:12 ») et ne couvre pas tous les types (trails, anthems,
// boosts, bundles…). Ce module rapproche id / slug / nom / alias et convertit les articles de la boutique
// en items normalisés pour que tout lien affiché mène à une fiche vivante.
import { slugify } from './entity.ts';

export type ShopLikeItem = {
  id: string;
  name: string;
  type: string;
  category: string;
  rarity: string;
  image: string | null;
  images: string[];
  price: number | null;
  priceEstimated: boolean;
  paint: string | null;
  accent: string | null;
  compatibleBodies: string[];
  variants: any[];
  source: string;
  [key: string]: unknown;
};

const NOISE_WORDS = new Set(['decal', 'body', 'wheels', 'wheel', 'goal', 'explosion', 'the', 'a', 'de', 'la', 'le', 'les']);
export const sanitizeRocketId = (value: unknown) => String(value ?? '').trim().replace(/:paint-.*$/i, '').replace(/[^a-zA-Z0-9_-]/g, '-');

/** Identifiant de comparaison : slug du nom sans mots génériques ni suffixe de peinture. */
export function aliasKey(name: unknown) {
  return slugify(name).split('-').filter(token => token && !NOISE_WORDS.has(token)).join('-');
}

export type ResolveMethod = 'id' | 'base-id' | 'name' | 'alias' | 'prefix';

export type RocketLeagueIndex<T> = { byId: Map<string, T>; bySlug: Map<string, T[]>; byAlias: Map<string, T[]>; items: readonly T[] };

export function buildRocketLeagueIndex<T extends { id: string; name: string }>(items: readonly T[]) {
  const byId = new Map<string, T>();
  const bySlug = new Map<string, T[]>();
  const byAlias = new Map<string, T[]>();
  const push = (map: Map<string, T[]>, key: string, item: T) => {
    if (!key) return;
    const list = map.get(key);
    if (list) list.push(item); else map.set(key, [item]);
  };
  for (const item of items) {
    byId.set(sanitizeRocketId(item.id), item);
    push(bySlug, slugify(item.name), item);
    push(byAlias, aliasKey(item.name), item);
  }
  return { byId, bySlug, byAlias, items } as RocketLeagueIndex<T>;
}

export function resolveRocketLeagueItem<T extends { id: string; name: string }>(
  index: RocketLeagueIndex<T>,
  id: string,
  nameSlug = '',
): { item: T; method: ResolveMethod } | null {
  const wanted = sanitizeRocketId(id);
  const direct = index.byId.get(wanted);
  // Un id numérique de catalogue n'est fiable que si le nom du slug ne le contredit pas.
  if (direct && (!nameSlug || slugify(direct.name) === nameSlug || aliasKey(direct.name) === aliasKey(nameSlug))) {
    return { item: direct, method: 'id' };
  }
  if (nameSlug) {
    const exact = index.bySlug.get(nameSlug)?.[0];
    if (exact) return { item: exact, method: 'name' };
    const alias = index.byAlias.get(aliasKey(nameSlug))?.[0];
    if (alias) return { item: alias, method: 'alias' };
    const key = aliasKey(nameSlug);
    if (key.length >= 4) {
      const prefixed = index.items.filter(item => {
        const candidate = aliasKey(item.name);
        return candidate.startsWith(`${key}-`) || key.startsWith(`${candidate}-`);
      });
      if (prefixed.length === 1) return { item: prefixed[0], method: 'prefix' };
    }
  }
  if (direct) return { item: direct, method: 'base-id' };
  return null;
}

const CATEGORY_RULES: Array<[RegExp, string]> = [
  [/body|car\b/i, 'body'], [/wheel/i, 'wheels'], [/decal/i, 'decal'], [/goal|explosion/i, 'goalExplosion'],
  [/boost/i, 'boost'], [/topper|hat/i, 'topper'], [/antenna/i, 'antenna'], [/banner/i, 'banner'],
  [/trail/i, 'trail'], [/anthem/i, 'anthem'], [/crate|case/i, 'crate'], [/\d+ items?|bundle/i, 'bundle'],
];

export function shopCategory(type: unknown) {
  const value = String(type ?? '');
  return CATEGORY_RULES.find(([pattern]) => pattern.test(value))?.[1] || 'other';
}

/** Article itemshop.gg → item normalisé (même forme que le catalogue). */
export function shopItemToItem(raw: any, section = ''): ShopLikeItem | null {
  const name = String(raw?.name ?? '').trim();
  const id = sanitizeRocketId(raw?.id || raw?.itemKey || slugify(name));
  if (!name || !id) return null;
  const render = raw?.images?.render || raw?.images?.card || raw?.image || '';
  const card = raw?.images?.card || raw?.images?.render || raw?.image || '';
  const images = [...new Set([render, card, ...((raw?.contents || []).map((entry: any) => entry?.image || entry?.images?.card)) ]
    .filter((url: unknown): url is string => typeof url === 'string' && /^https:\/\//i.test(url)))];
  const type = String(raw?.type ?? '');
  return {
    id,
    name,
    type,
    category: shopCategory(type),
    rarity: raw?.rarity?.name || raw?.rarity || 'Common',
    image: images[0] || null,
    images,
    price: raw?.price?.amount ?? raw?.price ?? null,
    priceEstimated: false,
    paint: raw?.paint?.name || null,
    accent: raw?.paint?.color || null,
    compatibleBodies: [],
    variants: [],
    source: 'itemshop.gg',
    section,
    contents: Array.isArray(raw?.contents) ? raw.contents.map((entry: any) => String(entry?.name ?? entry ?? '')).filter(Boolean).slice(0, 12) : [],
  };
}

const KIND_LABELS: Record<string, string> = {
  body: 'une carrosserie', wheels: 'un jeu de roues', decal: 'un sticker', goalExplosion: 'une explosion de but',
  boost: 'un effet de boost', topper: 'un chapeau', antenna: 'une antenne', banner: 'une bannière', trail: 'une traînée',
  anthem: 'un hymne de victoire', crate: 'une caisse', bundle: 'un pack', other: 'un objet cosmétique',
};

/** Description structurée (FR) construite uniquement à partir des métadonnées connues. */
export function rocketLeagueDescription(item: any) {
  const parts: string[] = [];
  const kind = KIND_LABELS[item?.category] || KIND_LABELS.other;
  const type = item?.type && !/^\d+ items?$/i.test(item.type) ? ` (${item.type})` : '';
  parts.push(`${item?.name} est ${kind} de Rocket League${type}${item?.rarity ? `, de rareté ${item.rarity}` : ''}.`);
  const variants = Array.isArray(item?.variants) ? item.variants.filter((variant: any) => variant?.color_name) : [];
  if (item?.paint && item.paint !== 'Original') parts.push(`Cette version est peinte en ${item.paint}.`);
  if (item?.paintable === true || variants.length > 1) {
    parts.push(variants.length > 1
      ? `${variants.length} peintures sont référencées : ${variants.slice(0, 6).map((variant: any) => variant.color_name).join(', ')}.`
      : 'Cet objet peut être peint avec les 15 peintures du jeu.');
  }
  if (Array.isArray(item?.contents) && item.contents.length) parts.push(`Contenu : ${item.contents.slice(0, 8).join(', ')}.`);
  if (item?.tradable === true) parts.push('Il est échangeable entre joueurs (hors restrictions de plateforme).');
  else if (item?.tradable === false) parts.push('Il n’est pas échangeable.');
  if (item?.section) parts.push(`Vu dans la section « ${item.section} » de la boutique du jour.`);
  if (item?.price != null && !item?.priceEstimated) parts.push(`Prix constaté en boutique : ${item.price} crédits.`);
  return parts.join(' ');
}
