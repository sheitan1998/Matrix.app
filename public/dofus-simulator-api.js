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
      .sort((left, right) => left.level - right.level || left.name.localeCompare(right.name, 'fr'));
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

  const SLOT_MAP = {
    head: 'coiffe',
    cape: 'cape',
    amulet: 'amulette',
    ring1: 'anneau1',
    ring2: 'anneau2',
    belt: 'ceinture',
    boots: 'bottes',
    weapon: 'arme',
    shield: 'bouclier',
    companion: 'familier',
    dofus1: 'dofus1',
    dofus2: 'dofus2',
    dofus3: 'dofus3',
    dofus4: 'dofus4',
    dofus5: 'dofus5',
    dofus6: 'dofus6',
  };

  const statNumber = (value, fallback = 0) => {
    const number = Number(value);
    return Number.isFinite(number) ? number : fallback;
  };

  const normalizedName = (value) => String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  function classIdFromConfig(config) {
    const byBreed = Object.entries(BREED_IDS).find(([, breedId]) => Number(breedId) === Number(config?.breedId));
    if (byBreed) return byBreed[0];
    const name = normalizedName(config?.breedName);
    return CATALOG.classes.find((entry) => normalizedName(entry.name) === name)?.id || classId;
  }

  function buildConfiguredStats(config, id) {
    const base = cdef(id).baseStats || {};
    const totals = config?.totals || {};
    const flatDamage = statNumber(totals.damage);
    return {
      ...base,
      vitalite: Math.max(1, statNumber(base.vitalite) + statNumber(totals.vitality)),
      pa: Math.max(1, statNumber(totals.pa, statNumber(base.pa, 6))),
      pm: Math.max(0, statNumber(totals.pm, statNumber(base.pm, 3))),
      portee: Math.max(0, statNumber(totals.range)),
      critique: Math.max(0, statNumber(totals.critical)),
      puissance: statNumber(totals.power),
      force: statNumber(totals.strength),
      intelligence: statNumber(totals.intelligence),
      chance: statNumber(totals.chance),
      agilite: statNumber(totals.agility),
      initiative: Math.max(0, 500 + statNumber(totals.initiative)),
      invocation: Math.max(0, statNumber(totals.summons)),
      dmgNeutre: flatDamage + statNumber(totals.neutralDamage),
      dmgTerre: flatDamage + statNumber(totals.earthDamage),
      dmgFeu: flatDamage + statNumber(totals.fireDamage),
      dmgEau: flatDamage + statNumber(totals.waterDamage),
      dmgAir: flatDamage + statNumber(totals.airDamage),
      dmgCritiques: statNumber(totals.criticalDamage),
      resPctNeutre: statNumber(totals.neutralPercent),
      resPctTerre: statNumber(totals.earthPercent),
      resPctFeu: statNumber(totals.firePercent),
      resPctEau: statNumber(totals.waterPercent),
      resPctAir: statNumber(totals.airPercent),
      resNeutre: statNumber(totals.neutralResistance),
      resTerre: statNumber(totals.earthResistance),
      resFeu: statNumber(totals.fireResistance),
      resEau: statNumber(totals.waterResistance),
      resAir: statNumber(totals.airResistance),
    };
  }

  function applyEquipment(items) {
    if (!inv || typeof EQUIPMENT_SLOTS === 'undefined' || !Array.isArray(items)) return;
    for (const slot of EQUIPMENT_SLOTS) inv.equipped[slot] = null;
    for (const item of items) {
      const slot = SLOT_MAP[item?.slot] || item?.slot;
      if (!EQUIPMENT_SLOTS.includes(slot)) continue;
      inv.equipped[slot] = {
        id: String(item?.id ?? item?.name ?? slot),
        name: item?.name || slot,
        slot,
        icon: item?.img ? `<img class="elico" alt="" src="${item.img}">` : '◆',
        stats: {},
      };
    }
    window.__matrixEquipmentLocked = true;
    refresh();
  }

  function patchPlayer() {
    if (window.__matrixPlayerPatched) return;
    mkPlayer = function configuredPlayer(col, row) {
      const classDef = cdef(classId);
      const configured = window.__matrixDofusStats;
      const stats = configured ? { ...classDef.baseStats, ...configured } : { ...classDef.baseStats };
      return makeEntity('player', {
        id: 'player',
        name: classDef.name,
        classId: classDef.id,
        col,
        row,
        color: classDef.color,
        stats,
      });
    };
    window.__matrixPlayerPatched = true;
  }

  function patchInventory() {
    if (window.__matrixInventoryPatched || typeof InventoryManager === 'undefined') return;
    const originalEquip = InventoryManager.prototype.equip;
    const originalUnequip = InventoryManager.prototype.unequip;
    InventoryManager.prototype.equip = function lockedEquip(item, targetSlot) {
      if (window.__matrixEquipmentLocked) {
        log('L’équipement se règle dans la préparation.', 'system');
        return;
      }
      return originalEquip.call(this, item, targetSlot);
    };
    InventoryManager.prototype.unequip = function lockedUnequip(slot) {
      if (window.__matrixEquipmentLocked) {
        log('L’équipement se règle dans la préparation.', 'system');
        return;
      }
      return originalUnequip.call(this, slot);
    };
    window.__matrixInventoryPatched = true;
  }

  function returnToSetup() {
    try {
      init();
    } catch (error) {
      console.warn('[Simulateur Dofus] Réinitialisation impossible.', error);
    }
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: 'matrix:dofus-return' }, window.location.origin);
    }
  }

  function patchReturnButtons() {
    if (window.__matrixReturnPatched) return;
    document.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) return;
      const button = event.target.closest('#leave, #hud-forfeit-btn');
      if (!button) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      returnToSetup();
    }, true);
    window.__matrixReturnPatched = true;
  }

  function patchInit() {
    if (window.__matrixInitPatched) return;
    const originalInit = init;
    init = function configuredInit() {
      originalInit();
      if (Array.isArray(window.__matrixDofusItems)) applyEquipment(window.__matrixDofusItems);
    };
    window.__matrixInitPatched = true;
  }

  function applyConfig(config) {
    if (!config || typeof config !== 'object' || typeof hud === 'undefined' || !hud) return;
    const id = classIdFromConfig(config);
    window.__matrixDofusStats = buildConfiguredStats(config, id);
    window.__matrixDofusItems = Array.isArray(config.items) ? config.items : [];
    classId = id;
    const configuredSpells = mapSpells(config.spells);
    const classDef = CATALOG.classes.find((entry) => entry.id === id);
    if (classDef && configuredSpells.length) {
      classDef.spells = configuredSpells;
      hydrated.add(id);
    }
    patchPlayer();
    init();
    applyEquipment(config.items);
    hud.classesCatalog = [cdef(id)];
    hud.onSelectClass = () => {};
    hud.selectedSpellId = null;
    hud.equippedSpellIds = [];
    hydrateClass(id);
    refresh();
  }

  let pendingConfig = null;

  function install() {
    if (typeof hud === 'undefined' || !hud || typeof changeClass !== 'function') return false;
    patchPlayer();
    patchInventory();
    patchReturnButtons();
    patchInit();
    const originalChangeClass = changeClass;
    changeClass = function patchedChangeClass(id) {
      originalChangeClass(id);
      hydrateClass(id);
    };
    hud.onSelectClass = (id) => changeClass(id);
    hydrateClass(classId);
    if (pendingConfig) {
      const config = pendingConfig;
      pendingConfig = null;
      applyConfig(config);
    }
    return true;
  }

  window.addEventListener('message', (event) => {
    if (event.source !== window.parent) return;
    if (event.data?.type !== 'matrix:dofus-config') return;
    if (install()) {
      applyConfig(event.data.config);
    } else {
      pendingConfig = event.data.config;
    }
  });

  if (!install()) {
    window.addEventListener('load', install, { once: true });
    setTimeout(install, 300);
  }
})();
