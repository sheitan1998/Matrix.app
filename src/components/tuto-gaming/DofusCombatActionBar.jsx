import React from 'react';
import { Footprints, SkipForward, Sparkles, Swords, Target } from 'lucide-react';
import CatalogueImage from '@/components/tuto-gaming/CatalogueImage';
import { appliedDamage, formatNumber } from '@/components/tuto-gaming/dofusCombat';

function ActionIcon({ action }) {
  if (action.img) return <CatalogueImage src={action.img} alt="" className="h-8 w-8 rounded-md" />;
  return action.kind === 'weapon' ? <Swords className="h-5 w-5" aria-hidden="true" /> : <Sparkles className="h-5 w-5" aria-hidden="true" />;
}

export default function DofusCombatActionBar({
  actions = [],
  selectedAction,
  selectedActionId,
  onSelectAction,
  mode,
  onMoveMode,
  remainingAp,
  maxAp,
  remainingPm,
  maxPm,
  onEndTurn,
  canEndTurn,
  poutchs = [],
  activePoutchIndex,
  onTargetChange,
  selectedRanges,
  criticalMode,
  onCriticalModeChange,
  rollMode,
  onRollModeChange,
  attackType,
  onAttackTypeChange,
  finished,
  turn,
  message,
}) {
  const target = poutchs[activePoutchIndex] || null;
  const applied = appliedDamage(selectedRanges, criticalMode, rollMode);
  const rollLabel = rollMode === 'min' ? 'min' : rollMode === 'max' ? 'max' : 'moyen';

  return (
    <div className="sticky bottom-0 z-30 mt-4 space-y-3 rounded-2xl border border-purple-500/30 bg-slate-950 p-3 text-slate-100 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-cyan-500/15 px-2.5 py-1 font-bold text-cyan-200">PA {remainingAp}/{maxAp}</span>
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 font-bold text-emerald-200">PM {remainingPm}/{maxPm}</span>
          <span className="rounded-full bg-violet-500/15 px-2.5 py-1 font-bold text-violet-200">Tour {turn}</span>
        </div>
        <button
          type="button"
          disabled={!canEndTurn}
          onClick={onEndTurn}
          className="flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-bold text-primary-foreground disabled:opacity-40"
        >
          <SkipForward className="h-4 w-4" aria-hidden="true" /> Fin de tour
        </button>
      </div>

      {message && <p role="alert" className="text-xs font-semibold text-red-300">{message}</p>}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          aria-pressed={mode === 'move'}
          disabled={finished || remainingPm <= 0}
          onClick={onMoveMode}
          className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-bold ${
            mode === 'move' ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100' : 'border-slate-700 bg-slate-900 text-slate-300'
          } disabled:opacity-40`}
        >
          <Footprints className="h-4 w-4" aria-hidden="true" /> Déplacement
        </button>
        {poutchs.filter((poutch) => poutch.hp > 0).map((poutch) => {
          const index = poutchs.indexOf(poutch);
          return (
            <button
              key={poutch.id}
              type="button"
              aria-pressed={activePoutchIndex === index}
              onClick={() => onTargetChange(index)}
              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-semibold ${
                activePoutchIndex === index ? 'border-red-400 bg-red-500/20 text-red-100' : 'border-slate-700 bg-slate-900 text-slate-300'
              }`}
            >
              <Target className="h-3.5 w-3.5" aria-hidden="true" /> {poutch.name} · {formatNumber(poutch.hp)} PV
            </button>
          );
        })}
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {actions.map((action) => {
          const disabled = finished || action.apCost > remainingAp;
          const selected = selectedActionId === action.id;
          return (
            <button
              key={action.id}
              type="button"
              aria-pressed={selected}
              disabled={disabled}
              onClick={() => onSelectAction(action)}
              className={`flex min-w-[10rem] shrink-0 items-center gap-2 rounded-xl border p-2 text-left transition ${
                selected ? 'border-amber-400 bg-amber-500/15 text-amber-100' : 'border-slate-700 bg-slate-900 text-slate-200'
              } disabled:opacity-40`}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-800"><ActionIcon action={action} /></span>
              <span className="min-w-0">
                <span className="block truncate text-xs font-bold">{action.name}</span>
                <span className="block text-[10px] text-slate-400">{action.apCost} PA · portée {action.minRange}–{action.range}</span>
              </span>
            </button>
          );
        })}
        {!actions.length && (
          <p className="text-xs text-slate-400">Aucun sort ni arme disponible. Équipe une arme ou choisis une classe avec des sorts.</p>
        )}
      </div>

      {mode === 'move' ? (
        <p className="text-xs text-slate-400">Clique sur une case cyan pour te déplacer. Chaque case coûte 1 PM.</p>
      ) : selectedAction ? (
        <div className="space-y-2 rounded-xl border border-slate-700 bg-slate-900/80 p-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <strong className="text-amber-200">{selectedAction.name}</strong>
              <span className="text-slate-400">{selectedAction.apCost} PA · portée {selectedAction.minRange}–{selectedAction.range} · {selectedAction.criticalChance}% critique</span>
              {target && <span className="text-slate-400">Cible : {target.name} ({formatNumber(target.hp)} PV)</span>}
            </div>
            <div className="flex flex-wrap gap-1">
              {['normal', 'critical'].map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={criticalMode === value}
                  onClick={() => onCriticalModeChange(value)}
                  className={`rounded-md border px-2 py-1 text-[10px] font-bold ${criticalMode === value ? 'border-amber-400 bg-amber-500/20 text-amber-100' : 'border-slate-700 text-slate-300'}`}
                >
                  {value === 'normal' ? 'Normal' : 'Critique'}
                </button>
              ))}
              {['min', 'average', 'max'].map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={rollMode === value}
                  onClick={() => onRollModeChange(value)}
                  className={`rounded-md border px-2 py-1 text-[10px] font-bold ${rollMode === value ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100' : 'border-slate-700 text-slate-300'}`}
                >
                  {value === 'min' ? 'Min' : value === 'max' ? 'Max' : 'Moyen'}
                </button>
              ))}
              {['melee', 'distance'].map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={attackType === value}
                  onClick={() => onAttackTypeChange(value)}
                  className={`rounded-md border px-2 py-1 text-[10px] font-bold ${attackType === value ? 'border-violet-400 bg-violet-500/20 text-violet-100' : 'border-slate-700 text-slate-300'}`}
                >
                  {value === 'melee' ? 'Mêlée' : 'Distance'}
                </button>
              ))}
            </div>
          </div>

          {selectedRanges ? (
            <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
              <div className="rounded-lg bg-slate-800 px-2 py-1.5">
                <p className="text-slate-400">Normal</p>
                <p className="font-black text-slate-100">{selectedRanges.normal.min}–{selectedRanges.normal.max}</p>
                <p className="text-slate-500">moy. {selectedRanges.normal.average}</p>
              </div>
              <div className="rounded-lg bg-slate-800 px-2 py-1.5">
                <p className="text-slate-400">Critique</p>
                <p className="font-black text-amber-200">{selectedRanges.critical.min}–{selectedRanges.critical.max}</p>
                <p className="text-slate-500">moy. {selectedRanges.critical.average}</p>
              </div>
              <div className="rounded-lg bg-slate-800 px-2 py-1.5">
                <p className="text-slate-400">Appliqué</p>
                <p className="font-black text-emerald-200">{formatNumber(applied)}</p>
                <p className="text-slate-500">{criticalMode === 'critical' ? 'critique' : 'normal'} · {rollLabel}</p>
              </div>
            </div>
          ) : (
            <p className="text-xs text-red-300">Aucune cible vivante.</p>
          )}
          <p className="text-[10px] text-slate-500">Clique sur un Poutch dans la portée pour lancer le sort. Les cases ambre indiquent la portée.</p>
        </div>
      ) : null}
    </div>
  );
}