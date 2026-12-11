/* Moteur invocations / sorts — version 1
   Chargé après le moteur principal, avant l'enrichissement DofusDB. */
(() => {
  const spellStates = new Map();

  const normalize = (value) => String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  const SUMMON_PROFILES = [
    { keys: ['tofu'], icon: '🐤', color: '#facc15', hp: 900, pa: 4, pm: 4, range: 1, damage: [12, 18], element: 'air', vfxType: 'slash', initiative: 200 },
    { keys: ['crapaud'], icon: '🐸', color: '#4ade80', hp: 1600, pa: 5, pm: 2, range: 1, damage: [25, 35], element: 'terre', vfxType: 'slash', initiative: 100 },
    { keys: ['bouftou'], icon: '🐑', color: '#fbbf24', hp: 1800, pa: 5, pm: 3, range: 1, damage: [28, 38], element: 'terre', vfxType: 'slash', initiative: 90 },
    { keys: ['dragonnet', 'dragon'], icon: '🐉', color: '#f87171', hp: 1400, pa: 5, pm: 4, range: 2, damage: [30, 40], element: 'feu', vfxType: 'explosion', initiative: 150 },
    { keys: ['arbre'], icon: '🌳', color: '#22c55e', hp: 2200, pa: 4, pm: 0, range: 1, damage: [20, 30], element: 'terre', vfxType: 'slash', initiative: 60 },
    { keys: ['folle'], icon: '🎭', color: '#c084fc', hp: 1100, pa: 6, pm: 3, range: 3, damage: [20, 30], element: 'air', vfxType: 'shockwave', initiative: 140 },
    { keys: ['prespic'], icon: '🌵', color: '#84cc16', hp: 1000, pa: 4, pm: 3, range: 2, damage: [18, 24], element: 'terre', vfxType: 'slash', initiative: 120 },
    { keys: ['sanglier'], icon: '🐗', color: '#a16207', hp: 1700, pa: 5, pm: 3, range: 1, damage: [30, 40], element: 'terre', vfxType: 'slash', initiative: 80 },
    { keys: ['bwork'], icon: '👹', color: '#b91c1c', hp: 1500, pa: 5, pm: 3, range: 1, damage: [28, 36], element: 'feu', vfxType: 'slash', initiative: 100 },
    { keys: ['kwak'], icon: '🐦', color: '#38bdf8', hp: 1200, pa: 5, pm: 3, range: 2, damage: [22, 30], element: 'air', vfxType: 'slash', initiative: 130 },
    { keys: ['pandawa', 'panda'], icon: '🐼', color: '#e5e7eb', hp: 2000, pa: 5, pm: 3, range: 1, damage: [26, 34], element: 'eau', vfxType: 'slash', initiative: 90 },
    { keys: ['poupee', 'poupée'], icon: '🪆', color: '#f472b6', hp: 1100, pa: 5, pm: 2, range: 2, damage: [20, 28], element: 'neutre', vfxType: 'explosion', initiative: 110 },
    { keys: ['doudou'], icon: '🧸', color: '#f9a8d4', hp: 1300, pa: 4, pm: 3, range: 1, damage: [18, 26], element: 'neutre', vfxType: 'slash', initiative: 110 },
  ];

  function cleanSummonName(value) {
    let text = String(value || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    text = text.replace(/^.*?invoue\s+(?:un|une|le|la|les|l['’])?\s*/i, '');
    text = text.replace(/^invocation\s+(?:de|d['’])?\s*/i, '');
    text = text.replace(/\s+(?:pendant|pour|qui|avec|dans|sur|et|ou)\b.*$/i, '');
    return text || 'Invocation';
  }

  function summonProfile(value) {
    const name = cleanSummonName(value);
    const text = normalize(name);
    const found = SUMMON_PROFILES.find((profile) => profile.keys.some((key) => text.includes(key)));
    const base = {
      name,
      icon: '🐾',
      color: '#a78bfa',
      hp: 1200,
      pa: 6,
      pm: 3,
      range: 5,
      damage: [18, 26],
      element: 'neutre',
      vfxType: 'explosion',
      initiative: 120,
    };
    if (!found) return base;
    const { keys, ...profile } = found;
    return { ...base, ...profile, name };
  }

  function summonLimit(caster) {
    return Math.max(1, Math.trunc(Number(caster?.stats?.invocation) || 1));
  }

  function activeSummons(caster) {
    return (ents || []).filter((entity) => entity.alive && entity.kind === 'summon' && entity.ownerId === caster?.id);
  }

  function spellStateFor(caster, spell) {
    const key = `${caster?.id || 'caster'}:${spell?.id ?? spell?.name ?? 'spell'}`;
    let state = spellStates.get(key);
    if (!state) {
      state = { lastTurn: 0, turn: 0, casts: 0, targets: {}, cooldown: 0 };
      spellStates.set(key, state);
    }
    return state;
  }

  function spellCooldown(spell) {
    return Math.max(
      0,
      Number(spell?.minCastInterval) || 0,
      Number(spell?.globalCooldown) || 0,
      Number(spell?.initialCooldown) || 0,
    );
  }

  function spellMaxPerTurn(spell) {
    return Math.max(0, Number(spell?.maxCastPerTurn) || 0, Number(spell?.maxGlobalCastPerTurn) || 0);
  }

  function spellMaxPerTarget(spell) {
    return Math.max(0, Number(spell?.maxCastPerTarget) || 0, Number(spell?.maxGlobalCastPerTarget) || 0);
  }

  function applySpellEffectsV2(spell, effects, caster, targetCell, hitCells, isCrit, criticalEffect) {
    const primary = at(targetCell.col, targetCell.row, caster);
    const targets = hitCells.map((cell) => at(cell.col, cell.row, caster)).filter(Boolean);
    let totalDamage = 0;
    let healOnDamage = 0;
    let summoned = false;

    for (const effect of effects) {
      if (effect.type === 'damage' || effect.type === 'lifesteal') {
        if (!effect.min && !effect.max) {
          log(caster.name + ' lance ' + spell.name + ' (sort de soutien).', 'system');
          continue;
        }
        const list = (targets.length ? targets : (primary ? [primary] : []))
          .filter((target) => target.team !== caster.team && target.alive);
        if (!list.length) {
          log(spell.name + ' : aucune cible ennemie.', 'system');
          continue;
        }
        for (const target of list) {
          const element = effect.bestElement ? bestElementFor(caster.stats) : (effect.element || spell.element || 'neutre');
          const dmgSpell = { ...spell, baseDamage: [effect.min, effect.max], element, critDamage: null };
          const result = calculateSpellDamage(dmgSpell, caster.stats, target.stats, grid.manhattanDistance(caster, target), isCrit, criticalEffect);
          target.applyDamage(result.amount);
          target.receiveHit('-' + result.amount + (result.isCrit ? ' !' : ''), ELEMENT_COLOR[element] || ELEMENT_COLOR.neutre);
          dmgT.recordHit({ turn: mgr.turnNumber, casterName: caster.name, targetName: target.name, spellName: spell.name, amount: result.amount, element, isCrit: result.isCrit });
          log(target.name + ' perd ' + result.amount + ' PV' + (result.isCrit ? ' (critique)' : '') + '.', 'damage');
          if (!target.alive) log(target.name + ' est K.O.', 'system');
          totalDamage += result.amount;
          if (effect.type === 'lifesteal') {
            const healed = caster.heal(result.amount);
            if (healed > 0) {
              caster.receiveHit('+' + healed, '#6fbf5a');
              log(caster.name + ' récupère ' + healed + ' PV.', 'heal');
            }
          }
        }
        continue;
      }

      if (effect.type === 'healOnDamage') {
        healOnDamage += Number(effect.percent) || 0;
        continue;
      }

      if (effect.type === 'summon') {
        if (summoned) continue;
        const limit = summonLimit(caster);
        const active = activeSummons(caster).length;
        if (active >= limit) {
          log('Limite d’invocations atteinte (' + active + '/' + limit + ').', 'system');
          continue;
        }
        const spot = summonCell(targetCell, caster);
        if (!spot) {
          log(spell.name + ' : aucune case libre pour l’invocation.', 'system');
          continue;
        }
        const profile = summonProfile(effect.summonName || spell.name);
        const summon = makeEntity('summon', {
          id: 'summon' + (++summonSeq),
          name: profile.name,
          classId: 'summon',
          col: spot.col,
          row: spot.row,
          color: profile.color,
          stats: {
            ...ZERO,
            vitalite: profile.hp,
            pa: profile.pa,
            pm: profile.pm,
            portee: profile.range,
            puissance: 0,
            initiative: profile.initiative,
          },
        });
        summon.ownerId = caster.id;
        summon.icon = profile.icon;
        summon.profile = profile;
        summon.ring = profile.color;
        summon.summonSpell = spell.name;
        ents.push(summon);
        summoned = true;
        vfx.spawn({ type: 'explosion', col: spot.col, row: spot.row, screenPos: grid.gridToScreen(spot.col, spot.row), color: profile.color });
        log(caster.name + ' invoque ' + profile.name + ' en (' + spot.col + ', ' + spot.row + ').', 'system');
        refresh();
        continue;
      }

      if (effect.type === 'heal' || effect.type === 'healPercent' || effect.type === 'transfer') {
        const target = effectTarget(effect, caster, primary, spell);
        if (!target) {
          log(spell.name + ' : cible alliée requise pour le soin.', 'system');
          continue;
        }
        let amount = 0;
        if (effect.type === 'heal') {
          const element = effect.element || 'neutre';
          const stat = element === 'feu' ? caster.stats.intelligence : element === 'terre' ? caster.stats.force : element === 'eau' ? caster.stats.chance : element === 'air' ? caster.stats.agilite : caster.stats.intelligence;
          amount = Math.round(rollRange(effect.min, effect.max) * (1 + ((stat || 0) + (caster.stats.puissance || 0)) / 100) + (caster.stats.soins || 0));
        } else if (effect.type === 'healPercent') {
          amount = Math.round(target.maxHp * (Number(effect.percent) || 0) / 100);
        } else {
          amount = Math.round((primary?.maxHp || target.maxHp) * (Number(effect.percent) || 0) / 100);
        }
        const healed = target.heal(amount);
        if (healed > 0) {
          target.receiveHit('+' + healed, '#6fbf5a');
          log(caster.name + ' soigne ' + target.name + ' de ' + healed + ' PV.', 'heal');
        }
        continue;
      }

      if (effect.type === 'push' || effect.type === 'attract') {
        const list = (targets.length ? targets : (primary ? [primary] : []))
          .filter((target) => target.team !== caster.team && target.alive);
        for (const target of list) {
          const moved = moveEntity(target, caster, Number(effect.amount) || 0, effect.type === 'attract');
          if (moved > 0) log(target.name + ' est ' + (effect.type === 'attract' ? 'attiré' : 'repoussé') + ' de ' + moved + ' case(s).', 'system');
        }
        continue;
      }

      if (effect.type === 'teleport') {
        const spot = { col: targetCell.col, row: targetCell.row };
        if (grid.isWalkable(spot.col, spot.row) && !at(spot.col, spot.row, caster) && !P(spot.col, spot.row)) {
          caster.col = spot.col;
          caster.row = spot.row;
          log(caster.name + ' se téléporte.', 'system');
        } else {
          log(spell.name + ' : case de téléportation invalide.', 'system');
        }
        continue;
      }

      if (effect.type === 'swap') {
        if (primary) {
          const from = { col: caster.col, row: caster.row };
          caster.col = primary.col;
          caster.row = primary.row;
          primary.col = from.col;
          primary.row = from.row;
          log(caster.name + ' et ' + primary.name + ' échangent leurs positions.', 'system');
        }
        continue;
      }

      if (effect.type === 'advance') {
        const moved = moveEntity(caster, targetCell, Number(effect.amount) || 0, true);
        if (moved > 0) log(caster.name + ' avance de ' + moved + ' case(s).', 'system');
        continue;
      }

      if (effect.type === 'shield') {
        const target = effectTarget(effect, caster, primary, spell);
        if (!target) {
          log(spell.name + ' : cible alliée requise pour le bouclier.', 'system');
          continue;
        }
        target.shield = (target.shield || 0) + (Number(effect.amount) || 0);
        log(target.name + ' gagne un bouclier de ' + (Number(effect.amount) || 0) + '.', 'system');
        continue;
      }

      if (effect.type === 'buff' || effect.type === 'debuff') {
        const target = effectTarget(effect, caster, primary, spell);
        if (!target) {
          log(spell.name + ' : cible alliée requise pour ' + (effect.label || effect.stat) + '.', 'system');
          continue;
        }
        const signed = (effect.type === 'debuff' ? -1 : 1) * (Number(effect.amount) || 0);
        applyStatChange(target, effect.stat, signed);
        log(target.name + ' ' + (signed >= 0 ? 'gagne' : 'perd') + ' ' + Math.abs(signed) + ' ' + (effect.label || effect.stat) + '.', 'system');
        continue;
      }

      if (effect.type === 'state') {
        const target = effectTarget(effect, caster, primary, spell) || caster;
        log(target.name + ' reçoit l’état ' + (effect.state || '') + '.', 'system');
        continue;
      }

      if (effect.type === 'special') log(spell.name + ' : ' + (effect.description || 'effet') + '.', 'system');
    }

    if (healOnDamage > 0 && totalDamage > 0) {
      const healed = caster.heal(Math.round(totalDamage * healOnDamage / 100));
      if (healed > 0) {
        caster.receiveHit('+' + healed, '#6fbf5a');
        log(caster.name + ' récupère ' + healed + ' PV.', 'heal');
      }
    }
    return totalDamage;
  }

  function castV2(target) {
    const caster = player();
    const spell = armed;
    if (!caster || !spell || !target) return;
    const check = canCastSpell(spell, caster, target, caster.ap, grid, new Set(), caster.stats.portee || 0);
    if (!check.ok) {
      log(spell.name + ' : ' + check.reason + '.', 'system');
      refresh();
      return;
    }

    const allEffects = [...(spell.effects || []), ...(spell.criticalEffects || [])];
    const hasSummon = allEffects.some((effect) => effect.type === 'summon');
    if (hasSummon) {
      const limit = summonLimit(caster);
      const active = activeSummons(caster).length;
      if (active >= limit) {
        log('Limite d’invocations atteinte (' + active + '/' + limit + ').', 'system');
        refresh();
        return;
      }
      if (!summonCell(target, caster)) {
        log(spell.name + ' : aucune case libre pour l’invocation.', 'system');
        refresh();
        return;
      }
    }

    const state = spellStateFor(caster, spell);
    const turn = mgr.turnNumber;
    const cooldown = spellCooldown(spell);
    const lastTurn = Number(state.lastTurn) || 0;
    if (cooldown > 0) {
      const remaining = cooldown - (turn - lastTurn);
      if (remaining > 0) {
        log(spell.name + ' : recharge encore ' + remaining + ' tour(s).', 'system');
        refresh();
        return;
      }
    }
    const maxPerTurn = spellMaxPerTurn(spell);
    const casts = state.turn === turn ? (state.casts || 0) : 0;
    if (maxPerTurn > 0 && casts >= maxPerTurn) {
      log(spell.name + ' : maximum de ' + maxPerTurn + ' lancer(s) par tour atteint.', 'system');
      refresh();
      return;
    }
    const maxPerTarget = spellMaxPerTarget(spell);
    const targetKey = target.col + ',' + target.row;
    const targetCounts = state.turn === turn ? (state.targets || {}) : {};
    const targetCasts = Number(targetCounts[targetKey]) || 0;
    if (maxPerTarget > 0 && targetCasts >= maxPerTarget) {
      log(spell.name + ' : maximum de ' + maxPerTarget + ' lancer(s) sur cette cible ce tour.', 'system');
      refresh();
      return;
    }

    state.turn = turn;
    state.casts = casts + 1;
    state.targets = { ...targetCounts, [targetKey]: targetCasts + 1 };
    state.lastTurn = turn;
    state.cooldown = cooldown;

    caster.ap -= spell.apCost;
    busy = true;
    const hit = getAffectedCells(spell, caster, target, grid);
    const baseCrit = Number.isFinite(Number(spell.baseCrit)) ? Number(spell.baseCrit) : 10;
    const critRate = Math.min(1, Math.max(0, (baseCrit + (caster.stats.critique || 0)) / 100));
    const isCrit = Math.random() < critRate;
    const useCritical = isCrit && Array.isArray(spell.criticalEffects) && spell.criticalEffects.length > 0;
    const effects = useCritical
      ? spell.criticalEffects
      : (Array.isArray(spell.effects) && spell.effects.length
        ? spell.effects
        : [{ type: 'damage', element: spell.element, min: spell.baseDamage?.[0] || 0, max: spell.baseDamage?.[1] || 0 }]);

    log(caster.name + ' lance ' + spell.name + (isCrit ? ' (critique)' : '') + '.');
    armed = null;
    if (hud) hud.selectedSpellId = null;
    caster.triggerCast(target, grid, () => {
      hit.forEach((cell) => vfx.spawn({ type: spell.vfxType, col: cell.col, row: cell.row, screenPos: grid.gridToScreen(cell.col, cell.row), color: ELEMENT_COLOR[spell.element] }));
      applySpellEffectsV2(spell, effects, caster, target, hit, isCrit, useCritical);
      setTimeout(() => { busy = false; checkEnd(); refresh(); }, 300);
      refresh();
    });
    refresh();
  }

  function summonTurnV2(summon) {
    const finish = () => {
      refresh();
      setTimeout(() => {
        if (phase !== 'combat') return;
        checkEnd();
        if (phase === 'combat') advanceV2();
      }, 450);
    };
    if (!summon || !summon.alive) {
      finish();
      return;
    }
    const enemies = ents.filter((entity) => entity.alive && entity.team === 'enemy');
    if (!enemies.length) {
      log(summon.name + ' passe son tour.', 'system');
      finish();
      return;
    }
    const target = enemies
      .slice()
      .sort((left, right) => grid.manhattanDistance(summon, left) - grid.manhattanDistance(summon, right) || left.hp - right.hp)[0];
    const profile = summon.profile || summonProfile(summon.name);
    const range = Math.max(1, Number(summon.stats.portee) || profile.range || 1);
    const inRange = (cell) => {
      const distance = grid.manhattanDistance(cell, target);
      return distance >= 1 && distance <= range && grid.hasLineOfSight(cell, target, occ(summon));
    };
    const attack = () => {
      if (!target.alive) {
        finish();
        return;
      }
      const distance = grid.manhattanDistance(summon, target);
      if (distance < 1 || distance > range || !grid.hasLineOfSight(summon, target, occ(summon))) {
        log(summon.name + ' n’a pas de cible à portée.', 'system');
        finish();
        return;
      }
      const result = calculateSpellDamage(
        { baseDamage: profile.damage, element: profile.element, baseCrit: 0 },
        summon.stats,
        target.stats,
        distance,
        false,
        false,
      );
      target.applyDamage(result.amount);
      target.receiveHit('-' + result.amount, ELEMENT_COLOR[profile.element] || ELEMENT_COLOR.neutre);
      summon.ap = Math.max(0, (summon.ap || 0) - 3);
      vfx.spawn({ type: profile.vfxType, col: target.col, row: target.row, screenPos: grid.gridToScreen(target.col, target.row), color: ELEMENT_COLOR[profile.element] || profile.color });
      log(summon.name + ' attaque ' + target.name + ' et inflige ' + result.amount + ' PV.', 'damage');
      if (dmgT) dmgT.recordHit({ turn: mgr.turnNumber, casterName: summon.name, targetName: target.name, spellName: 'Attaque de ' + summon.name, amount: result.amount, element: profile.element, isCrit: false });
      if (!target.alive) log(target.name + ' est K.O.', 'system');
      finish();
    };

    if (inRange(summon)) {
      attack();
      return;
    }

    const reachable = getReachableCells(grid, summon, summon.mp, occ(summon));
    const cells = [{ col: summon.col, row: summon.row, steps: 0 }, ...reachable];
    const attackCell = cells
      .filter((cell) => cell.steps > 0 && inRange(cell))
      .sort((left, right) => left.steps - right.steps)[0] || null;
    const moveTarget = attackCell || cells
      .filter((cell) => cell.steps > 0)
      .sort((left, right) => grid.manhattanDistance(left, target) - grid.manhattanDistance(right, target) || left.steps - right.steps)[0] || null;

    if (!moveTarget) {
      log(summon.name + ' ne peut pas se déplacer vers ' + target.name + '.', 'system');
      finish();
      return;
    }
    const path = findPath(grid, summon, moveTarget, summon.mp, occ(summon));
    if (!path.length) {
      log(summon.name + ' ne trouve pas de chemin vers ' + target.name + '.', 'system');
      finish();
      return;
    }
    summon.mp -= path.length;
    summon.moveAlong(path, grid);
    log(summon.name + ' se déplace de ' + path.length + ' case(s) vers ' + target.name + '.', 'system');
    refresh();

    const timer = setInterval(() => {
      if (summon.state !== 'idle') return;
      clearInterval(timer);
      if (!summon.alive || phase !== 'combat') {
        finish();
        return;
      }
      if (inRange(summon)) {
        attack();
      } else {
        log(summon.name + ' n’a pas de cible à portée.', 'system');
        finish();
      }
    }, 60);
  }

  function advanceV2() {
    const next = mgr.nextTurn();
    if (!next) {
      refresh();
      return;
    }
    if (next === player()) {
      dmgT.onNewTurn(mgr.turnNumber);
      log('À toi de jouer — tour ' + mgr.turnNumber + '.');
      refresh();
      return;
    }
    refresh();
    setTimeout(() => {
      if (phase !== 'combat') return;
      if (next.kind === 'summon') {
        summonTurnV2(next);
        return;
      }
      log(next.name + ' passe son tour.');
      advanceV2();
    }, 550);
  }

  const originalStartFight = startFight;
  const originalInit = init;
  const originalChangeClass = changeClass;
  const originalHudUpdateAll = TacticalHudController.prototype.updateAll;

  window.cast = castV2;
  window.advance = advanceV2;
  window.summonTurn = summonTurnV2;
  window.applySpellEffects = applySpellEffectsV2;
  window.startFight = function startFightV2() {
    spellStates.clear();
    originalStartFight();
  };
  window.init = function initV2() {
    spellStates.clear();
    originalInit();
  };
  window.changeClass = function changeClassV2(id) {
    spellStates.clear();
    originalChangeClass(id);
  };
  if (hud) hud.onSelectClass = (id) => window.changeClass(id);

  TacticalHudController.prototype.updateAll = function updateAllV2(args) {
    originalHudUpdateAll.call(this, args);
    const entity = args?.entity;
    if (!entity) return;
    const turn = args?.turnManager?.turnNumber || 1;
    const spells = this.classesCatalog.flatMap((classDef) => classDef.spells || []);
    this.root.querySelectorAll('.tac-spell-slot[data-spell-id]').forEach((slot) => {
      const spell = spells.find((value) => String(value.id) === slot.dataset.spellId);
      if (!spell) return;
      const state = spellStateFor(entity, spell);
      const cooldown = spellCooldown(spell);
      const lastTurn = Number(state.lastTurn) || 0;
      const remaining = cooldown > 0 ? Math.max(0, cooldown - (turn - lastTurn)) : 0;
      const maxPerTurn = spellMaxPerTurn(spell);
      const casts = state.turn === turn ? (state.casts || 0) : 0;
      const maxPerTarget = spellMaxPerTarget(spell);
      const limitReached = maxPerTurn > 0 && casts >= maxPerTurn;
      slot.classList.toggle('on-cooldown', remaining > 0);
      slot.classList.toggle('limit-reached', limitReached);
      if (remaining > 0) {
        slot.dataset.cooldown = String(remaining);
        const badge = document.createElement('span');
        badge.className = 'tac-spell-cd';
        badge.textContent = remaining;
        slot.appendChild(badge);
      }
      if (limitReached) {
        const badge = document.createElement('span');
        badge.className = 'tac-spell-limit';
        badge.textContent = casts + '/' + maxPerTurn;
        slot.appendChild(badge);
      }
      const bits = [slot.title];
      if (remaining > 0) bits.push('Recharge : ' + remaining + ' tour(s)');
      if (maxPerTurn > 0) bits.push('Lancers ce tour : ' + casts + '/' + maxPerTurn);
      if (maxPerTarget > 0) bits.push('Par cible : max ' + maxPerTarget);
      slot.title = bits.join(' · ');
    });
  };

  if (!document.getElementById('dofus-summon-styles')) {
    const style = document.createElement('style');
    style.id = 'dofus-summon-styles';
    style.textContent = `
      .tac-spell-slot.on-cooldown { filter: grayscale(.55); opacity: .62; }
      .tac-spell-slot.limit-reached { border-color: rgba(248,113,113,.65); }
      .tac-spell-slot .tac-spell-cd { position: absolute; top: 1px; left: 3px; font-size: 9px; font-weight: 800; color: #fbbf24; text-shadow: 0 1px 2px #000; pointer-events: none; }
      .tac-spell-slot .tac-spell-limit { position: absolute; bottom: 1px; left: 3px; font-size: 8px; font-weight: 800; color: #f87171; text-shadow: 0 1px 2px #000; pointer-events: none; }
    `;
    document.head.appendChild(style);
  }

  window.__matrixSummonEngine = { summonLimit, activeSummons, spellStateFor, spellCooldown, spellMaxPerTurn, spellMaxPerTarget };
})();
