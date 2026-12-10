import { computeDamage, extractDamageLines, extractWeaponDamageLines, RESISTANCE_ROWS } from '@/components/tuto-gaming/dofusPoutchMath';

export const GRID_COLS = 8;
export const GRID_ROWS = 8;
export const DEFAULT_PLAYER_POS = { row: 4, col: 2 };
export const DEFAULT_POUTCH_POSITIONS = [
  { row: 2, col: 5 },
  { row: 1, col: 6 },
  { row: 3, col: 6 },
  { row: 2, col: 7 },
];

export const PLAYER_ZONE = new Set(
  Array.from({ length: 4 }, (_, index) => index + 4).flatMap((row) =>
    Array.from({ length: 4 }, (_, col) => `${row}:${col}`)
  )
);

export const POUTCH_ZONE = new Set(
  Array.from({ length: 4 }, (_, row) => row).flatMap((row) =>
    Array.from({ length: 4 }, (_, index) => `${row}:${index + 4}`)
  )
);

export const POOL_CELLS = new Set(['3:3', '3:4', '4:3', '4:4']);

export const DEFAULT_ALLY_POSITIONS = [
  { row: 4, col: 3 },
  { row: 5, col: 3 },
  { row: 6, col: 3 },
];

export const cellKey = (row, col) => `${row}:${col}`;
export const isInside = (row, col) => row >= 0 && row < GRID_ROWS && col >= 0 && col < GRID_COLS;
export const distance = (a, b) => Math.abs(a.row - b.row) + Math.abs(a.col - b.col);
export const formatNumber = (value) => new Intl.NumberFormat('fr-FR').format(Number(value) || 0);

export function emptyResistance() {
  return Object.fromEntries(RESISTANCE_ROWS.map(({ id }) => [id, { percent: 0, flat: 0 }]));
}

export function defaultPoutchConfig() {
  return { hp: 10000, resistance: emptyResistance() };
}

export function defaultPoutchConfigs(count = 1) {
  const total = Math.max(1, Math.min(4, Number(count) || 1));
  return Array.from({ length: total }, () => defaultPoutchConfig());
}

export function resizeConfigs(configs = [], count = 1) {
  const total = Math.max(1, Math.min(4, Number(count) || 1));
  return Array.from({ length: total }, (_, index) => {
    const existing = configs[index];
    if (!existing) return defaultPoutchConfig();
    return {
      hp: Math.max(1, Number(existing.hp) || 10000),
      resistance: Object.fromEntries(
        RESISTANCE_ROWS.map(({ id }) => [
          id,
          {
            percent: Math.max(0, Number(existing.resistance?.[id]?.percent) || 0),
            flat: Math.max(0, Number(existing.resistance?.[id]?.flat) || 0),
          },
        ])
      ),
    };
  });
}

export function buildPoutchs(configs = []) {
  const safeConfigs = resizeConfigs(configs, configs.length || 1);
  return safeConfigs.map((config, index) => {
    const maxHp = Math.max(1, Number(config.hp) || 10000);
    return {
      id: `poutch-${index + 1}`,
      name: index === 0 ? 'Poutch Ingball' : `Poutch Ingball ${index + 1}`,
      maxHp,
      hp: maxHp,
      resistance: config.resistance,
      pos: { ...(DEFAULT_POUTCH_POSITIONS[index] || DEFAULT_POUTCH_POSITIONS[0]) },
    };
  });
}

export function buildAllies(count = 0, playerPos = DEFAULT_PLAYER_POS, poutchs = [], previous = []) {
  const total = Math.max(0, Math.min(3, Number(count) || 0));
  const occupied = new Set();
  if (playerPos) occupied.add(cellKey(playerPos.row, playerPos.col));
  poutchs.forEach((poutch) => {
    if (poutch?.pos) occupied.add(cellKey(poutch.pos.row, poutch.pos.col));
  });
  const allies = [];
  for (let index = 0; index < total; index += 1) {
    const previousPos = previous[index]?.pos;
    const previousKey = previousPos ? cellKey(previousPos.row, previousPos.col) : null;
    let pos = previousPos && !occupied.has(previousKey) && !POOL_CELLS.has(previousKey) ? previousPos : null;
    if (!pos) {
      pos = DEFAULT_ALLY_POSITIONS.find((candidate) => !occupied.has(cellKey(candidate.row, candidate.col)) && !POOL_CELLS.has(cellKey(candidate.row, candidate.col))) || null;
    }
    if (!pos) {
      const freeKey = [...PLAYER_ZONE].find((key) => !occupied.has(key) && !POOL_CELLS.has(key));
      if (!freeKey) break;
      const [row, col] = freeKey.split(':').map(Number);
      pos = { row, col };
    }
    occupied.add(cellKey(pos.row, pos.col));
    allies.push({ id: `ally-${index + 1}`, name: `Allié ${index + 1}`, pos: { ...pos } });
  }
  return allies;
}

