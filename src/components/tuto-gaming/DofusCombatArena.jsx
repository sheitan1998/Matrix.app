import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Crosshair, Info, Minus, Plus, RotateCcw, Settings2, Trophy, X } from 'lucide-react';
import DofusIsoBoard from '@/components/tuto-gaming/DofusIsoBoard';
import DofusCombatHud from '@/components/tuto-gaming/DofusCombatHud';
import DofusPoutchSettings from '@/components/tuto-gaming/DofusPoutchSettings';
import DofusGridCalibration from '@/components/tuto-gaming/DofusGridCalibration';
import { DEFAULT_GRID_CALIBRATION, readGridCalibration, saveGridCalibration } from '@/components/tuto-gaming/dofusGridCalibration';
import {
  DEFAULT_PLAYER_POS,
  PLAYER_ZONE,
  POUTCH_ZONE,
  POOL_CELLS,
  actionRanges,
  appliedDamage,
  buildAllies,
  buildPoutchs,
  buildSpellActions,
  buildWeaponAction,
  cellKey,
  cellsInRange,
  defaultPoutchConfigs,
  distance,
  formatNumber,
  reachableCells,
  resizeConfigs,
  shortestPath,
} from '@/components/tuto-gaming/dofusCombat';

export default function DofusCombatArena({ breed, level, equipment, totals, spells = [], spellsLoading, spellsError, avatar, onBack, onExit }) {
  const maxAp = Math.max(1, Number(totals?.pa) || 6);
  const maxPm = Math.max(0, Number(totals?.pm) || 3);
  const weaponAction = useMemo(() => buildWeaponAction(equipment?.weapon || null, totals), [equipment, totals]);
  const spellActions = useMemo(() => buildSpellActions(spells, level, totals), [spells, level, totals]);
  const actions = useMemo(() => [weaponAction, ...spellActions].filter(Boolean), [weaponAction, spellActions]);

  const [count, setCount] = useState(1);
  const [configs, setConfigs] = useState(() => defaultPoutchConfigs(1));
  const [poutchs, setPoutchs] = useState(() => buildPoutchs(defaultPoutchConfigs(1)));
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [turn, setTurn] = useState(1);
  const [ap, setAp] = useState(maxAp);
  const [pm, setPm] = useState(maxPm);
  const [playerPos, setPlayerPos] = useState(DEFAULT_PLAYER_POS);
  const [moving, setMoving] = useState(false);
  const [movingPos, setMovingPos] = useState(null);
  const [allyCount, setAllyCount] = useState(0);
  const [allies, setAllies] = useState([]);
  const [selectedEntity, setSelectedEntity] = useState('player');
  const [activePoutch, setActivePoutch] = useState(0);
  const [mode, setMode] = useState('move');
  const [selectedActionId, setSelectedActionId] = useState(null);
  const [criticalMode, setCriticalMode] = useState('normal');
  const [rollMode, setRollMode] = useState('average');
  const [attackType, setAttackType] = useState('distance');
  const [log, setLog] = useState([]);
  const [turnDamage, setTurnDamage] = useState(0);
  const [totalDamage, setTotalDamage] = useState(0);
  const [message, setMessage] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [showCalibration, setShowCalibration] = useState(false);
  const [calibration, setCalibration] = useState(readGridCalibration);
  const [floating, setFloating] = useState({});
  const [hoverCell, setHoverCell] = useState(null);
  const [sceneSize, setSceneSize] = useState({ width: 0, height: 0 });
  const sceneRef = useRef(null);
  const timerRef = useRef(null);

  const updateCalibration = useCallback((next) => {
    setCalibration(next);
    saveGridCalibration(next);
  }, []);

  const clearMove = useCallback(() => {
    clearTimeout(timerRef.current);
    setMoving(false);
    setMovingPos(null);
  }, []);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  useEffect(() => {
    if (!started) {
      setAp(maxAp);
      setPm(maxPm);
    }
  }, [maxAp, maxPm, started]);

  useEffect(() => {
    const element = sceneRef.current;
    if (!element) return undefined;
    const update = () => {
      const rect = element.getBoundingClientRect();
      setSceneSize({ width: rect.width, height: rect.height });
    };
    update();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
    observer?.observe(element);
    window.addEventListener('resize', update);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  const selectedAction = actions.find((action) => action.id === selectedActionId) || null;
  const alivePoutchs = poutchs.filter((poutch) => poutch.hp > 0);
  const targetPoutch = poutchs[activePoutch]?.hp > 0 ? poutchs[activePoutch] : alivePoutchs[0] || null;
  const targetIndex = targetPoutch ? poutchs.indexOf(targetPoutch) : -1;
  const selectedRanges = selectedAction && targetPoutch ? actionRanges(selectedAction, totals, targetPoutch, attackType) : null;

  const selectedAlly = allies.find((ally) => ally.id === selectedEntity);
  const selectedPos = selectedEntity === 'player' ? movingPos || playerPos : selectedAlly?.pos || playerPos;

  const blockedCells = useMemo(() => {
    const blocked = new Set();
    poutchs.forEach((poutch) => blocked.add(cellKey(poutch.pos.row, poutch.pos.col)));
    allies.forEach((ally) => {
      if (ally.id !== selectedEntity) blocked.add(cellKey(ally.pos.row, ally.pos.col));
    });
    if (selectedEntity !== 'player' && playerPos) blocked.add(cellKey(playerPos.row, playerPos.col));
    return blocked;
  }, [poutchs, allies, selectedEntity, playerPos]);

  const reachableMap = useMemo(() => {
    if (!started || finished || mode !== 'move' || moving) return new Map();
    return reachableCells(selectedPos, pm, blockedCells);
  }, [started, finished, mode, moving, selectedPos, pm, blockedCells]);

  const reachable = useMemo(() => new Set(reachableMap.keys()), [reachableMap]);

  const hoverPath = useMemo(() => {
    if (!started || finished || mode !== 'move' || !hoverCell || moving) return [];
    const key = cellKey(hoverCell.row, hoverCell.col);
    if (!reachableMap.has(key)) return [];
    if (selectedPos.row === hoverCell.row && selectedPos.col === hoverCell.col) return [];
    return shortestPath(selectedPos, hoverCell, blockedCells);
  }, [started, finished, mode, hoverCell, moving, reachableMap, selectedPos, blockedCells]);

  const rangeSet = useMemo(() => {
    if (!started || finished || mode !== 'cast' || !selectedAction) return new Set();
    return cellsInRange(playerPos, selectedAction.minRange, selectedAction.range);
  }, [started, finished, mode, selectedAction, playerPos]);

  const addLog = useCallback((text, kind = 'system') => {
    setLog((previous) => [...previous.slice(-39), { id: `${Date.now()}-${Math.random()}`, turn, text, kind }]);
  }, [turn]);

  const startPlayerRun = useCallback((steps) => {
    if (!steps.length) return;
    clearTimeout(timerRef.current);
    setMoving(true);
    let index = 0;
    const advance = () => {
      setMovingPos(steps[index]);
      index += 1;
      if (index < steps.length) {
        timerRef.current = setTimeout(advance, 165);
      } else {
        timerRef.current = setTimeout(() => {
          setPlayerPos(steps[steps.length - 1]);
          setMovingPos(null);
          setMoving(false);
        }, 175);
      }
    };
    advance();
  }, []);

  const resetCombat = useCallback((nextConfigs) => {
    clearMove();
    const nextPoutchs = buildPoutchs(nextConfigs);
    setPoutchs(nextPoutchs);
    setAllies(buildAllies(allyCount, DEFAULT_PLAYER_POS, nextPoutchs));
    setStarted(false);
    setFinished(false);
    setTurn(1);
    setAp(maxAp);
    setPm(maxPm);
    setPlayerPos(DEFAULT_PLAYER_POS);
    setSelectedEntity('player');
    setActivePoutch(0);
    setMode('move');
    setSelectedActionId(null);
    setLog([]);
    setTurnDamage(0);
    setTotalDamage(0);
    setMessage('');
    setFloating({});
    setHoverCell(null);
  }, [maxAp, maxPm, allyCount, clearMove]);

  function startCombat() {
    clearMove();
    setStarted(true);
    setFinished(false);
    setTurn(1);
    setAp(maxAp);
    setPm(maxPm);
    setSelectedEntity('player');
    setMode('move');
    setSelectedActionId(null);
    setTurnDamage(0);
    setTotalDamage(0);
    setFloating({});
    setHoverCell(null);
    setLog([{ id: `${Date.now()}-start`, turn: 1, text: 'Combat lancé — Tour 1.', kind: 'system' }]);
    setMessage('');
  }

  function restart() {
    resetCombat(configs);
  }

  function changeCount(value) {
    const nextCount = Math.max(1, Math.min(4, Number(value) || 1));
    const nextConfigs = resizeConfigs(configs, nextCount);
    setCount(nextCount);
    setConfigs(nextConfigs);
    resetCombat(nextConfigs);
    setMessage('Nombre de Poutchs modifié : la simulation est réinitialisée.');
  }

  function changeAllyCount(value) {
    const nextCount = Math.max(0, Math.min(3, Number(value) || 0));
    const nextAllies = buildAllies(nextCount, playerPos, poutchs, allies);
    setAllyCount(nextCount);
    setAllies(nextAllies);
    if (selectedEntity !== 'player' && !nextAllies.some((ally) => ally.id === selectedEntity)) {
      setSelectedEntity('player');
    }
    setHoverCell(null);
    setMessage('');
  }

  function updateConfig(index, patch) {
    setConfigs((previous) => previous.map((config, configIndex) => (configIndex === index ? { ...config, ...patch } : config)));
    setPoutchs((previous) => previous.map((poutch, poutchIndex) => {
      if (poutchIndex !== index) return poutch;
      const next = { ...poutch };
      if (patch.hp !== undefined) {
        const nextMax = Math.max(1, Number(patch.hp) || 1);
        next.maxHp = nextMax;
        next.hp = started ? Math.min(next.hp, nextMax) : nextMax;
      }
      if (patch.resistance) next.resistance = patch.resistance;
      return next;
    }));
  }

  function handleEntityClick(id) {
    setSelectedEntity(id);
    setMode('move');
    setSelectedActionId(null);
    setHoverCell(null);
    setMessage('');
  }

  function handlePoutchClick(index) {
    if (poutchs[index]?.hp <= 0) {
      setMessage('Ce Poutch est déjà vaincu.');
      return;
    }
    setActivePoutch(index);
    setMessage('');
    if (started && !finished && mode === 'cast' && selectedAction) {
      setSelectedEntity('player');
      cast(selectedAction, index);
    }
  }

  function cast(action, targetPoutchIndex) {
    if (moving) return;
    const target = poutchs[targetPoutchIndex];
    if (!target || target.hp <= 0) {
      setMessage('Ce Poutch est déjà vaincu.');
      return;
    }
    if (action.apCost > ap) {
      setMessage('PA insuffisants pour lancer cette action.');
      return;
    }
    const targetDistance = distance(playerPos, target.pos);
    if (targetDistance < action.minRange || targetDistance > action.range) {
      setMessage(`Cible hors de portée (${action.minRange}–${action.range}).`);
      return;
    }
    const ranges = actionRanges(action, totals, target, attackType);
    const applied = appliedDamage(ranges, criticalMode, rollMode);
    const critical = criticalMode === 'critical';
    const nextHp = Math.max(0, target.hp - applied);
    setAp((value) => Math.max(0, value - action.apCost));
    setPoutchs((previous) => previous.map((poutch, index) => (index === targetPoutchIndex ? { ...poutch, hp: nextHp } : poutch)));
    setTurnDamage((value) => value + applied);
    setTotalDamage((value) => value + applied);
    setFloating((previous) => ({ ...previous, [target.id]: { amount: applied, critical, key: Date.now() } }));
    addLog(`${action.name} → ${target.name} : ${formatNumber(applied)} dégâts${critical ? ' critiques' : ''} (${action.apCost} PA).`, critical ? 'critical' : 'cast');
    setActivePoutch(targetPoutchIndex);
    setMessage('');
    if (nextHp <= 0) {
      addLog(`${target.name} est vaincu.`, 'victory');
      const nextTarget = poutchs.findIndex((poutch, index) => index !== targetPoutchIndex && poutch.hp > 0);
      if (nextTarget >= 0) {
        setActivePoutch(nextTarget);
      } else {
        setFinished(true);
        addLog('Combat terminé — tous les Poutchs sont vaincus !', 'victory');
      }
    }
  }

  function handleCellClick(row, col) {
    if (finished || moving) return;
    const key = cellKey(row, col);
    if (POOL_CELLS.has(key)) return;
    if (!started) {
      const occupiedByPoutch = poutchs.some((poutch) => poutch.pos.row === row && poutch.pos.col === col);
      const occupiedByAlly = allies.some((ally) => ally.pos.row === row && ally.pos.col === col);
      const occupiedByPlayer = playerPos.row === row && playerPos.col === col;

      if (PLAYER_ZONE.has(key) && !occupiedByPoutch) {
        if (selectedEntity === 'player') {
          if (occupiedByAlly) {
            setMessage('Cette case est occupée par un allié.');
            return;
          }
          if (occupiedByPlayer) return;
          setPlayerPos({ row, col });
        } else {
          const ally = allies.find((value) => value.id === selectedEntity);
          if (!ally) return;
          if (occupiedByPlayer || allies.some((value) => value.id !== selectedEntity && value.pos.row === row && value.pos.col === col)) {
            setMessage('Cette case est occupée par un autre combattant.');
            return;
          }
          setAllies((previous) => previous.map((value) => (value.id === selectedEntity ? { ...value, pos: { row, col } } : value)));
        }
        setMessage('');
        return;
      }

      const occupiedByOtherPoutch = poutchs.some((poutch, index) => index !== activePoutch && poutch.pos.row === row && poutch.pos.col === col);
      if (POUTCH_ZONE.has(key) && !occupiedByOtherPoutch && !occupiedByPlayer && !occupiedByAlly) {
        setPoutchs((previous) => previous.map((poutch, index) => (index === activePoutch ? { ...poutch, pos: { row, col } } : poutch)));
        setMessage('');
        return;
      }
      setMessage('Place ton personnage et tes alliés dans la zone bleue, les Poutchs dans la zone rouge.');
      return;
    }

    if (mode === 'move') {
      if (selectedPos.row === row && selectedPos.col === col) return;
      const cost = reachableMap.get(key);
      if (!cost) {
        setMessage('Case hors de portée de déplacement.');
        return;
      }
      if (cost > pm) {
        setMessage('PM insuffisants.');
        return;
      }
      setHoverCell(null);
      if (selectedEntity === 'player') {
        const path = shortestPath(selectedPos, { row, col }, blockedCells);
        const steps = path.slice(1).map((pathKey) => {
          const [pathRow, pathCol] = pathKey.split(':').map(Number);
          return { row: pathRow, col: pathCol };
        });
        setPm((value) => Math.max(0, value - cost));
        addLog(`Déplacement du personnage (${cost} PM).`, 'move');
        setMessage('');
        if (steps.length) startPlayerRun(steps);
        else setPlayerPos({ row, col });
        return;
      }
      setAllies((previous) => previous.map((value) => (value.id === selectedEntity ? { ...value, pos: { row, col } } : value)));
      setPm((value) => Math.max(0, value - cost));
      addLog(`Déplacement de ${selectedAlly?.name || 'l’allié'} (${cost} PM).`, 'move');
      setMessage('');
      return;
    }

    if (mode === 'cast' && selectedAction) {
      const targetPoutchIndex = poutchs.findIndex((poutch) => poutch.hp > 0 && poutch.pos.row === row && poutch.pos.col === col);
      if (targetPoutchIndex >= 0) {
        setSelectedEntity('player');
        cast(selectedAction, targetPoutchIndex);
        return;
      }
      if (playerPos.row === row && playerPos.col === col) {
        setMode('move');
        setSelectedActionId(null);
        setMessage('');
        return;
      }
      setMessage('Aucun Poutch sur cette case.');
    }
  }

  function endTurn() {
    if (!started || finished || moving) return;
    addLog(`Fin du tour ${turn} — ${formatNumber(turnDamage)} dégâts cumulés.`, 'turn');
    setTurn((value) => value + 1);
    setAp(maxAp);
    setPm(maxPm);
    setTurnDamage(0);
    setMode('move');
    setSelectedActionId(null);
    setHoverCell(null);
    setMessage('');
  }

  const handleFloatingDone = useCallback((id) => {
    setFloating((previous) => {
      if (!previous[id]) return previous;
      const next = { ...previous };
      delete next[id];
      return next;
    });
  }, []);

  const handleCellHover = useCallback((cell) => {
    setHoverCell(cell);
  }, []);

  const instruction = !started
    ? 'Place ton personnage et tes alliés sur les cases bleues, les Poutchs sur les cases rouges. Clique sur un combattant pour le sélectionner puis sur une case pour le déplacer. PRÊT pour lancer le combat.'
    : mode === 'move'
      ? 'Clique sur une case verte : le personnage court case par case le long du chemin. Molette pour zoomer, clic-glissé pour déplacer la vue.'
      : 'Clique sur un Poutch dans la portée ambre pour lancer le sort. Clique sur ta case pour annuler la sélection.';

  return (
    <section
      className="fixed inset-0 z-50 flex h-[100dvh] flex-col overflow-hidden bg-[#050408] text-amber-50"
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
      data-theme-modal
    >
      <header className="flex shrink-0 flex-wrap items-center gap-2 border-b border-amber-900/50 bg-[#0b0908] px-2 py-2 text-amber-100 sm:px-3">
        <button
          type="button"
          onClick={onExit}
          aria-label="Quitter la simulation"
          className="tap-sm flex h-8 w-8 items-center justify-center rounded border border-amber-900/60 bg-[#1a1410] text-amber-100/70 transition hover:text-amber-100"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1.5 rounded border border-amber-900/60 bg-[#1a1410] px-2 py-1.5 text-[11px] font-bold text-amber-100/80 transition hover:text-amber-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Modifier la classe / le stuff</span>
          <span className="sm:hidden">Modifier</span>
        </button>
        <span className="hidden rounded border border-amber-900/40 bg-black/30 px-2 py-1 text-[10px] font-bold text-amber-200/70 md:inline">
          {breed?.name || 'Aventurier'} · Niv. {level}
        </span>

        <div className="ml-auto flex flex-wrap items-center gap-1.5">
          <div className="flex items-center gap-1 rounded border border-amber-900/60 bg-[#1a1410] px-1 py-0.5 text-[10px] font-bold text-amber-100/80">
            <span className="hidden sm:inline">Poutchs</span>
            <button
              type="button"
              onClick={() => changeCount(count - 1)}
              disabled={count <= 1}
              aria-label="Retirer un Poutch"
              className="tap-sm flex h-6 w-6 items-center justify-center rounded text-amber-100/70 disabled:opacity-30"
            >
              <Minus className="h-3 w-3" aria-hidden="true" />
            </button>
            <span className="min-w-[1.2ch] text-center text-amber-100">{count}</span>
            <button
              type="button"
              onClick={() => changeCount(count + 1)}
              disabled={count >= 4}
              aria-label="Ajouter un Poutch"
              className="tap-sm flex h-6 w-6 items-center justify-center rounded text-amber-100/70 disabled:opacity-30"
            >
              <Plus className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center gap-1 rounded border border-amber-900/60 bg-[#1a1410] px-1 py-0.5 text-[10px] font-bold text-amber-100/80">
            <span className="hidden sm:inline">Alliés</span>
            <button
              type="button"
              onClick={() => changeAllyCount(allyCount - 1)}
              disabled={allyCount <= 0}
              aria-label="Retirer un allié"
              className="tap-sm flex h-6 w-6 items-center justify-center rounded text-amber-100/70 disabled:opacity-30"
            >
              <Minus className="h-3 w-3" aria-hidden="true" />
            </button>
            <span className="min-w-[1.2ch] text-center text-amber-100">{allyCount}</span>
            <button
              type="button"
              onClick={() => changeAllyCount(allyCount + 1)}
              disabled={allyCount >= 3}
              aria-label="Ajouter un allié"
              className="tap-sm flex h-6 w-6 items-center justify-center rounded text-amber-100/70 disabled:opacity-30"
            >
              <Plus className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowSettings((value) => !value)}
            aria-pressed={showSettings}
            aria-label="Réglages des Poutchs"
            className={`tap-sm flex items-center gap-1.5 rounded border px-2 py-1.5 text-[11px] font-bold transition ${
              showSettings ? 'border-amber-300 bg-amber-500/15 text-amber-100' : 'border-amber-900/60 bg-[#1a1410] text-amber-100/80 hover:text-amber-100'
            }`}
          >
            <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden lg:inline">Réglages des Poutchs</span>
          </button>

          <button
            type="button"
            onClick={() => setShowCalibration((value) => !value)}
            aria-pressed={showCalibration}
            aria-label="Calage de la grille"
            className={`tap-sm flex items-center gap-1.5 rounded border px-2 py-1.5 text-[11px] font-bold transition ${
              showCalibration ? 'border-amber-300 bg-amber-500/15 text-amber-100' : 'border-amber-900/60 bg-[#1a1410] text-amber-100/80 hover:text-amber-100'
            }`}
          >
            <Crosshair className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden xl:inline">Calage</span>
          </button>

          <button
            type="button"
            onClick={restart}
            aria-label="Recommencer"
            className="tap-sm flex items-center gap-1.5 rounded border border-amber-900/60 bg-[#1a1410] px-2 py-1.5 text-[11px] font-bold text-amber-100/80 transition hover:text-amber-100"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Recommencer</span>
          </button>
        </div>
      </header>

      <div className="relative flex min-h-0 flex-1 flex-col">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(120,75,28,0.3),transparent_62%)]" aria-hidden="true" />

        <div className="relative z-10 flex shrink-0 items-center justify-center px-3 pt-2">
          <p className="flex max-w-3xl items-start gap-1.5 text-center text-[10px] leading-snug text-amber-100/60 sm:text-xs">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300/60" aria-hidden="true" />
            <span>{instruction}</span>
          </p>
        </div>

        <div ref={sceneRef} className="relative z-10 flex min-h-0 flex-1 items-center justify-center overflow-hidden px-2 pb-2">
          <div className="pointer-events-none absolute bottom-2 left-1/2 h-16 w-2/3 -translate-x-1/2 rounded-full bg-black/60 blur-3xl" aria-hidden="true" />
          <DofusIsoBoard
            playerPos={playerPos}
            movingPos={movingPos}
            moving={moving}
            allies={allies}
            selectedEntity={selectedEntity}
            onEntityClick={handleEntityClick}
            poutchs={poutchs}
            activePoutchIndex={started ? targetIndex : activePoutch}
            phase={started ? 'combat' : 'placement'}
            mode={mode}
            reachable={reachable}
            range={rangeSet}
            path={hoverPath}
            hoveredCell={hoverCell}
            onCellHover={handleCellHover}
            onCellClick={handleCellClick}
            onPoutchClick={handlePoutchClick}
            floating={floating}
            onFloatingDone={handleFloatingDone}
            playerName={breed?.name}
            level={level}
            finished={finished}
            breed={breed}
            variant={avatar?.variant}
            calibration={calibration}
            availableWidth={sceneSize.width}
            availableHeight={sceneSize.height}
          />

          {finished && (
            <div className="pointer-events-none absolute left-1/2 top-2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-md border border-amber-300/60 bg-black/80 px-3 py-1.5 text-xs font-bold text-amber-100 shadow-lg">
              <Trophy className="h-4 w-4 text-amber-300" aria-hidden="true" />
              Combat terminé · {formatNumber(totalDamage)} dégâts
            </div>
          )}
        </div>

        {showSettings && (
          <div className="absolute right-2 top-2 z-40 max-h-[calc(100%-1rem)] w-[min(92vw,26rem)] overflow-y-auto rounded-xl shadow-2xl">
            <DofusPoutchSettings
              count={count}
              configs={configs}
              poutchs={poutchs}
              selectedIndex={activePoutch}
              onSelect={setActivePoutch}
              onCountChange={changeCount}
              onConfigChange={updateConfig}
              onClose={() => setShowSettings(false)}
            />
          </div>
        )}

        {showCalibration && (
          <div className="absolute left-2 top-2 z-40 w-[min(92vw,20rem)]">
            <DofusGridCalibration
              value={calibration}
              onChange={updateCalibration}
              onReset={() => updateCalibration(DEFAULT_GRID_CALIBRATION)}
              onClose={() => setShowCalibration(false)}
            />
          </div>
        )}
      </div>

      <DofusCombatHud
        totals={totals}
        poutchs={poutchs}
        activePoutchIndex={targetIndex}
        onTargetChange={(index) => {
          setActivePoutch(index);
          setMessage('');
        }}
        actions={actions}
        selectedAction={selectedAction}
        selectedActionId={selectedActionId}
        onSelectAction={(action) => {
          setSelectedActionId(action.id);
          setMode('cast');
          setSelectedEntity('player');
          setMessage('');
        }}
        mode={mode}
        onMoveMode={() => {
          setMode('move');
          setSelectedActionId(null);
          setMessage('');
        }}
        remainingAp={ap}
        maxAp={maxAp}
        remainingPm={pm}
        maxPm={maxPm}
        started={started}
        finished={finished}
        onStart={startCombat}
        onEndTurn={endTurn}
        turn={turn}
        log={log}
        turnDamage={turnDamage}
        totalDamage={totalDamage}
        selectedRanges={selectedRanges}
        criticalMode={criticalMode}
        onCriticalModeChange={setCriticalMode}
        rollMode={rollMode}
        onRollModeChange={setRollMode}
        attackType={attackType}
        onAttackTypeChange={setAttackType}
        message={message}
        spellsLoading={spellsLoading}
        spellsError={spellsError}
        moving={moving}
      />
    </section>
  );
}