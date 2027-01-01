import { entityPath, entitySlug, rocketLeagueItemToEntity } from './entity.ts';
import type { Entity } from './entity.ts';
import {
  aliasKey, buildRocketLeagueIndex, resolveRocketLeagueItem, rocketLeagueDescription, sanitizeRocketId,
} from './rocketLeagueResolver.ts';
import type { ResolveMethod, ShopLikeItem } from './rocketLeagueResolver.ts';

type Item = { id: string; name: string; category?: string; type?: string; rarity?: string; image?: string | null; images?: string[]; [key: string]: any };

export const baseItemId = (id: unknown) => sanitizeRocketId(id);

/** Fusionne un item de catalogue et/ou de boutique : images, peintures, prix et description complétés. */
function merge(primary: Item, secondary?: Item | null): Item {
  const realPrimary = primary.price != null && !primary.priceEstimated;
  const images = [...new Set([...(primary.images || []), primary.image, ...(secondary?.images || []), secondary?.image]
    .filter((url): url is string => typeof url === 'string' && url.length > 0))];
  const merged: Item = {
    ...(secondary || {}), ...primary,
    images,
    image: images[0] || null,
    paint: primary.paint || secondary?.paint || null,
    price: realPrimary ? primary.price : secondary?.price != null ? secondary.price : primary.price,
    priceEstimated: realPrimary || secondary?.price != null ? false : Boolean(primary.priceEstimated),
    contents: primary.contents || secondary?.contents,
    section: primary.section || secondary?.section,
  };
  if (!merged.description) merged.description = rocketLeagueDescription(merged);
  return merged;
}

function similarItems(item: Item, pool: readonly Item[]) {
  const key = baseItemId(item.id);
  return pool
    .filter(other => baseItemId(other.id) !== key && other.category === item.category)
    .sort((a, b) => Number(b.type === item.type && b.rarity === item.rarity) - Number(a.type === item.type && a.rarity === item.rarity)
      || Number(Boolean(b.image || b.images?.length)) - Number(Boolean(a.image || a.images?.length)))
    .slice(0, 8);
}

export type RocketLeagueResolution = { entity: Entity; method: ResolveMethod | 'shop' };

/**
 * Résolution d'une fiche : catalogue (id, nom, alias) puis boutique du jour en secours.
 * Renvoie null si l'item n'existe dans aucune source (→ 404 réelle).
 */
export function resolveRocketLeagueEntity(catalog: readonly Item[], shop: readonly ShopLikeItem[], id: string, nameSlug = ''): RocketLeagueResolution | null {
  const catalogIndex = buildRocketLeagueIndex(catalog);
  const shopIndex = buildRocketLeagueIndex(shop as Item[]);
  const shopHit = shopIndex.byId.get(baseItemId(id));
  const catalogHit = resolveRocketLeagueItem(catalogIndex, id, nameSlug);
  const shopByName = (item: Item) => shopIndex.byAlias.get(aliasKey(item.name))?.[0] ?? null;

  let item: Item | null = null;
  let method: RocketLeagueResolution['method'] = 'shop';
  if (shopHit) {
    const linked = catalogIndex.byAlias.get(aliasKey(shopHit.name))?.find(entry => entry.category === shopHit.category) || null;
    item = merge(shopHit, linked);
  } else if (catalogHit) {
    item = merge(catalogHit.item, shopByName(catalogHit.item));
    method = catalogHit.method;
  } else {
    const byName = resolveRocketLeagueItem(shopIndex, id, nameSlug);
    if (byName) item = merge(byName.item);
  }
  if (!item) return null;
  return { entity: rocketLeagueItemToEntity(item, similarItems(item, [...catalog, ...shop])), method };
}

/** Chemin public d'un item tel que le construit le client (src/lib/entityRoutes.js). */
export const rocketLeagueEntityPath = (item: Item) => entityPath('rl-item', entitySlug('rl-item', baseItemId(item.id), item.name));

/** Items listables au sitemap : uniquement ceux dont la fiche dépasse le garde-fou qualité (indexable). */
export function rocketLeagueSitemapItems(catalog: readonly Item[], shop: readonly ShopLikeItem[]) {
  const shopIndex = buildRocketLeagueIndex(shop as Item[]);
  const seen = new Set<string>();
  return catalog.filter(item => {
    const id = baseItemId(item.id);
    if (!id || !item.name || seen.has(id)) return false;
    seen.add(id);
    const merged = merge(item, shopIndex.byAlias.get(aliasKey(item.name))?.[0]);
    return rocketLeagueItemToEntity(merged, []).indexable;
  });
}
