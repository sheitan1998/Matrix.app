// Détection et copie des coordonnées DOFUS au format [x,y].
export const COORD_PATTERN = '\\[\\s*(-?\\d{1,3})\\s*,\\s*(-?\\d{1,3})\\s*\\]';

export const formatCoordinates = (x, y) => `[${Number(x)},${Number(y)}]`;

// Découpe un texte en segments { type: 'text' | 'coord', value, coord }.
export function splitCoordinates(text) {
  const source = String(text ?? '');
  const parts = [];
  let last = 0;
  for (const match of source.matchAll(new RegExp(COORD_PATTERN, 'g'))) {
    if (match.index > last) parts.push({ type: 'text', value: source.slice(last, match.index) });
    parts.push({ type: 'coord', value: match[0], coord: formatCoordinates(match[1], match[2]) });
    last = match.index + match[0].length;
  }
  if (last < source.length) parts.push({ type: 'text', value: source.slice(last) });
  return parts;
}

export const isValidCoordinate = (value) => new RegExp(`^${COORD_PATTERN}$`).test(String(value).trim());

// Copie dans le presse-papiers avec repli (execCommand) si l'API asynchrone échoue.
export async function copyToClipboard(text, doc = typeof document !== 'undefined' ? document : null, nav = typeof navigator !== 'undefined' ? navigator : null) {
  try {
    if (nav?.clipboard?.writeText) { await nav.clipboard.writeText(text); return true; }
  } catch { /* repli ci-dessous */ }
  if (!doc) return false;
  const area = doc.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
  doc.body.appendChild(area);
  area.focus();
  area.select();
  try {
    return doc.execCommand('copy');
  } catch {
    return false;
  } finally {
    doc.body.removeChild(area);
  }
}
