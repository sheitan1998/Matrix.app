// Schéma unifié des fiches « entité » (mods FS25, cosmétiques et maps Fortnite, items Rocket League).
// Les builders de chemins doivent rester alignés avec src/lib/entityRoutes.js.
export const SITE_URL = 'https://matrix-hub.app';
import { estimateIslandRevenue } from './revenue.ts';
export const ENTITY_KINDS = ['fs-mod', 'fortnite-cosmetic', 'fortnite-map', 'rl-item'] as const;
export type EntityKind = typeof ENTITY_KINDS[number];

export type EntityImage = { url: string; alt: string };
export type EntityFact = { label: string; value: string };
export type EntityLink = { id: string; title: string; subtitle?: string; image?: string | null; path: string };
export type Entity = {
  kind: EntityKind;
  id: string;
  slug: string;
  path: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  images: EntityImage[];
  facts: EntityFact[];
  tags: string[];
  related: EntityLink[];
  external: { url: string; label: string; notice: string } | null;
  extra: Record<string, unknown>;
  updatedAt: string | null;
  quality: number;
  indexable: boolean;
};

export const ENTITY_MIN_QUALITY = 50;
const MAP_CODE_RE = /^\d{4}-\d{4}-\d{4}$/;
const clean = (value: unknown, max = 4000) => String(value ?? '').replace(/\u0000/g, '').trim().slice(0, max);

