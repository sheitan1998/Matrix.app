import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, Loader2, RotateCcw, Settings2, Shield, Trophy } from 'lucide-react';
import DofusIsoBoard from '@/components/tuto-gaming/DofusIsoBoard';
import DofusCombatActionBar from '@/components/tuto-gaming/DofusCombatActionBar';
import DofusCombatLog from '@/components/tuto-gaming/DofusCombatLog';
import DofusPoutchSettings from '@/components/tuto-gaming/DofusPoutchSettings';
import {
  DEFAULT_PLAYER_POS,
  PLAYER_ZONE,
  POUTCH_ZONE,
  actionRanges,
  appliedDamage,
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
} from '@/components/tuto-gaming/dofusCombat';

export default function DofusCombatArena({ breed, level, equipment, totals, spells = [], spellsLoading, spellsError, onBack }) {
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
  const [activePoutch, setActivePoutch] = useState(0);
  const [mode, setMode] = useState('move');
  const [selectedActionId, setSelectedActionId] = useState(null);
  const [criticalMode, setCriticalMode] = useState('normal');
  const [rollMode, setRollMode] = useState('average');
  const [attackType, setAttackType] = useState('distance');
  const [log, setLog] = useState([]);
  const [turnDamage, setTurnDamage] = useState(0);
  const [totalDamage, setTotalDamage] = useState(0);
  const [turnHistory, setTurnHistory] = useState([]);
  const [message, setMessage] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [floating, setFloating] = useState({});

  useEffect(() => {
    if (!started) {
      setAp(maxAp);
      setPm(maxPm);
    }
  }, [maxAp, maxPm, started]);

  const selectedAction = actions.find((action) => action.id === selectedActionId) || null;
  const alivePoutchs = poutchs.filter((poutch) => poutch.hp > 0);
  const targetPoutch = poutchs[activePoutch]?.hp > 0 ? poutchs[activePoutch] : alivePoutchs[0] || null;
  const targetIndex = targetPoutch ? poutchs.indexOf(targetPoutch) : -1;
  const selectedRanges = selectedAction && targetPoutch ? actionRanges(selectedAction, totals, targetPoutch, attackType) : null;

  const reachableMap = useMemo(() => {
    if (!started || finished || mode !== 'move') return new Map();
    const blocked = new Set(poutchs.filter((poutch) => poutch.hp > 0).map((poutch) => cellKey(poutch.pos.row, poutch.pos.col)));
    return reachableCells(playerPos, pm, blocked);
  }, [started, finished, mode, playerPos, pm, poutchs]);

  const reachable = useMemo(() => new Set(reachableMap.keys()), [reachableMap]);

  const rangeSet = useMemo(() => {
    if (!started || finished || mode !== 'cast' || !selectedAction) return new Set();
    return cellsInRange(playerPos, selectedAction.minRange, selectedAction.range);
  }, [started, finished, mode, selectedAction, playerPos]);

  const addLog = useCallback((text, kind = 'system') => {
    setLog((previous) => [...previous.slice(-39), { id: `${Date.now()}-${Math.random()}`, turn, text, kind }]);
  }, [turn]);

  const resetCombat = useCallback((nextConfigs) => {
    setPoutchs(buildPoutchs(nextConfigs));
    setStarted(false);
    setFinished(false);
    setTurn(1);
    setAp(maxAp);
    setPm(maxPm);
    setPlayerPos(DEFAULT_PLAYER_POS);
    setActivePoutch(0);
    setMode('move');
    setSelectedActionId(null);
    setLog([]);
    setTurnDamage(0);
    setTotalDamage(0);
    setTurnHistory([]);
    setMessage('');
    setFloating({});
  }, [maxAp, maxPm]);

  function startCombat() {
    setStarted(true);
    setFinished(false);
    setTurn(1);
    setAp(maxAp);
    setPm(maxPm);
    setMode('move');
    setSelectedActionId(null);
    setTurnDamage(0);
    setTotalDamage(0);
    setTurnHistory([]);
    setFloating({});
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

  function handlePoutchClick(index) {
    if (poutchs[index]?.hp <= 0) {
      setMessage('Ce Poutch est déjà vaincu.');
      return;
    }
    setActivePoutch(index);
    setMessage('');
    if (started && !finished && mode === 'cast' && selectedAction) cast(selectedAction, index);
  }

  function cast(action, targetPoutchIndex) {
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
    if (finished) return;
    const key = cellKey(row, col);
    if (!started) {
      const occupiedByPoutch = poutchs.some((poutch) => poutch.pos.row === row && poutch.pos.col === col);
      if (PLAYER_ZONE.has(key) && !occupiedByPoutch) {
        setPlayerPos({ row, col });
        setMessage('');
        return;
      }
      const occupiedByOtherPoutch = poutchs.some((poutch, index) => index !== activePoutch && poutch.pos.row === row && poutch.pos.col === col);
      if (POUTCH_ZONE.has(key) && !occupiedByOtherPoutch && !(playerPos.row === row && playerPos.col === col)) {
        setPoutchs((previous) => previous.map((poutch, index) => (index === activePoutch ? { ...poutch, pos: { row, col } } : poutch)));
        setMessage('');
        return;
      }
      setMessage('Place le personnage dans la zone bleue et les Poutchs dans la zone rouge.');
      return;
    }
    if (mode === 'move') {
      if (playerPos.row === row && playerPos.col === col) return;
      const cost = reachableMap.get(key);
      if (!cost) {
        setMessage('Case hors de portée de déplacement.');
        return;
      }
      if (cost > pm) {
        setMessage('PM insuffisants.');
        return;
      }
      setPlayerPos({ row, col });
      setPm((value) => Math.max(0, value - cost));
      addLog(`Déplacement de ${cost} PM.`, 'move');
      setMessage('');
      return;
    }
    if (mode === 'cast' && selectedAction) {
      const targetPoutchIndex = poutchs.findIndex((poutch) => poutch.hp > 0 && poutch.pos.row === row && poutch.pos.col === col);
      if (targetPoutchIndex >= 0) {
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
    if (!started || finished) return;
    setTurnHistory((previous) => [...previous, { turn, damage: turnDamage }]);
    addLog(`Fin du tour ${turn} — ${formatNumber(turnDamage)} dégâts cumulés.`, 'turn');
    setTurn((value) => value + 1);
    setAp(maxAp);
    setPm(maxPm);
    setTurnDamage(0);
    setMode('move');
    setSelectedActionId(null);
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

  return (
    <section className="space-y-4">
      <header className="rounded-2xl border border-purple-500/30 bg-gradient-to-br from-violet-500/10 via-card to-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button type="button" onClick={onBack} className="flex items-center gap-2 rounded-lg border bg-background px-3 py-2 text-sm font-semibold">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Modifier la classe / le stuff
          </button>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-primary/15 px-2.5 py-1 font-bold text-primary">{breed?.name || 'Aventurier'} · Niv. {level}</span>
            <span className="rounded-full bg-muted px-2.5 py-1 font-semibold">{Object.keys(equipment || {}).length}/16 objets</span>
            <span className="rounded-full bg-muted px-2.5 py-1 font-semibold">PV {formatNumber(totals?.pdv)}</span>
            <span className="rounded-full bg-muted px-2.5 py-1 font-semibold">PA {maxAp}</span>
            <span className="rounded-full bg-muted px-2.5 py-1 font-semibold">PM {maxPm}</span>
            <span className="rounded-full bg-muted px-2.5 py-1 font-semibold">PO {formatNumber(totals?.range)}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setShowSettings((value) => !value)} aria-pressed={showSettings} className="flex items-center gap-2 rounded-lg border bg-background px-3 py-2 text-sm font-semibold">
              <Settings2 className="h-4 w-4" aria-hidden="true" /> Réglages des Poutchs
            </button>
            <button type="button" onClick={restart} className="flex items-center gap-2 rounded-lg border bg-background px-3 py-2 text-sm font-semibold">
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Recommencer
            </button>
          </div>
        </div>
      </header>

      {showSettings && (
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
      )}

      {!started && (
        <div className="flex flex-col items-stretch justify-between gap-3 rounded-2xl border border-blue-500/30 bg-gradient-to-r from-blue-500/10 via-card to-red-500/10 p-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-bold">Placement</h3>
            <p className="text-sm text-muted-foreground">Place ton personnage sur une case bleue et chaque Poutch sur une case rouge, puis lance le combat.</p>
            <p className="mt-1 text-xs text-muted-foreground">Poutch sélectionné : Poutch {activePoutch + 1} · Sélectionne un Poutch puis clique sur une case rouge pour le déplacer.</p>
          </div>
          <button type="button" onClick={startCombat} className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-base font-black text-emerald-950 shadow-lg shadow-emerald-500/20">
            <Check className="h-5 w-5" aria-hidden="true" /> Prêt
          </button>
        </div>
      )}

      {message && !started && <p role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">{message}</p>}

      {started && !finished && (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <div className="rounded-xl border bg-card p-3"><p className="text-[10px] uppercase tracking-wide text-muted-foreground">Tour</p><p className="text-xl font-black">{turn}</p></div>
          <div className="rounded-xl border bg-card p-3"><p className="text-[10px] uppercase tracking-wide text-muted-foreground">PA restants</p><p className="text-xl font-black">{ap}/{maxAp}</p></div>
          <div className="rounded-xl border bg-card p-3"><p className="text-[10px] uppercase tracking-wide text-muted-foreground">PM restants</p><p className="text-xl font-black">{pm}/{maxPm}</p></div>
          <div className="rounded-xl border bg-card p-3"><p className="text-[10px] uppercase tracking-wide text-muted-foreground">Dégâts cumulés</p><p className="text-xl font-black text-primary">{formatNumber(totalDamage)}</p></div>
        </div>
      )}

      {finished && (
        <div className="flex items-center gap-3 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4">
          <Trophy className="h-6 w-6 text-emerald-400" aria-hidden="true" />
          <div>
            <h3 className="font-bold">Combat terminé</h3>
            <p className="text-sm text-muted-foreground">Tous les Poutchs sont vaincus en {turn} tour(s) — {formatNumber(totalDamage)} dégâts cumulés.</p>
          </div>
        </div>
      )}

      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <DofusIsoBoard
          playerPos={playerPos}
          poutchs={poutchs}
          activePoutchIndex={started ? targetIndex : activePoutch}
          phase={started ? 'combat' : 'placement'}
          mode={mode}
          reachable={reachable}
          range={rangeSet}
          onCellClick={handleCellClick}
          onPoutchClick={handlePoutchClick}
          floating={floating}
          onFloatingDone={handleFloatingDone}
          playerName={breed?.name}
          level={level}
          finished={finished}
        />
        <DofusCombatLog log={log} turnHistory={turnHistory} turnDamage={turnDamage} totalDamage={totalDamage} turn={turn} started={started} />
      </div>

      {started && (
        <div data-theme-modal className="contents">
        <DofusCombatActionBar
          actions={actions}
          selectedAction={selectedAction}
          selectedActionId={selectedActionId}
          onSelectAction={(action) => {
            setSelectedActionId(action.id);
            setMode('cast');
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
          onEndTurn={endTurn}
          canEndTurn={started && !finished}
          poutchs={poutchs}
          activePoutchIndex={targetIndex}
          onTargetChange={(index) => {
            setActivePoutch(index);
            setMessage('');
          }}
          selectedRanges={selectedRanges}
          criticalMode={criticalMode}
          onCriticalModeChange={setCriticalMode}
          rollMode={rollMode}
          onRollModeChange={setRollMode}
          attackType={attackType}
          onAttackTypeChange={setAttackType}
          finished={finished}
          turn={turn}
          message={message}
        />
        </div>
      )}

      {spellsLoading && (
        <p role="status" className="flex items-center gap-2 text-xs text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />Chargement des sorts de la classe…
        </p>
      )}
      {spellsError && (
        <p role="alert" className="flex items-center gap-2 text-xs text-destructive">
          <Shield className="h-4 w-4" aria-hidden="true" />Sorts indisponibles : l’arme équipée reste utilisable.
        </p>
      )}
    </section>
  );
}