export function reachableCells(start, pm, blocked = new Set()) {
  const max = Math.max(0, Number(pm) || 0);
  const result = new Map();
  if (!start || max <= 0) return result;
  const queue = [{ row: start.row, col: start.col, distance: 0 }];
  const visited = new Set([cellKey(start.row, start.col)]);
  while (queue.length) {
    const current = queue.shift();
    if (current.distance >= max) continue;
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const row = current.row + dr;
      const col = current.col + dc;
      const key = cellKey(row, col);
      if (!isInside(row, col) || visited.has(key) || blocked.has(key) || POOL_CELLS.has(key)) continue;
      visited.add(key);
      const nextDistance = current.distance + 1;
      result.set(key, nextDistance);
      queue.push({ row, col, distance: nextDistance });
    }
  }
  return result;
}

export function shortestPath(start, target, blocked = new Set()) {
  if (!start || !target) return [];
  const startKey = cellKey(start.row, start.col);
  const targetKey = cellKey(target.row, target.col);
  if (startKey === targetKey) return [startKey];
  const queue = [startKey];
  const parents = new Map([[startKey, null]]);
  while (queue.length) {
    const current = queue.shift();
    const [row, col] = current.split(':').map(Number);
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nextRow = row + dr;
      const nextCol = col + dc;
      const nextKey = cellKey(nextRow, nextCol);
      if (!isInside(nextRow, nextCol) || parents.has(nextKey) || blocked.has(nextKey) || POOL_CELLS.has(nextKey)) continue;
      parents.set(nextKey, current);
      if (nextKey === targetKey) {
        const path = [];
        let cursor = nextKey;
        while (cursor) {
          path.unshift(cursor);
          cursor = parents.get(cursor);
        }
        return path;
      }
      queue.push(nextKey);
    }
  }
  return [];
}

export function cellsInRange(start, minRange, maxRange) {
  const result = new Set();
  if (!start) return result;
  const min = Math.max(0, Number(minRange) || 0);
  const max = Math.max(min, Number(maxRange) || 0);
  for (let row = 0; row < GRID_ROWS; row += 1) {
    for (let col = 0; col < GRID_COLS; col += 1) {
      const value = Math.abs(row - start.row) + Math.abs(col - start.col);
      if (value >= min && value <= max) result.add(cellKey(row, col));
    }
  }
  return result;
}

export function resolveSpellLevel(spell, characterLevel = 200) {
  const level = Math.max(1, Math.min(200, Number(characterLevel) || 200));
  const levels = (spell?.levels || []).filter((value) => Number(value.minPlayerLevel) <= level);
  if (!levels.length) return null;
  return levels.reduce((best, current) => (Number(current.minPlayerLevel) >= Number(best.minPlayerLevel) ? current : best), levels[0]);
}

export function buildSpellActions(spells = [], characterLevel = 200, totals = {}) {
  return (spells || [])
    .map((spell) => {
      const level = resolveSpellLevel(spell, characterLevel);
      if (!level) return null;
      const lines = extractDamageLines(level.effects);
      const criticalLines = extractDamageLines(level.criticalEffects);
      return {
        id: `spell-${spell.id}-${level.id}`,
        kind: 'spell',
        spellId: spell.id,
        levelId: level.id,
        name: spell.name,
        img: spell.img,
        description: spell.description,
        grade: level.grade,
        minPlayerLevel: level.minPlayerLevel,
        apCost: Math.max(0, Number(level.apCost) || 0),
        minRange: Math.max(0, Number(level.minRange) || 0),
        range: Math.max(0, Number(level.range) || 0) + (level.rangeCanBeBoosted ? Math.max(0, Number(totals?.range) || 0) : 0),
        criticalChance: Math.min(100, (Number(level.criticalHitProbability) || 0) + (Number(totals?.critical) || 0)),
        lines,
        criticalLines: criticalLines.length ? criticalLines : lines,
        criticalBonus: Number(totals?.criticalDamage) || 0,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.minPlayerLevel - b.minPlayerLevel || a.apCost - b.apCost || a.name.localeCompare(b.name, 'fr'));
}

export function buildWeaponAction(weapon, totals = {}) {
  if (!weapon) return null;
  const lines = extractWeaponDamageLines(weapon);
  return {
    id: `weapon-${weapon.id}`,
    kind: 'weapon',
    name: weapon.name,
    img: weapon.img,
    apCost: Math.max(0, Number(weapon.apCost) || 3),
    minRange: Math.max(0, Number(weapon.minRange) || 1),
    range: Math.max(1, Number(weapon.range) || 1),
    criticalChance: Math.min(100, (Number(weapon.criticalHitProbability) || 0) + (Number(totals?.critical) || 0)),
    lines,
    criticalLines: lines,
    criticalBonus: Number(totals?.criticalDamage) || 0,
  };
}

export function actionRanges(action, totals = {}, poutch = null, attackType = 'distance') {
  if (!action) return null;
  const target = poutch || { resistance: emptyResistance() };
  return {
    normal: computeDamage(action.lines, { totals, boosts: {}, poutch: target, attackType, critical: false, criticalBonus: 0 }),
    critical: computeDamage(action.criticalLines, { totals, boosts: {}, poutch: target, attackType, critical: true, criticalBonus: action.criticalBonus }),
  };
}

export function pickDamage(range, rollMode = 'average') {
  if (!range) return 0;
  if (rollMode === 'min') return range.min;
  if (rollMode === 'max') return range.max;
  return range.average;
}

export function appliedDamage(ranges, criticalMode = 'normal', rollMode = 'average') {
  if (!ranges) return 0;
  return pickDamage(criticalMode === 'critical' ? ranges.critical : ranges.normal, rollMode);
}