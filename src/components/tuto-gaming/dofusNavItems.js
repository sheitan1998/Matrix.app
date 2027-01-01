// Entrées de la barre Dofus, de gauche à droite (ordre imposé).
// « Objets » et « Outils » sont volontairement absents.
// `to` : route réelle de chaque section ; `tab` / `category` : état équivalent
// quand la page /dofus à onglets est déjà affichée (navigation sans rechargement).
// `icon` : fichier PNG fourni dans public/images/icones/.
const ICON_DIR = '/images/icones/';

export const DOFUS_NAV_ITEMS = [
  { id: 'dungeons', label: 'Donjons', description: 'Catalogue des donjons et de leurs boss', icon: `${ICON_DIR}07_casque_viking.png`, to: '/dofus?tab=dungeons', tab: 'dungeons' },
  { id: 'sets', label: 'Panoplies', description: 'Ensembles d\u2019équipements et leurs bonus', icon: `${ICON_DIR}05_crane_mort.png`, to: '/dofus?tab=catalogue&category=sets', tab: 'catalogue', category: 'sets' },
  { id: 'classes', label: 'Classes et sorts', description: 'Classes jouables et leurs sorts', icon: `${ICON_DIR}09_heros.png`, to: '/dofus?tab=classes', tab: 'classes' },
  { id: 'quests', label: 'Quêtes', description: 'Guides de quêtes', icon: `${ICON_DIR}03_livre.png`, to: '/dofus/quetes' },
  { id: 'monsters', label: 'Monstres', description: 'Bestiaire : monstres et leurs statistiques', icon: `${ICON_DIR}04_crane_cornes.png`, to: '/dofus?tab=catalogue&category=monsters', tab: 'catalogue', category: 'monsters' },
  { id: 'map', label: 'Carte', description: 'Carte du monde, ressources et PNJ', icon: `${ICON_DIR}01_etoile.png`, to: '/dofus?tab=map', tab: 'map' },
  { id: 'achievements', label: 'Succès', description: 'Liste des succès et de leurs points', icon: `${ICON_DIR}10_trophee.png`, to: '/dofus/succes' },
  { id: 'equipment', label: 'Équipements', description: 'Catalogue des équipements', icon: `${ICON_DIR}02_tunique.png`, to: '/dofus?tab=catalogue&category=equipment', tab: 'catalogue', category: 'equipment' },
  { id: 'challenges', label: 'Challenges', description: 'Challenges de combat', icon: `${ICON_DIR}08_epees_croisees.png`, to: '/dofus/challenges' },
  { id: 'havenbag', label: 'Havresac', description: 'Thèmes de havresac', icon: `${ICON_DIR}06_sac_butin.png`, to: '/dofus/havresac' },
];

// Autres outils de la page, retirés de la barre mais toujours accessibles.
export const DOFUS_EXTRA_LINKS = [
  { label: 'Stuff', to: '/dofus?tab=builder' },
  { label: 'Simulation', to: '/dofus?tab=simulation' },
  { label: 'Almanax', to: '/dofus?tab=almanax' },
  { label: 'Donjon Drop', to: '/dofus/donjon-drop' },
];

// Paramètres d'URL → état de la page à onglets.
export function parseDofusSearch(search) {
  const params = new URLSearchParams(search);
  const tab = params.get('tab');
  const known = ['catalogue', 'builder', 'classes', 'almanax', 'map', 'dungeons', 'simulation'];
  return { tab: known.includes(tab) ? tab : null, category: params.get('category') };
}

// Page courante déduite de l'URL pour les pages hors /dofus à onglets.
export function activeIdFromPath(pathname) {
  if (pathname.startsWith('/dofus/quete') || pathname.startsWith('/dofus/succes/')) return 'quests';
  if (pathname === '/dofus/succes') return 'achievements';
  if (pathname.startsWith('/dofus/challenges')) return 'challenges';
  if (pathname.startsWith('/dofus/havresac')) return 'havenbag';
  if (pathname.startsWith('/dofus/monstres')) return 'monsters';
  if (pathname.startsWith('/dofus/panoplies')) return 'sets';
  return null;
}

export function isNavItemActive(item, tab, category, activeId) {
  if (activeId) return item.id === activeId;
  if (!item.tab || item.tab !== tab) return false;
  return item.category ? item.category === category : true;
}
