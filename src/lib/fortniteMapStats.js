// Formatage des stats de map : toute valeur absente ou invalide devient « N/D » (jamais un faux zéro).
const ND = 'N/D';
const isNum = (value) => value != null && value !== '' && Number.isFinite(Number(value));
const nf = new Intl.NumberFormat('fr-FR');

export const formatCount = (value) => (isNum(value) ? nf.format(Math.round(Number(value))) : ND);
export const formatPercent = (value) => (isNum(value) ? `${nf.format(Math.round(Number(value) * 10) / 10)} %` : ND);
export const formatMinutes = (value) => (isNum(value) ? `${nf.format(Math.round(Number(value) * 10) / 10)} min` : ND);

export function formatDuration(minutes) {
  if (!isNum(minutes)) return ND;
  const total = Number(minutes);
  if (total < 60) return `${Math.round(total)} min`;
  const hours = total / 60;
  if (hours < 1000) return `${nf.format(Math.round(hours * 10) / 10)} h`;
  return `${nf.format(Math.round(hours))} h`;
}

export function formatMoney(value) {
  if (!isNum(value)) return ND;
  const amount = Number(value);
  return `${nf.format(amount >= 100 ? Math.round(amount) : Math.round(amount * 100) / 100)} $`;
}

/** Tuiles d'engagement, dans l'ordre demandé ; `value` vaut « N/D » quand la donnée n'est pas exposée. */
export function buildEngagementTiles(stats = {}) {
  const share = stats?.platformShare && typeof stats.platformShare === 'object' ? stats.platformShare : null;
  return [
    { key: 'uniquePlayers', label: 'Joueurs uniques', value: formatCount(stats?.uniquePlayers) },
    { key: 'favorites', label: 'Favoris', value: formatCount(stats?.favorites) },
    { key: 'recommendations', label: 'Recommandations', value: formatCount(stats?.recommendations) },
    { key: 'averageMinutesPerPlayer', label: 'Temps moyen de jeu', value: formatMinutes(stats?.averageMinutesPerPlayer), hint: 'par joueur' },
    { key: 'totalMinutes', label: 'Temps de jeu total', value: formatDuration(stats?.totalMinutes) },
    { key: 'averageSessionMinutes', label: 'Durée moyenne de session', value: formatMinutes(stats?.averageSessionMinutes), hint: 'temps total ÷ sessions' },
    { key: 'sessions', label: 'Nombre de sessions', value: formatCount(stats?.sessions) },
    { key: 'retentionD1', label: 'Rétention J1', value: formatPercent(stats?.retentionD1), hint: 'par jour' },
    { key: 'retentionD7', label: 'Rétention J7', value: formatPercent(stats?.retentionD7), hint: 'sur 7 jours' },
  ].map((tile) => ({ ...tile, available: tile.value !== ND })).concat([{ key: 'platformShare', label: 'Part des plateformes', share }]);
}

/** Points SVG (0-100 × 0-30) d'une courbe de joueurs ; vide si moins de 2 points exploitables. */
export function sparklinePoints(curve = [], width = 100, height = 30) {
  const points = (Array.isArray(curve) ? curve : []).filter((point) => isNum(point?.ccu));
  if (points.length < 2) return '';
  const max = Math.max(...points.map((point) => Number(point.ccu)), 1);
  return points.map((point, index) => `${((index / (points.length - 1)) * width).toFixed(2)},${(height - (Number(point.ccu) / max) * height).toFixed(2)}`).join(' ');
}
