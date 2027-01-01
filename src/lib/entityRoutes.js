// Copie client de base44/shared/entity.ts (slugs et chemins). Garder les deux alignés.
export const slugify = (value) => String(value ?? '')
  .normalize('NFD')
  .replace(/\p{Diacritic}/gu, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')
  .slice(0, 60);

const MAP_CODE_RE = /^\d{4}-\d{4}-\d{4}$/;

export function farmingModPath(mod) {
  const id = String(mod?.id ?? '').trim();
  if (!/^\d{1,10}$/.test(id)) return '/farming';
  const name = slugify(mod?.title);
  return `/farming-simulator/mods/${name ? `${id}-${name}` : id}`;
}

export function rocketLeagueItemPath(item) {
  const id = String(item?.id ?? '').trim().replace(/:paint-.*$/, '').replace(/[^a-zA-Z0-9_-]/g, '-');
  if (!id) return '/rocket-league';
  const name = slugify(item?.name);
  return `/tuto-gaming/rocket-league/items/${name ? `${name}--${id}` : id}`;
}

export function fortniteMapEntityPath(code) {
  const value = String(code ?? '').trim().toUpperCase();
  return MAP_CODE_RE.test(value) ? `/tuto-gaming/fortnite/maps/${value}` : '/tuto-gaming/fortnite/maps';
}

export const FORTNITE_MAPS_PATH = '/tuto-gaming/fortnite/maps';
export const FORTNITE_COSMETICS_PATH = '/tuto-gaming/fortnite/cosmetiques';