export function slugify(value: unknown) {
  return clean(value, 120)
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

export function normalizeMapCode(value: unknown) {
  const code = clean(value, 20).toUpperCase();
  return MAP_CODE_RE.test(code) ? code : '';
}

export function entitySlug(kind: EntityKind, id: unknown, title: unknown) {
  const rawId = clean(id, 200);
  if (kind === 'fortnite-map') return normalizeMapCode(rawId);
  if (kind === 'fortnite-cosmetic') return rawId;
  const name = slugify(title);
  if (kind === 'fs-mod') return name ? `${rawId}-${name}` : rawId;
  return name ? `${name}--${rawId}` : rawId;
}

/** Retrouve l'identifiant source depuis un slug public ; chaîne vide si invalide. */
export function entityIdFromSlug(kind: EntityKind, slug: unknown) {
  const value = clean(slug, 240);
  if (kind === 'fs-mod') return value.match(/^(\d{1,10})(?:-|$)/)?.[1] || '';
  if (kind === 'fortnite-map') return normalizeMapCode(value);
  if (kind === 'fortnite-cosmetic') return /^[\w.:-]{1,200}$/.test(value) ? value : '';
  const id = value.includes('--') ? value.slice(value.indexOf('--') + 2) : value;
  return /^[a-zA-Z0-9_-]{1,120}$/.test(id) ? id : '';
}

export function entityPath(kind: EntityKind, slug: string) {
  const encoded = encodeURIComponent(slug);
  if (kind === 'fs-mod') return `/farming-simulator/mods/${encoded}`;
  if (kind === 'fortnite-cosmetic') return `/tuto-gaming/fortnite/cosmetiques/${encoded}`;
  if (kind === 'fortnite-map') return `/tuto-gaming/fortnite/maps/${encoded}`;
  return `/tuto-gaming/rocket-league/items/${encoded}`;
}

/** Score 0-100 : une fiche trop pauvre reste accessible mais n'est ni indexée ni listée au sitemap. */
export function entityQuality(entity: Pick<Entity, 'title' | 'description' | 'images' | 'facts' | 'tags' | 'related'>) {
  if (!entity.title) return 0;
  const descriptionLength = entity.description.length;
  let score = 20;
  score += descriptionLength >= 120 ? 30 : descriptionLength >= 40 ? 15 : 0;
  score += entity.images.length > 0 ? 20 : 0;
  score += entity.facts.length >= 3 ? 20 : entity.facts.length > 0 ? 10 : 0;
  score += entity.tags.length > 0 || entity.related.length > 0 ? 10 : 0;
  return score;
}

export function buildEntity(kind: EntityKind, input: {
  id: unknown;
  title: unknown;
  subtitle?: unknown;
  category?: unknown;
  description?: unknown;
  /** Vraie description source : jamais complétée par le résumé de faits auto-généré. */
  preserveDescription?: boolean;
  images?: Array<string | null | undefined>;
  facts?: Array<[string, unknown]>;
  tags?: unknown[];
  related?: EntityLink[];
  external?: { url: string; label: string; notice: string } | null;
  extra?: Record<string, unknown>;
  updatedAt?: unknown;
}): Entity {
  const title = clean(input.title, 160);
  const slug = entitySlug(kind, input.id, title);
  const seen = new Set<string>();
  const images = (input.images || [])
    .filter((url): url is string => typeof url === 'string' && /^https:\/\//i.test(url) && !seen.has(url) && !!seen.add(url))
    .slice(0, 16)
    .map((url, index) => ({ url, alt: index === 0 ? title : `${title} — visuel ${index + 1}` }));
  const facts = (input.facts || [])
    .map(([label, value]) => ({ label, value: clean(value, 200) }))
    .filter(fact => fact.value);
  const tags = [...new Set((input.tags || []).map(tag => clean(tag, 40)).filter(Boolean))].slice(0, 20);
  let description = clean(input.description, 8000);
  if (!input.preserveDescription && description.length < 40 && facts.length >= 2) {
    const summary = facts.slice(0, 6).map(fact => `${fact.label} : ${fact.value}`).join(' · ');
    description = `${title}${input.category ? ` (${clean(input.category, 80)})` : ''} — ${summary}.${description ? ` ${description}` : ''}`.slice(0, 8000);
  }
  const entity: Entity = {
    kind,
    id: clean(input.id, 200),
    slug,
    path: entityPath(kind, slug),
    title,
    subtitle: clean(input.subtitle, 200),
    category: clean(input.category, 120),
    description,
    images,
    facts,
    tags,
    related: (input.related || []).filter(link => link.id && link.title && link.path).slice(0, 12),
    external: input.external || null,
    extra: input.extra || {},
    updatedAt: input.updatedAt ? clean(input.updatedAt, 40) : null,
    quality: 0,
    indexable: false,
  };
  entity.quality = entityQuality(entity);
  entity.indexable = Boolean(slug) && entity.quality >= ENTITY_MIN_QUALITY && (images.length > 0 || entity.description.length >= 120);
  return entity;
}

export const officialModHubUrl = (modId: unknown) => {
  const id = clean(modId, 12);
  return /^\d{1,10}$/.test(id) ? `https://www.farming-simulator.com/mod.php?mod_id=${id}&title=fs2025` : '';
};

export function farmingModToEntity(mod: any, related: any[] = []): Entity {
  const url = officialModHubUrl(mod?.id);
  return buildEntity('fs-mod', {
    id: mod?.id,
    title: mod?.title,
    subtitle: mod?.author ? `Par ${clean(mod.author, 80)}` : '',
    category: mod?.category,
    description: mod?.description,
    images: [mod?.hdImg, ...(mod?.images || []), mod?.img],
    facts: [
      ['Créateur', mod?.author], ['Catégorie', mod?.category], ['Version', mod?.version], ['Taille', mod?.size],
      ['Marque', mod?.brand && !/^none$/i.test(mod.brand) ? mod.brand : ''], ['Puissance', mod?.power],
      ['Prix en jeu', mod?.price], ['Vitesse', mod?.speed],
      ['Compatibilité', 'Farming Simulator 25'],
    ],
    tags: [mod?.brand && !/^none$/i.test(mod.brand) ? mod.brand : '', mod?.category],
    related: related.filter(item => String(item?.id) !== String(mod?.id)).slice(0, 6).map(item => ({
      id: String(item.id), title: clean(item.title, 160), subtitle: clean(item.author, 80), image: item.img || null,
      path: entityPath('fs-mod', entitySlug('fs-mod', item.id, item.title)),
    })),
    external: url ? {
      url,
      label: 'Download',
      notice: 'Vous quittez Matrix Hub : le téléchargement se fait sur la page officielle GIANTS ModHub.',
    } : null,
    extra: { rating: Number(mod?.rating) || 0, votes: Number(mod?.votes) || 0 },
  });
}

export function fortniteCosmeticToEntity(item: any, setItems: any[] = []): Entity {
  const images = item?.images || {};
  const season = item?.season && item?.chapter ? `Chapitre ${item.chapter} · Saison ${item.season}` : item?.season ? `Saison ${item.season}` : '';
  return buildEntity('fortnite-cosmetic', {
    id: item?.id,
    title: item?.name,
    subtitle: [item?.type_display || item?.type, item?.rarity_display].filter(Boolean).join(' · '),
    category: item?.type_display || item?.type,
    description: item?.description,
    images: [images.featured, images.large, item?.image, images.icon, images.smallIcon],
    facts: [
      ['Type', item?.type_display || item?.type], ['Rareté', item?.rarity_display], ['Ensemble', item?.set_display || item?.set_name],
      ['Série', item?.series], ['Introduit', season], ['Ajouté le', item?.added ? String(item.added).slice(0, 10) : ''],
      ['Artiste', item?.artist],
    ],
    tags: [item?.type_display || item?.type, item?.rarity_display, item?.set_display || item?.set_name, item?.series],
    related: setItems.filter(other => other?.id && other.id !== item?.id).slice(0, 12).map(other => ({
      id: other.id, title: other.name, subtitle: other.rarity_display || '', image: other.image || other.images?.icon || null,
      path: entityPath('fortnite-cosmetic', entitySlug('fortnite-cosmetic', other.id, other.name)),
    })),
    extra: { rarity: item?.rarity || 'common', seriesColors: item?.series_colors || [], audio: item?.audio || null, variants: item?.variants || [] },
    updatedAt: item?.added,
  });
}

export function fortniteMapToEntity(map: any): Entity {
  const code = normalizeMapCode(map?.map_code || map?.code);
  const metrics = map?.metrics || {};
  const creator = map?.creator_name && !/non fourni/i.test(map.creator_name) ? map.creator_name : map?.api_creator || map?.creator_name;
  return buildEntity('fortnite-map', {
    id: code,
    title: map?.title || map?.api_title,
    subtitle: creator ? `Par ${clean(creator, 80)}` : '',
    category: map?.category,
    description: map?.description || map?.api_description,
    preserveDescription: map?.description_source === 'api' || map?.description_source === 'stored',
    images: [
      ...(map?.gallery || []), map?.image_url, map?.api_thumbnail, map?.thumbnail_url, map?.api_thumbnail_url,
      map?.banner_url, map?.bannerUrl, map?.cover_url, ...(map?.media_urls || []),
      ...(Array.isArray(map?.images) ? map.images : []), ...(Array.isArray(map?.screenshots) ? map.screenshots : []),
      ...(Array.isArray(map?.media) ? map.media.map((entry: any) => entry?.url || entry) : []),
    ],
    facts: [
      ['Code d’île', code], ['Créateur', creator], ['Catégorie', map?.category],
      ['Mode de création', map?.created_in],
      ['Joueurs en ce moment', map?.live_players != null ? map.live_players : ''],
      ['Pic de joueurs (24 h)', map?.stats?.peak24h ?? metrics.peakCCU], ['Parties (24 h)', metrics.plays],
      ['Vues', map?.views], ['Votes', map?.votes ?? map?.likes ?? metrics.favorites],
      ['Monétisée', map?.earns_payout === true ? 'Oui' : map?.earns_payout === false ? 'Non' : ''],
    ],
    tags: [...(Array.isArray(map?.tags) ? map.tags : []), map?.category, map?.created_in],
    extra: {
      code, metrics,
      descriptionSource: map?.description_source || (map?.description ? 'api' : null),
      stats: map?.stats || null,
    dataAsOf: map?.cached_at || map?.last_synced_at || null,
      revenue: estimateIslandRevenue({
        minutesPerDay: metrics.minutesPerDay,
        peakCCU: map?.stats?.peak24h ?? metrics.peakCCU,
        retentionD7: metrics.retentionD7,
        earnsPayout: map?.earns_payout,
      }),
    },
    updatedAt: map?.updated_date || map?.created_date || map?.last_synced_at,
  });
}
export function rocketLeagueItemToEntity(item: any, similar: any[] = []): Entity {
  const variants = Array.isArray(item?.variants) ? item.variants : [];
  const paints = variants.map((variant: any) => variant?.color_name).filter(Boolean);
  return buildEntity('rl-item', {
    id: item?.id,
    title: item?.name,
    subtitle: [item?.type, item?.rarity].filter(Boolean).join(' · '),
    category: item?.type,
    description: item?.description || '',
    images: [...(item?.images || []), item?.image, ...variants.map((variant: any) => variant?.image_url)],
    facts: [
      ['Type', item?.type], ['Rareté', item?.rarity], ['Peinture', item?.paint],
      ['Peintures disponibles', paints.length ? paints.slice(0, 12).join(', ') : ''],
      ['Prix catalogue', item?.price != null ? `${item.price} crédits${item.priceEstimated ? ' (estimé)' : ''}` : ''],
      ['Carrosseries compatibles', Array.isArray(item?.compatibleBodies) ? item.compatibleBodies.slice(0, 8).join(', ') : ''],
      ['Source', item?.source === 'epic' ? 'Catalogue Epic' : item?.source === 'itemshop.gg' ? 'Boutique du jour' : 'Snapshot communautaire'],
      ['Échangeable', item?.tradable === true ? 'Oui' : item?.tradable === false ? 'Non' : ''],
      ['Peintable', item?.paintable === true ? 'Oui (15 peintures)' : item?.paintable === false ? 'Non' : ''],
      ['Contenu', Array.isArray(item?.contents) ? item.contents.slice(0, 8).join(', ') : ''],
      ['Section boutique', item?.section],
    ],
    tags: [item?.type, item?.rarity, item?.category, ...paints.slice(0, 4)],
    related: similar.filter(other => other?.id !== item?.id).slice(0, 8).map(other => ({
      id: other.id, title: other.name, subtitle: [other.type, other.rarity].filter(Boolean).join(' · '), image: other.image || null,
      path: entityPath('rl-item', entitySlug('rl-item', other.id, other.name)),
    })),
    extra: { variants, accent: item?.accent || null, category: item?.category || null },
  });
}
