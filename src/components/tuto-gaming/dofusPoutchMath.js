export const ELEMENTS = [
  { id: 'neutral', label: 'Neutre', stat: null, flatKey: 'neutralDamage' },
  { id: 'earth', label: 'Terre', stat: 'strength', flatKey: 'earthDamage' },
  { id: 'fire', label: 'Feu', stat: 'intelligence', flatKey: 'fireDamage' },
  { id: 'water', label: 'Eau', stat: 'chance', flatKey: 'waterDamage' },
  { id: 'air', label: 'Air', stat: 'agility', flatKey: 'airDamage' },
];

export const RESISTANCE_ROWS = [
  ...ELEMENTS.map(({ id, label }) => ({ id, label })),
  { id: 'critical', label: 'Critique' },
  { id: 'melee', label: 'Mêlée' },
  { id: 'distance', label: 'Distance' },
];

const ELEMENT_BY_ID = Object.fromEntries(ELEMENTS.map((element) => [element.id, element]));

const SPELL_ELEMENTS = { 0: 'neutral', 1: 'earth', 2: 'fire', 3: 'water', 4: 'air' };

const WEAPON_ELEMENTS = {
  91: 'water',
  92: 'earth',
  93: 'air',
  94: 'fire',
  95: 'neutral',
  96: 'water',
  97: 'earth',
  98: 'air',
  99: 'fire',
  100: 'neutral',
};

export function createPoutch() {
  return {
    pv: 10000,
    infinitePv: true,
    currentPv: Infinity,
    resistance: Object.fromEntries(RESISTANCE_ROWS.map(({ id }) => [id, { percent: 0, flat: 0 }])),
  };
}

export function extractDamageLines(effects = []) {
  return effects
    .filter((effect) => {
      const element = SPELL_ELEMENTS[effect?.effectElement];
      const text = String(effect?.description || '').toLowerCase();
      const min = Number(effect?.diceNum) || 0;
      const max = Number(effect?.diceSide) || 0;
      return Boolean(element) && (min > 0 || max > 0) && (text.includes('dommage') || text.includes('vol'));
    })
    .map((effect) => {
      const min = Number(effect.diceNum) || Number(effect.value) || 0;
      const max = Math.max(min, Number(effect.diceSide) || 0);
      return {
        element: SPELL_ELEMENTS[effect.effectElement],
        min,
        max,
        label: effect.description,
      };
    });
}

export function extractWeaponDamageLines(weapon) {
  return (weapon?.effects || [])
    .filter((effect) => {
      const min = Number(effect?.from) || 0;
      const max = Number(effect?.to) || 0;
      return Boolean(WEAPON_ELEMENTS[Number(effect?.effectId)]) && (min > 0 || max > 0);
    })
    .map((effect) => {
      const element = WEAPON_ELEMENTS[Number(effect.effectId)];
      const min = Number(effect.from) || 0;
      const max = Math.max(min, Number(effect.to) || 0);
      return {
        element,
        min,
        max,
        label: `${min} à ${max} dégâts ${ELEMENT_BY_ID[element]?.label || ''}`.trim(),
      };
    });
}

export function computeDamage(lines = [], { totals = {}, boosts = {}, poutch = {}, attackType = 'distance', critical = false, criticalBonus = 0 } = {}) {
  const resistance = poutch.resistance || {};
  const criticalResistance = resistance.critical || { percent: 0, flat: 0 };
  const rangeResistance = resistance[attackType] || { percent: 0, flat: 0 };
  const damageBonus = critical ? (Number(criticalBonus) || 0) + (Number(boosts.critical) || 0) : 0;
  let min = 0;
  let max = 0;

  for (const line of lines) {
    const element = ELEMENT_BY_ID[line.element];
    const stat = element?.stat ? Number(totals[element.stat]) || 0 : 0;
    const flat = (Number(totals.damage) || 0) + (Number(totals[element?.flatKey]) || 0) + (Number(boosts.damage) || 0);
    const percent = (Number(totals.power) || 0) + (Number(boosts.power) || 0);
    const vulnerability = Number(boosts.vulnerability) || 0;
    const lineResistance = resistance[line.element] || { percent: 0, flat: 0 };
    const resPercent = (Number(lineResistance.percent) || 0) + (critical ? Number(criticalResistance.percent) || 0 : 0) + (Number(rangeResistance.percent) || 0);
    const resFlat = (Number(lineResistance.flat) || 0) + (critical ? Number(criticalResistance.flat) || 0 : 0) + (Number(rangeResistance.flat) || 0);
    const multiplier = (1 + (stat + percent) / 100) * (1 + vulnerability / 100);
    const rawMin = (Number(line.min) + damageBonus + flat) * multiplier;
    const rawMax = (Number(line.max) + damageBonus + flat) * multiplier;

    min += Math.max(0, rawMin * (1 - resPercent / 100) - resFlat);
    max += Math.max(0, rawMax * (1 - resPercent / 100) - resFlat);
  }

  return {
    min: Math.round(min),
    max: Math.round(max),
    average: Math.round((min + max) / 2),
  };
}

export function elementLabel(element) {
  return ELEMENT_BY_ID[element]?.label || element;
}