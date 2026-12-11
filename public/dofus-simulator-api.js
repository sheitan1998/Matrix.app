/* Enrichissement DofusDB du simulateur tactique.
   Les données locales restent la référence immédiate ; l'API ne remplace
   une classe que si elle renvoie des sorts de dégâts exploitables. */
(() => {
  const API_URL = '/functions/dofusApi';
  const CONFIG_STORAGE_KEY = 'matrix:dofus:simulator-config:v1';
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
    if (!/dommage/i.test(description) || /soign|soin|rend|vol de vie|critique|état|pa\b|pm\b|augmente|réduit|diminue|bonus|malus|gagne|perd|subis|inflig[ée]s\b|final|poussée|renvoi|arme|de sort/i.test(description)) {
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

  const DAMAGE_IDS = new Set([91, 94, 96, 97, 98, 99, 100, 2822]);
  const LIFESTEAL_IDS = new Set([91, 94]);
  const HEAL_IDS = new Set([108, 2998, 2999, 3000]);
  const HEAL_PERCENT_IDS = new Set([1109]);
  const HEAL_ON_DAMAGE_IDS = new Set([2973]);
  const TRANSFER_IDS = new Set([90]);
  const PUSH_IDS = new Set([5]);
  const ATTRACT_IDS = new Set([6]);
  const TELEPORT_IDS = new Set([4]);
  const SWAP_IDS = new Set([8]);
  const ADVANCE_IDS = new Set([1042]);
  const SHIELD_IDS = new Set([1020]);
  const SUMMON_IDS = new Set([181, 405, 2796]);
  const VITALITY_PERCENT_IDS = new Set([1078]);
  const STAT_EFFECTS = {
    111: { stat: 'pa', label: 'PA' },
    128: { stat: 'pm', label: 'PM' },
    117: { stat: 'portee', label: 'PO' },
    112: { stat: 'damage', label: 'Dommages' },
    138: { stat: 'puissance', label: 'Puissance' },
    182: { stat: 'invocation', label: 'Invocations' },
    118: { stat: 'force', label: 'Force' },
    126: { stat: 'intelligence', label: 'Intelligence' },
    123: { stat: 'chance', label: 'Chance' },
    119: { stat: 'agilite', label: 'Agilité' },
    124: { stat: 'sagesse', label: 'Sagesse' },
    125: { stat: 'vitalite', label: 'Vitalité' },
    752: { stat: 'fuite', label: 'Fuite' },
    414: { stat: 'dmgPoussee', label: 'Dommages Poussée' },
    168: { stat: 'pa', label: 'PA', negative: true },
    169: { stat: 'pm', label: 'PM', negative: true },
    1080: { stat: 'pm', label: 'PM', negative: true },
    186: { stat: 'puissance', label: 'Puissance', negative: true },
    754: { stat: 'fuite', label: 'Fuite', negative: true },
    163: { stat: 'esquivePm', label: 'Esquive PM', negative: true },
    320: { stat: 'portee', label: 'PO', negative: true },
    417: { stat: 'resPoussee', label: 'Résistance Poussée', negative: true },
    776: { stat: 'erosion', label: 'Érosion', negative: true },
    1163: { stat: 'damageTakenPct', label: 'Dommages subis', negative: true },
    293: { stat: 'damage', label: 'Dommages de base' },
  };

  function effectRange(effect) {
    const num = Number(effect?.diceNum) || 0;
    const side = Number(effect?.diceSide) || 0;
    const value = Number(effect?.value) || 0;
    if (side > 0) return [Math.min(num, side), Math.max(num, side)];
    if (num > 0) return [num, num];
    if (value > 0) return [value, value];
    return [0, 0];
  }

  function effectAmount(effect) {
    return Math.max(0, Number(effect?.value) || Number(effect?.diceNum) || 0);
  }

  function zoneFromDescr(zone) {
    const shape = Number(zone?.shape) || 0;
    const param = Number(zone?.param1) || 0;
    if (shape === 76) return { aoeShape: 'line', aoeRadius: Math.max(1, param) };
    if (shape === 88) return { aoeShape: 'circle', aoeRadius: Math.max(1, param) };
    if (shape === 67) return { aoeShape: 'circle', aoeRadius: Math.max(1, Math.min(3, Math.floor(param / 20) || 1)) };
    if (shape === 80 || shape === 81 || shape === 84 || shape === 1) return { aoeShape: 'single', aoeRadius: 0 };
    return param > 1 ? { aoeShape: 'circle', aoeRadius: Math.min(3, param) } : { aoeShape: 'single', aoeRadius: 0 };
  }

  function mapEffect(effect) {
    const id = Number(effect?.effectId);
    const element = ELEMENTS[effect?.effectElement] || elementFromDescription(effect?.description) || 'neutre';
    const [min, max] = effectRange(effect);
    const base = {
      effectId: id,
      description: String(effect?.description || ''),
      duration: Number(effect?.duration) || 0,
      element,
    };
    if (DAMAGE_IDS.has(id)) {
      return {
        ...base,
        type: LIFESTEAL_IDS.has(id) ? 'lifesteal' : 'damage',
        min: id === 2822 ? Math.max(1, Math.round((min + max) / 2)) : min,
        max: id === 2822 ? Math.max(1, Math.round((min + max) / 2)) : max,
        bestElement: id === 2822,
      };
    }
    if (HEAL_IDS.has(id)) return { ...base, type: 'heal', min, max };
    if (HEAL_PERCENT_IDS.has(id)) return { ...base, type: 'healPercent', percent: effectAmount(effect) };
    if (HEAL_ON_DAMAGE_IDS.has(id)) return { ...base, type: 'healOnDamage', percent: effectAmount(effect) };
    if (TRANSFER_IDS.has(id)) return { ...base, type: 'transfer', percent: effectAmount(effect) };
    if (PUSH_IDS.has(id)) return { ...base, type: 'push', amount: effectAmount(effect) };
    if (ATTRACT_IDS.has(id)) return { ...base, type: 'attract', amount: effectAmount(effect) };
    if (TELEPORT_IDS.has(id)) return { ...base, type: 'teleport' };
    if (SWAP_IDS.has(id)) return { ...base, type: 'swap' };
    if (ADVANCE_IDS.has(id)) return { ...base, type: 'advance', amount: effectAmount(effect) };
    if (SHIELD_IDS.has(id)) return { ...base, type: 'shield', amount: Math.max(1, effectAmount(effect)) };
    if (SUMMON_IDS.has(id) || /invoque|invocation/i.test(String(effect?.description || ''))) {
      const summonMatch = String(effect?.description || '').match(/invoue\s+(?:un|une|le|la|les|l['’])?\s*([A-Za-zÀ-ÿ0-9'’ -]{2,40})/i);
      const summonName = summonMatch ? summonMatch[1].replace(/\s+(?:pendant|pour|qui|avec|dans|sur|et|ou)\b.*$/i, '').trim() : null;
      return {
        ...base,
        type: 'summon',
        amount: 1,
        summonName,
      };
    }
    if (VITALITY_PERCENT_IDS.has(id)) return { ...base, type: 'buff', stat: 'vitalitePercent', label: 'Vitalité', amount: effectAmount(effect) };
    const stat = STAT_EFFECTS[id];
    if (stat) {
      return {
        ...base,
        type: stat.negative ? 'debuff' : 'buff',
        stat: stat.stat,
        label: stat.label,
        amount: Math.max(1, effectAmount(effect)),
      };
    }
    if (id === 950) return { ...base, type: 'state', state: Number(effect?.value) || 0 };
    return { ...base, type: 'special' };
  }

  function mapSpell(spell) {
    const levels = (spell?.levels || []).filter(
      (level) => Number.isFinite(Number(level?.apCost)) && Number.isFinite(Number(level?.range)),
    );
    if (!levels.length) {
      console.warn('[Simulateur Dofus] Sort sans niveau exploitable, repli local :', spell?.name);
      return null;
    }

    const level = levels[levels.length - 1];
    const normalEffects = (level.effects || []).map(mapEffect);
    const criticalEffects = (level.criticalEffects || []).map(mapEffect);
    const damageEffects = normalEffects.filter((effect) => effect.type === 'damage' || effect.type === 'lifesteal');
    const criticalDamageEffects = criticalEffects.filter((effect) => effect.type === 'damage' || effect.type === 'lifesteal');
    const best = damageEffects.sort((left, right) => right.min + right.max - (left.min + left.max))[0] || null;
    const bestCritical = criticalDamageEffects.sort((left, right) => right.min + right.max - (left.min + left.max))[0] || null;
    const firstHeal = normalEffects.find((effect) => effect.type === 'heal' || effect.type === 'healPercent');
    const zones = [...(level.effects || []), ...(level.criticalEffects || [])].map((effect) => zoneFromDescr(effect.zoneDescr));
    const zone = zones.sort((left, right) => (right.aoeRadius || 0) - (left.aoeRadius || 0))[0] || { aoeShape: 'single', aoeRadius: 0 };

    const rawMinRange = Math.max(0, Number(level.minRange) || 0);
    const rawMaxRange = Math.max(rawMinRange, Number(level.range) || rawMinRange);
    const minRange = Math.max(0, rawMinRange);
    const maxRange = Math.max(minRange, rawMaxRange);
    const element = best?.element || firstHeal?.element || 'neutre';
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
      maxCastPerTurn: Math.max(0, Number(level.maxCastPerTurn) || 0),
      maxCastPerTarget: Math.max(0, Number(level.maxCastPerTarget) || 0),
      maxGlobalCastPerTurn: Math.max(0, Number(level.maxGlobalCastPerTurn) || 0),
      maxGlobalCastPerTarget: Math.max(0, Number(level.maxGlobalCastPerTarget) || 0),
      minCastInterval: Math.max(0, Number(level.minCastInterval) || 0),
      initialCooldown: Math.max(0, Number(level.initialCooldown) || 0),
      globalCooldown: Math.max(0, Number(level.globalCooldown) || 0),
      needFreeCell: !!level.needFreeCell,
      needTakenCell: !!level.needTakenCell,
      needVisibleEntity: !!level.needVisibleEntity,
      castInDiagonal: !!level.castInDiagonal,
      aoeShape: zone.aoeShape,
      aoeRadius: zone.aoeRadius,
      element,
      baseDamage: best ? [best.min, best.max] : [0, 0],
      critDamage: bestCritical ? [bestCritical.min, bestCritical.max] : null,
      baseCrit: Math.max(0, Number(level.criticalHitProbability) || 0),
      vfxType: VFX[element] || 'explosion',
      icon,
      support: damageEffects.length === 0,
      effects: normalEffects,
      criticalEffects,
    };
  }

  function mapSpells(spells) {
    const byName = new Map();
    for (const spell of spells || []) {
      const mapped = mapSpell(spell);
      if (!mapped) continue;
      const previous = byName.get(mapped.name);
      const mappedScore = mapped.support ? -1 : mapped.baseDamage[0] + mapped.baseDamage[1];
      const previousScore = previous ? (previous.support ? -1 : previous.baseDamage[0] + previous.baseDamage[1]) : -2;
      if (!previous || mappedScore > previousScore) byName.set(mapped.name, mapped);
    }
    return [...byName.values()]
      .sort((left, right) => left.level - right.level || left.name.localeCompare(right.name, 'fr'));
  }

  function mergeWithLocalSpells(id, mapped) {
    const classDef = CATALOG.classes.find((entry) => entry.id === id);
    const byName = new Map((mapped || []).map((spell) => [spell.name, spell]));
    for (const spell of classDef?.spells || []) {
      const current = byName.get(spell.name);
      if (!current || (current.support && !spell.support)) byName.set(spell.name, { ...spell, fallback: true });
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
      if (!mapped.length) throw new Error('Aucun sort exploitable');
      const classDef = CATALOG.classes.find((entry) => entry.id === id);
      if (!classDef) return;
      classDef.spells = mergeWithLocalSpells(id, mapped);
      hydrated.add(id);
      if (typeof player === 'function' && player()?.classId === id) {
        if (window.__matrixDofusStats) setConfigDebug(id);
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
    const addedPa = statNumber(totals.pa, 6) - 6;
    const addedPm = statNumber(totals.pm, 3) - 3;
    return {
      ...base,
      vitalite: Math.max(1, statNumber(base.vitalite) + statNumber(totals.vitality)),
      pa: Math.max(1, statNumber(base.pa, 6) + addedPa),
      pm: Math.max(0, statNumber(base.pm, 3) + addedPm),
      portee: Math.max(0, statNumber(base.portee) + statNumber(totals.range)),
      critique: Math.max(0, statNumber(base.critique) + statNumber(totals.critical)),
      puissance: Math.max(0, statNumber(base.puissance) + statNumber(totals.power)),
      sagesse: Math.max(0, statNumber(base.sagesse) + statNumber(totals.wisdom)),
      force: Math.max(0, statNumber(base.force) + statNumber(totals.strength)),
      intelligence: Math.max(0, statNumber(base.intelligence) + statNumber(totals.intelligence)),
      chance: Math.max(0, statNumber(base.chance) + statNumber(totals.chance)),
      agilite: Math.max(0, statNumber(base.agilite) + statNumber(totals.agility)),
      initiative: Math.max(0, statNumber(base.initiative, 500) + statNumber(totals.initiative)),
      invocation: Math.max(1, statNumber(base.invocation, 1) + statNumber(totals.summons)),
      dmgNeutre: statNumber(base.dmgNeutre) + flatDamage + statNumber(totals.neutralDamage),
      dmgTerre: statNumber(base.dmgTerre) + flatDamage + statNumber(totals.earthDamage),
      dmgFeu: statNumber(base.dmgFeu) + flatDamage + statNumber(totals.fireDamage),
      dmgEau: statNumber(base.dmgEau) + flatDamage + statNumber(totals.waterDamage),
      dmgAir: statNumber(base.dmgAir) + flatDamage + statNumber(totals.airDamage),
      dmgCritiques: statNumber(base.dmgCritiques) + statNumber(totals.criticalDamage),
      dmgSortsPct: statNumber(base.dmgSortsPct) + statNumber(totals.dmgSortsPct),
      dmgMeleePct: statNumber(base.dmgMeleePct) + statNumber(totals.dmgMeleePct),
      dmgDistancePct: statNumber(base.dmgDistancePct) + statNumber(totals.dmgDistancePct),
      dmgPoussee: statNumber(base.dmgPoussee) + statNumber(totals.dmgPoussee),
      soins: statNumber(base.soins) + statNumber(totals.soins),
      tacle: statNumber(base.tacle) + statNumber(totals.tacle),
      fuite: statNumber(base.fuite) + statNumber(totals.fuite),
      retraitPa: statNumber(base.retraitPa) + statNumber(totals.retraitPa),
      retraitPm: statNumber(base.retraitPm) + statNumber(totals.retraitPm),
      esquivePa: statNumber(base.esquivePa) + statNumber(totals.esquivePa),
      esquivePm: statNumber(base.esquivePm) + statNumber(totals.esquivePm),
      resPctNeutre: statNumber(base.resPctNeutre) + statNumber(totals.neutralPercent),
      resPctTerre: statNumber(base.resPctTerre) + statNumber(totals.earthPercent),
      resPctFeu: statNumber(base.resPctFeu) + statNumber(totals.firePercent),
      resPctEau: statNumber(base.resPctEau) + statNumber(totals.waterPercent),
      resPctAir: statNumber(base.resPctAir) + statNumber(totals.airPercent),
      resNeutre: statNumber(base.resNeutre) + statNumber(totals.neutralResistance),
      resTerre: statNumber(base.resTerre) + statNumber(totals.earthResistance),
      resFeu: statNumber(base.resFeu) + statNumber(totals.fireResistance),
      resEau: statNumber(base.resEau) + statNumber(totals.waterResistance),
      resAir: statNumber(base.resAir) + statNumber(totals.airResistance),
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
      const breedId = BREED_IDS[classDef.id];
      const spriteUrl = window.__matrixDofusSprite || (breedId
        ? `https://static.ankama.com/dofus/ng/modules/mmorpg/encyclopedia/unity/breeds/assets/breeds/sprite${breedId}.png`
        : null);
      return makeEntity('player', {
        id: 'player',
        name: classDef.name,
        classId: classDef.id,
        col,
        row,
        color: classDef.color,
        spriteUrl,
        spriteCrop: window.__matrixDofusSpriteCrop || 'left',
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
      return;
    }
    try {
      window.close();
    } catch {
      /* la fermeture est bloquée par le navigateur */
    }
    window.setTimeout(() => {
      window.location.assign('/dofus?tab=simulation');
    }, 80);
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

  function setConfigDebug(id) {
    if (!window.__matrixDofusStats) return;
    const classDef = cdef(id);
    const stats = window.__matrixDofusStats;
    const items = Array.isArray(window.__matrixDofusItems) ? window.__matrixDofusItems.filter(Boolean).length : 0;
    const spells = classDef?.spells?.length || 0;
    const summary = { classe: classDef.name, equipements: items, pv: stats.vitalite, pa: stats.pa, pm: stats.pm, po: stats.portee, sorts: spells };
    window.__matrixDofusDebug = summary;
    console.info('[Simulateur Dofus] Liaison configurée', summary);
    let el = document.getElementById('matrix-dofus-debug');
    if (!el) {
      el = document.createElement('div');
      el.id = 'matrix-dofus-debug';
      document.body.appendChild(el);
    }
    el.style.cssText = 'position:fixed;top:52px;left:16px;z-index:45;max-width:calc(100vw - 32px);padding:5px 10px;border:1px solid rgba(217,119,6,.65);border-radius:8px;background:rgba(24,24,27,.94);color:#f4f4f5;font:11px/1.5 system-ui,sans-serif;pointer-events:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;box-shadow:0 2px 10px rgba(0,0,0,.35)';
    el.textContent = `⚙ ${classDef.name} · ${items} équip. · ${stats.vitalite} PV · ${stats.pa} PA · ${stats.pm} PM · ${stats.portee} PO · ${spells} sorts`;
    el.title = `Classe ${classDef.name} · ${items} équipements · ${stats.vitalite} PV max · ${stats.pa} PA · ${stats.pm} PM · ${stats.portee} PO · ${spells} sorts chargés`;
  }

  function readStoredConfig() {
    try {
      const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function configSignature(config) {
    return JSON.stringify({
      breedId: config?.breedId,
      level: config?.level,
      hasSprite: Boolean(config?.spriteUrl),
      spriteCrop: config?.spriteCrop || null,
      totals: config?.totals || {},
      items: (config?.items || []).map((item) => [item?.slot, item?.id]),
      spells: (config?.spells || []).map((spell) => spell?.id),
    });
  }

  function applyConfig(config) {
    if (!config || typeof config !== 'object' || typeof hud === 'undefined' || !hud) return;
    const signature = configSignature(config);
    if (signature === lastConfigKey) return;
    lastConfigKey = signature;
    const id = classIdFromConfig(config);
    window.__matrixDofusSprite = config.spriteUrl || null;
    window.__matrixDofusSpriteCrop = config.spriteCrop || 'left';
    window.__matrixDofusStats = buildConfiguredStats(config, id);
    window.__matrixDofusItems = Array.isArray(config.items) ? config.items : [];
    classId = id;
    const configuredSpells = mapSpells(config.spells);
    const classDef = CATALOG.classes.find((entry) => entry.id === id);
    if (classDef && configuredSpells.length) {
      classDef.spells = mergeWithLocalSpells(id, configuredSpells);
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
    setConfigDebug(id);
    refresh();
  }

  let pendingConfig = null;
  let readyPosted = false;
  let lastConfigKey = null;
  let storedConfigLoaded = false;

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
      storedConfigLoaded = true;
      applyConfig(config);
    } else if (!storedConfigLoaded) {
      storedConfigLoaded = true;
      const storedConfig = readStoredConfig();
      if (storedConfig) applyConfig(storedConfig);
    }
    if (!readyPosted && window.parent && window.parent !== window) {
      readyPosted = true;
      window.parent.postMessage({ type: 'matrix:dofus-ready' }, window.location.origin);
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
