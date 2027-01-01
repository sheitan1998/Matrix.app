import { getGta6TabItems } from '@/components/tuto-gaming/gta6/gta6Registry';
import { GTA6_WIKI_SECTIONS } from '@/components/tuto-gaming/gta6/gta6Missions';

// Rubriques du hub GTA VI : chaque entrée donne une page de catégorie `/gta-6/:category`
// et des fiches `/gta-6/:category/:itemId`.
export const GTA6_HUB_CATEGORIES = Object.freeze([
  { key: 'personnages', tab: 'personnages', sync: 'personnages', label: 'Personnages', singular: 'Personnage', color: '#BF5AF2', intro: "Jason, Lucia et les figures de l'État de Leonida présentés par Rockstar Games, complétés par le GTA Wiki.", related: ['lieux', 'missions', 'vehicules'] },
  { key: 'vehicules', tab: 'vehicules', sync: 'vehicules', label: 'Véhicules', singular: 'Véhicule', color: '#FBBF24', intro: 'Voitures, bateaux et motos identifiés dans les bandes-annonces, les supports officiels et le GTA Wiki.', related: ['armes', 'lieux', 'personnages'] },
  { key: 'armes', tab: 'armes', sync: 'armes', label: 'Armes', singular: 'Arme', color: '#EF4444', intro: "Armes et équipements confirmés par les visuels officiels, enrichis par les fiches du GTA Wiki.", related: ['personnages', 'missions', 'vehicules'] },
  { key: 'carte', tab: 'lieux', sync: null, label: 'Carte', singular: 'Région', color: '#22D3EE', intro: "La carte de Leonida : régions, villes et zones regroupées pour préparer l'exploration.", related: ['lieux', 'missions', 'quetes'], groupBy: 'category' },
  { key: 'lieux', tab: 'lieux', sync: 'lieux', label: 'Lieux', singular: 'Lieu', color: '#34D399', intro: "Points d'intérêt, quartiers et lieux emblématiques de Leonida.", related: ['carte', 'personnages', 'missions'] },
  { key: 'quetes', tab: 'quetes', sync: null, label: 'Quêtes', singular: 'Quête', color: '#A78BFA', intro: "Quêtes principales et secondaires. Rockstar n'a publié aucune liste officielle : les fiches sont marquées non confirmées.", related: ['missions', 'personnages', 'lieux'] },
  { key: 'missions', tab: 'missions', sync: 'missions', label: 'Missions', singular: 'Mission', color: '#F472B6', intro: "Missions et activités : méthodes générales de préparation et fiches issues du GTA Wiki.", related: ['quetes', 'armes', 'vehicules'] },
  { key: 'succes', tab: 'succes', sync: 'succes', label: 'Succès', singular: 'Succès', color: '#FACC15', intro: "Succès et trophées. La liste officielle n'est pas publiée : ce qui est prévisionnel est clairement signalé.", related: ['missions', 'quetes', 'wiki'] },
  { key: 'wiki', tab: null, sync: 'wiki', label: 'Wiki', singular: 'Article', color: '#38BDF8', intro: "Encyclopédie GTA VI : toutes les fiches du hub et les articles de référence synchronisés automatiquement.", related: ['carte', 'personnages', 'succes'] },
]);

export const GTA6_HUB_BY_KEY = Object.freeze(Object.fromEntries(GTA6_HUB_CATEGORIES.map((category) => [category.key, category])));

export const gta6CategoryPath = (key) => `/gta-6/${key}`;
export const gta6ItemPath = (key, id) => `/gta-6/${key}/${encodeURIComponent(id)}`;

/** Ajoute aux entrées dynamiques les champs attendus par les cartes et fiches statiques. */
export function adaptDynamicEntries(entries = [], category) {
  return entries.map((entry) => ({
    ...entry,
    tag: category.singular,
    category: 'GTA Wiki',
    status: 'Source : GTA Wiki (communauté)',
    color: category.color,
    specs: { Source: 'GTA Wiki', Type: category.singular },
    media: [],
    dynamic: true,
  }));
}

const staticItemsFor = (category) => {
  if (category.key === 'wiki') {
    return GTA6_HUB_CATEGORIES.filter((entry) => entry.tab && entry.key !== 'carte')
      .flatMap((entry) => getGta6TabItems(entry.tab).map((item) => ({ ...item, hubKey: entry.key })));
  }
  return getGta6TabItems(category.tab).map((item) => ({ ...item, hubKey: category.key }));
};

/** Fiches d'une rubrique : statique vérifié d'abord, puis contenu synchronisé sans doublon. */
export function getGta6HubItems(key, dynamicEntries = []) {
  const category = GTA6_HUB_BY_KEY[key];
  if (!category) return [];
  const staticItems = staticItemsFor(category);
  const ids = new Set(staticItems.map((item) => item.id));
  const names = new Set(staticItems.map((item) => item.name.toLowerCase()));
  const extra = adaptDynamicEntries(dynamicEntries, category)
    .filter((entry) => !ids.has(entry.id) && !names.has(entry.name.toLowerCase()))
    .map((entry) => ({ ...entry, hubKey: key }));
  return [...staticItems, ...extra];
}

export const getGta6HubItem = (key, id, dynamicEntries = []) => getGta6HubItems(key, dynamicEntries).find((item) => item.id === id) || null;

/** Une fiche est indexable si elle a un visuel et une description exploitable. */
export const isGta6ItemComplete = (item) => !!item && !!(item.image || item.gallery?.length) && String(item.desc || '').trim().length >= 40;

/** Liens croisés : fiches voisines de la même rubrique puis rubriques liées. */
export function getGta6Related(categoryKey, item, limit = 4) {
  const category = GTA6_HUB_BY_KEY[categoryKey];
  const siblings = getGta6HubItems(categoryKey).filter((entry) => entry.id !== item.id && entry.category === item.category).slice(0, limit);
  const related = (category?.related || []).map((key) => ({ category: GTA6_HUB_BY_KEY[key], items: getGta6HubItems(key).filter(isGta6ItemComplete).slice(0, 3) })).filter((group) => group.items.length);
  return { siblings, related };
}

export const GTA6_WIKI_GUIDES = GTA6_WIKI_SECTIONS;
