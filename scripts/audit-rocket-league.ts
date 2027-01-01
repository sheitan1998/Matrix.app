// Audit du taux de résolution des items Rocket League (avant/après le repli boutique + alias).
// Usage : node scripts/audit-rocket-league.ts  (réseau requis : itemshop.gg + snapshot communautaire)
import { COMMUNITY_CATALOG_URL, normalizeRocketLeagueCatalogPayload } from '../base44/shared/rocketLeagueCatalog.ts';
import { slugify } from '../base44/shared/entity.ts';
import { resolveRocketLeagueEntity, rocketLeagueSitemapItems } from '../base44/shared/rocketLeagueEntity.ts';
import { shopItemToItem } from '../base44/shared/rocketLeagueResolver.ts';

const catalogPayload = await (await fetch(COMMUNITY_CATALOG_URL)).json();
const catalog = normalizeRocketLeagueCatalogPayload(catalogPayload, { source: 'community-snapshot' });
const shop = (await (await fetch('https://itemshop.gg/api/v1/shop/rocket-league')).json()).data;
const shopItems = shop.sections.flatMap((section: any) => (section.items || []).map((raw: any) => shopItemToItem(raw, section.title)).filter(Boolean));

const baseId = (id: string) => String(id || '').replace(/:paint-.*$/i, '');
const clientId = (id: string) => baseId(id).replace(/[^a-zA-Z0-9_-]/g, '-');
// Ancienne logique : id exact / id de base dans le catalogue, puis nom du slug.
function legacyResolves(item: any) {
  const id = clientId(item.id);
  const nameSlug = slugify(item.name);
  return catalog.some(entry => entry.id === id || baseId(entry.id) === id) || catalog.some(entry => slugify(entry.name) === nameSlug);
}

const legacy = shopItems.filter(legacyResolves).length;
const methods: Record<string, number> = {};
let after = 0;
let withImage = 0;
let withDescription = 0;
for (const item of shopItems) {
  const hit = resolveRocketLeagueEntity(catalog, shopItems, clientId(item.id), slugify(item.name));
  if (!hit) continue;
  after += 1;
  methods[hit.method] = (methods[hit.method] || 0) + 1;
  if (hit.entity.images.length) withImage += 1;
  if (hit.entity.description.length >= 120) withDescription += 1;
}
let catalogOk = 0;
for (const item of catalog) if (resolveRocketLeagueEntity(catalog, shopItems, clientId(item.id), slugify(item.name))) catalogOk += 1;

console.log(JSON.stringify({
  shopItems: shopItems.length,
  shopResolvedBefore: legacy,
  shopResolvedAfter: after,
  shopRateBefore: `${((legacy / shopItems.length) * 100).toFixed(1)}%`,
  shopRateAfter: `${((after / shopItems.length) * 100).toFixed(1)}%`,
  shopFichesWithImage: withImage,
  shopFichesWithDescription120: withDescription,
  methods,
  catalogItems: catalog.length,
  catalogResolved: catalogOk,
  sitemapEligible: rocketLeagueSitemapItems(catalog, shopItems).length,
}, null, 2));
