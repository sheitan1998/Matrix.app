/* Enrichissement DofusDB du simulateur tactique.
   Les données locales restent la référence immédiate ; l'API ne remplace
   une classe que si elle renvoie des sorts de dégâts exploitables. */
(() => {
  const API_URL = '/functions/dofusApi';
  const BREED_IDS = {
    ecaflip: 6,
    iop: 8,
    cra: 9,
    eniripsa: 7,
    sacrieur: 11,
    sram: 4,
    xelor: 5,
    feca: 1,
    sadida: 10,
    osamodas: 2,
    enutrof: 3,
    pandawa: 12,
    roublard: 13,
    zobal: 14,
    steamer: 15,
    eliotrope: 16,
    huppermage: 17,
    ouginak: 18,
    forgelance: 20,
  };

  const ELEMENTS = { 0: 'neutre', 1: 'terre', 2: 'feu', 3: 'eau', 4: 'air' };
  const VFX = { feu: 'explosion', eau: 'shockwave', air: 'slash', terre: 'slash', neutre: 'explosion' };
  const hydrated = new Set();
  let hydrationToken = 0;

  function elementFromDescription(description) {
    const text = String(description || '').toLowerCase();
    if (text.includes('terre')) return 'terre';
    if (text.includes('feu')) return 'feu';
    if (text.includes('eau')) return 'eau';
    if (text.includes('air')) return 'air';
    if (text.includes('neutre')) return 'neutre';
    return null;
  }

  function parseDamage(effect) {
    const description = String(effect?.description || '');
    if (!/dommage/i.test(description) || /soin|rend|vol de vie|critique|état|pa\b|pm\b/i.test(description)) {
      return null;
    }
    const range = description.match(/(\d+)\s*(?:à|a|-)\s*(\d+)/i);
    if (range) {
      const first = Number(range[1]);
      const second = Number(range[2]);
      if (first > 0 || second > 0) return [Math.min(first, second), Math.max(first, second)];
    }
    const single = description.match(/(\d+)/);
    if (single && Number(single[1]) > 0) return [Number(single[1]), Number(single[1])];
    const diceNum = Number(effect?.diceNum) || 0;
    const diceSide = Number(effect?.diceSide) || 0;
    if (diceSide > 0) return [Math.min(diceNum, diceSide), Math.max(diceNum, diceSide)];
    if (diceNum > 0) return [diceNum, diceNum];
    const value = Number(effect?.value) || 0;
    if (value > 0) return [value, value];
    return null;
  }

  function mapSpell(spell) {
    const levels = (spell?.levels || []).filter(
      (level) => Number.isFinite(Number(level?.apCost)) && Number.isFinite(Number(level?.range)),
    );
    if (!levels.length) return null;

    const level = levels[levels.length - 1];
    const effects = [...(level.effects || []), ...(level.criticalEffects || [])];
    const candidates = effects
      .map((effect) => {
        const damage = parseDamage(effect);
        if (!damage) return null;
        return {
          damage,
          element: ELEMENTS[effect.effectElement] || elementFromDescription(effect.description) || 'neutre',
        };
      })
      .filter(Boolean)
      .sort((left, right) => right.damage[0] + right.damage[1] - (left.damage[0] + left.damage[1]));

    if (!candidates.length) return null;
    const best = candidates[0];
    const rawMinRange = Math.max(0, Number(level.minRange) || 0);
    const rawMaxRange = Math.max(rawMinRange, Number(level.range) || rawMinRange);
    if (rawMaxRange <= 0) return null;
    const minRange = Math.max(1, rawMinRange);
    const maxRange = rawMaxRange;

    const element = best.element;
    const elementIcon = typeof _EL !== 'undefined' && _EL[element] ? _EL[element] : null;
    const icon = spell.img
      ? `<img class="elico" alt="" src="${spell.img}">`
      : elementIcon
        ? `<img class="elico" alt="" src="${elementIcon}">`
        : '✨';

    return {
      id: `api-${spell.id}-${level.grade || 0}`,
      name: String(spell.name || 'Sort'),
      level: Number(level.minPlayerLevel) || 1,
      apCost: Math.max(0, Number(level.apCost) || 0),
      minRange,
      maxRange,
      modifiableRange: !!level.rangeCanBeBoosted,
      requiresLoS: level.castTestLos !== false,
      lineOnly: !!level.castInLine,
      aoeShape: 'single',
      aoeRadius: 0,
      element,
      baseDamage: best.damage,
      vfxType: VFX[element] || 'explosion',
      icon,
    };
  }

  function mapSpells(spells) {
    const byName = new Map();
    for (const spell of spells || []) {
      const mapped = mapSpell(spell);
      if (!mapped) continue;
      const previous = byName.get(mapped.name);
      const mappedScore = mapped.baseDamage[0] + mapped.baseDamage[1];
      const previousScore = previous ? previous.baseDamage[0] + previous.baseDamage[1] : -1;
      if (!previous || mappedScore > previousScore) byName.set(mapped.name, mapped);
    }
    return [...byName.values()]
      .sort((left, right) => left.level - right.level || left.name.localeCompare(right.name, 'fr'))
      .slice(0, 12);
  }

  async function hydrateClass(id) {
    const breedId = BREED_IDS[id];
    if (!breedId || hydrated.has(id)) return;
    const token = ++hydrationToken;
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ action: 'getBreedSpells', breedId, lang: 'fr' }),
      });
      if (!response.ok) throw new Error(`DofusDB ${response.status}`);
      const data = await response.json();
      if (token !== hydrationToken) return;
      const mapped = mapSpells(data.spells);
      if (!mapped.length) throw new Error('Aucun sort de dégâts exploitable');
      const classDef = CATALOG.classes.find((entry) => entry.id === id);
      if (!classDef) return;
      classDef.spells = mapped;
      hydrated.add(id);
      if (typeof player === 'function' && player()?.classId === id) {
        if (typeof armed !== 'undefined') armed = null;
        hud.equippedSpellIds = [];
        hud.selectedSpellId = null;
        refresh();
      }
    } catch (error) {
      console.warn(`[Simulateur Dofus] Repli local pour ${id}.`, error);
    }
  }

  function install() {
    if (typeof hud === 'undefined' || !hud || typeof changeClass !== 'function') return false;
    const originalChangeClass = changeClass;
    changeClass = function patchedChangeClass(id) {
      originalChangeClass(id);
      hydrateClass(id);
    };
    hud.onSelectClass = (id) => changeClass(id);
    hydrateClass(classId);
    return true;
  }

  if (!install()) {
    window.addEventListener('load', install, { once: true });
    setTimeout(install, 300);
  }
})();
