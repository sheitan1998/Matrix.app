// Entrées de la barre Dofus, dans l'ordre de la navigation DofusDB.
// « Objets » et « Outils » sont volontairement absents.
// Chaque entrée pointe vers un onglet ou une route qui existe déjà.
// `icon` : fichier PNG fourni dans public/images/icones/.
const ICON_DIR = '/images/icones/';

export const DOFUS_NAV_ITEMS = [
  { id: 'sets', label: 'Panoplies', description: 'Ensembles d\u2019équipements et leurs bonus', icon: `${ICON_DIR}07_casque_viking.png`, tab: 'catalogue', category: 'sets' },
  { id: 'monsters', label: 'Monstres', description: 'Bestiaire : monstres et leurs statistiques', icon: `${ICON_DIR}05_crane_mort.png`, tab: 'catalogue', category: 'monsters' },
  { id: 'classes', label: 'Classes', description: 'Classes jouables et leurs sorts', icon: `${ICON_DIR}09_heros.png`, tab: 'classes' },
  { id: 'quests', label: 'Quêtes', description: 'Guides de quêtes et succès', icon: `${ICON_DIR}03_livre.png`, to: '/dofus/quetes' },
  { id: 'dungeons', label: 'Donjons', description: 'Catalogue des donjons et de leurs boss', icon: `${ICON_DIR}04_crane_cornes.png`, tab: 'dungeons' },
  { id: 'almanax', label: 'Almanax', description: 'Offrande et bonus du jour', icon: `${ICON_DIR}01_etoile.png`, tab: 'almanax' },
  { id: 'map', label: 'Carte', description: 'Carte du monde, ressources et PNJ', icon: `${ICON_DIR}10_trophee.png`, tab: 'map' },
  { id: 'builder', label: 'Stuff', description: 'Créateur de stuff et de presets', icon: `${ICON_DIR}02_tunique.png`, tab: 'builder' },
  { id: 'simulation', label: 'Simulation', description: 'Simulation de combat', icon: `${ICON_DIR}08_epees_croisees.png`, tab: 'simulation' },
  { id: 'donjon-drop', label: 'Donjon Drop', description: 'Simulation de butin de donjon', icon: `${ICON_DIR}06_sac_butin.png`, to: '/dofus/donjon-drop' },
];

export function isNavItemActive(item, tab, category) {
  if (!item.tab || item.tab !== tab) return false;
  return item.category ? item.category === category : true;
}
