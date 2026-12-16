// Entrées de la barre Dofus, dans l'ordre de la navigation DofusDB.
// « Objets » et « Outils » sont volontairement absents.
// Chaque entrée pointe vers un onglet ou une route qui existe déjà sur le site.
export const DOFUS_NAV_ITEMS = [
  { id: 'sets', label: 'Panoplies', icon: 'Layers', tab: 'catalogue', category: 'sets' },
  { id: 'monsters', label: 'Monstres', icon: 'Skull', tab: 'catalogue', category: 'monsters' },
  { id: 'classes', label: 'Classes', icon: 'Swords', tab: 'classes' },
  { id: 'quests', label: 'Quêtes', icon: 'ScrollText', to: '/dofus/quetes' },
  { id: 'dungeons', label: 'Donjons', icon: 'Castle', tab: 'dungeons' },
  { id: 'almanax', label: 'Almanax', icon: 'CalendarDays', tab: 'almanax' },
  { id: 'map', label: 'Carte', icon: 'Map', tab: 'map' },
  { id: 'builder', label: 'Stuff', icon: 'Shirt', tab: 'builder' },
  { id: 'simulation', label: 'Simulation', icon: 'FlaskConical', tab: 'simulation' },
  { id: 'donjon-drop', label: 'Donjon Drop', icon: 'Dices', to: '/dofus/donjon-drop', highlight: true },
];

export function isNavItemActive(item, tab, category) {
  if (!item.tab || item.tab !== tab) return false;
  return item.category ? item.category === category : true;
}
