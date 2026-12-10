import React from 'react';
import { Check, Footprints, Heart, SkipForward, Sparkles, Swords } from 'lucide-react';
import CatalogueImage from '@/components/tuto-gaming/CatalogueImage';
import { appliedDamage, formatNumber } from '@/components/tuto-gaming/dofusCombat';

const KIND_STYLES = {
  system: 'text-slate-400',
  move: 'text-cyan-300',
  cast: 'text-amber-300',
  critical: 'text-orange-300',
  turn: 'text-violet-300',
  victory: 'text-emerald-300',
};

function ActionIcon({ action }) {
  if (action.img) return <CatalogueImage src={action.img} alt="" className="h-8 w-8 rounded" />;
  return action.kind === 'weapon' ? <Swords className="h-5 w-5" aria-hidden="true" /> : <Sparkles className="h-5 w-5" aria-hidden="true" />;
}

export default function DofusCombatHud({
  totals,
  poutchs = [],
  activePoutchIndex,
  onTargetChange,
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
  started,
  finished,
  onStart,
  onEndTurn,
  turn,
  log = [],
  turnDamage = 0,
  totalDamage = 0,
  selectedRanges,
  criticalMode,
  onCriticalModeChange,
  rollMode,
  onRollModeChange,
  attackType,
  onAttackTypeChange,
  message,
  spellsLoading,
  spellsError,
}) {
  const alivePoutchs = poutchs.filter((poutch) => poutch.hp > 0);
  const applied = appliedDamage(selectedRanges, criticalMode, rollMode);
  const rollLabel = rollMode === 'min' ? 'min' : rollMode === 'max' ? 'max' : 'moyen';

  return (
    <footer
      data-theme-modal
      role="region"
      aria-label="Interface de combat"
      className="shrink-0 border-t border-amber-900/60 bg-[#0b0908] px-2 py-2 text-amber-100 shadow-[0_-10px_30px_rgba(0,0,0,0.55)]"
      style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}
    >
      <div className="mx-auto flex max-w-[1500px] flex-col gap-2 lg:flex-row lg:items-center">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <div className="flex flex-col gap-1">
              <span className="rounded border border-sky-400/50 bg-sky-700/80 px-1.5 py-0.5 text-[9px] font-black text-sky-50">PA {remainingAp}/{maxAp}</span>
              <span className="rounded border border-emerald-400/50 bg-emerald-700/80 px-1.5 py-0.5 text-[9px] font-black text-emerald-50">PM {remainingPm}/{maxPm}</span>
            </div>
            <div className="relative flex h-16 w-16 flex-col items-center justify-center rounded-full border-2 border-amber-300/80 bg-gradient-to-b from-rose-500 via-red-700 to-red-950 shadow-[0_0_22px_rgba(244,63,94,0.45)]">
              <Heart className="h-4 w-4 text-rose-100" aria-hidden="true" />
              <span className="text-sm font-black leading-none text-white">{formatNumber(totals?.pdv)}</span>
              <span className="text-[7px] font-bold uppercase tracking-wider text-rose-100/80">PV</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="rounded border border-amber-400/50 bg-amber-700/80 px-1.5 py-0.5 text-[9px] font-black text-amber-50">PO {formatNumber(totals?.range)}</span>
              <span className="rounded border border-amber-900/60 bg-black/40 px-1.5 py-0.5 text-[9px] font-black text-amber-200">Dégâts {formatNumber(totalDamage)}</span>
            </div>
          </div>

          <div className="hidden w-52 shrink-0 rounded-md border border-amber-900/50 bg-black/40 p-1.5 xl:block">
            <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-wider text-amber-200/60">
              <span>Chat</span>
              <span>Tour {started ? turn : '—'}</span>
            </div>
            <div className="mt-1 max-h-12 space-y-0.5 overflow-y-auto pr-1">
              {log.length ? (
                log.slice(-4).map((entry) => (
                  <p key={entry.id} className={`truncate text-[10px] ${KIND_STYLES[entry.kind] || KIND_STYLES.system}`}>
                    <span className="font-bold">T{entry.turn}</span> {entry.text}
                  </p>
                ))
              ) : (
                <p className="text-[10px] text-amber-100/40">Aucun coup joué.</p>
              )}
            </div>
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <div className="flex flex-wrap items-center gap-1">
              <span className="text-[9px] font-bold uppercase tracking-wider text-amber-200/50">Cible</span>
              {alivePoutchs.map((poutch) => {
                const index = poutchs.indexOf(poutch);
                const active = activePoutchIndex === index;
                return (
                  <button
                    key={poutch.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onTargetChange(index)}
                    className={`tap-sm flex items-center gap-1 rounded border px-1.5 py-0.5 text-[9px] font-bold transition ${
                      active ? 'border-red-400 bg-red-500/20 text-red-100' : 'border-amber-900/60 bg-black/30 text-amber-100/70'
                    }`}
                  >
                    <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-rose-600 text-[8px] font-black text-white">{index + 1}</span>
                    {poutch.name} · {formatNumber(poutch.hp)} PV
                  </button>
                );
              })}
              {!alivePoutchs.length && <span className="text-[9px] text-amber-100/50">Aucune cible vivante.</span>}
            </div>

            <div className="flex flex-wrap items-center gap-1">
              {selectedAction && selectedRanges ? (
                <>
                  <span className="rounded bg-black/40 px-1.5 py-0.5 text-[9px] font-bold text-slate-200">
                    Normal {selectedRanges.normal.min}–{selectedRanges.normal.max} <span className="text-slate-400">moy. {selectedRanges.normal.average}</span>
                  </span>
                  <span className="rounded bg-black/40 px-1.5 py-0.5 text-[9px] font-bold text-amber-200">
                    Critique {selectedRanges.critical.min}–{selectedRanges.critical.max} <span className="text-amber-400/70">moy. {selectedRanges.critical.average}</span>
                  </span>
                  <span className="rounded border border-emerald-400/40 bg-emerald-500/15 px-1.5 py-0.5 text-[9px] font-bold text-emerald-200">
                    Appliqué {formatNumber(applied)}
                  </span>
                </>
              ) : (
                <span className="text-[9px] text-amber-100/50">{finished ? 'Combat terminé.' : started ? 'Choisis un sort ou une arme.' : 'Place les combattants puis PRÊT.'}</span>
              )}
            </div>
          </div>

          <div className="mt-1 flex items-center gap-1 overflow-x-auto pb-1">
            <button
              type="button"
              aria-pressed={mode === 'move'}
              disabled={!started || finished || remainingPm <= 0}
              onClick={onMoveMode}
              aria-label="Déplacement"
              title="Déplacement"
              className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-md border-2 transition ${
                mode === 'move' ? 'border-cyan-300 bg-cyan-500/20 text-cyan-100' : 'border-amber-900/60 bg-[#1a1410] text-amber-100/70'
              } disabled:opacity-40`}
            >
              <Footprints className="h-5 w-5" aria-hidden="true" />
              <span className="absolute -right-1 -top-1 rounded-full bg-emerald-600 px-1 text-[9px] font-black text-white">{remainingPm}</span>
            </button>

            {actions.map((action) => {
              const disabled = !started || finished || action.apCost > remainingAp;
              const selected = selectedActionId === action.id;
              return (
                <button
                  key={action.id}
                  type="button"
                  aria-pressed={selected}
                  disabled={disabled}
                  onClick={() => onSelectAction(action)}
                  aria-label={`${action.name}, ${action.apCost} PA`}
                  title={`${action.name} · ${action.apCost} PA`}
                  className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-md border-2 transition ${
                    selected ? 'border-amber-300 bg-amber-500/20' : 'border-amber-900/60 bg-[#1a1410]'
                  } disabled:opacity-40`}
                >
                  <ActionIcon action={action} />
                  <span className="absolute -right-1 -top-1 rounded-full bg-sky-600 px-1 text-[9px] font-black text-white">{action.apCost}</span>
                </button>
              );
            })}

            {!actions.length && (
              <p className="text-[10px] text-amber-100/50">Aucun sort ni arme. Équipe une arme ou choisis une classe avec des sorts.</p>
            )}
          </div>

          {selectedAction && selectedRanges && started && !finished && (
            <div className="mt-1 flex flex-wrap items-center gap-1 text-[9px]">
              <span className="font-black text-amber-200">{selectedAction.name}</span>
              <span className="text-amber-100/50">
                {selectedAction.apCost} PA · {selectedAction.minRange}–{selectedAction.range} · {selectedAction.criticalChance}% crit · {rollLabel}
              </span>
              <div className="ml-auto flex flex-wrap items-center gap-1">
                {['normal', 'critical'].map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={criticalMode === value}
                    onClick={() => onCriticalModeChange(value)}
                    className={`tap-sm rounded border px-1 py-0.5 text-[9px] font-bold ${
                      criticalMode === value ? 'border-amber-400 bg-amber-500/20 text-amber-100' : 'border-amber-900/60 text-amber-100/60'
                    }`}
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
                    className={`tap-sm rounded border px-1 py-0.5 text-[9px] font-bold ${
                      rollMode === value ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100' : 'border-amber-900/60 text-amber-100/60'
                    }`}
                  >
                    {value === 'min' ? 'Min' : value === 'max' ? 'Max' : 'Moy'}
                  </button>
                ))}
                {['melee', 'distance'].map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={attackType === value}
                    onClick={() => onAttackTypeChange(value)}
                    className={`tap-sm rounded border px-1 py-0.5 text-[9px] font-bold ${
                      attackType === value ? 'border-violet-400 bg-violet-500/20 text-violet-100' : 'border-amber-900/60 text-amber-100/60'
                    }`}
                  >
                    {value === 'melee' ? 'Mêlée' : 'Distance'}
                  </button>
                ))}
              </div>
            </div>
          )}

          {spellsLoading && <span className="mt-1 block text-[9px] text-amber-200/50">Chargement des sorts…</span>}
          {spellsError && <span className="mt-1 block text-[9px] text-red-300">Sorts indisponibles : l’arme équipée reste utilisable.</span>}
        </div>

        <div className="flex shrink-0 flex-col items-stretch gap-1">
          {!started ? (
            <button
              type="button"
              onClick={onStart}
              className="flex h-12 min-w-[7.5rem] items-center justify-center gap-2 rounded-md border-2 border-amber-200/80 bg-gradient-to-b from-amber-300 via-amber-400 to-amber-600 px-4 text-sm font-black uppercase tracking-wider text-amber-950 shadow-[0_0_18px_rgba(245,158,11,0.35)] transition hover:brightness-110"
            >
              <Check className="h-4 w-4" aria-hidden="true" /> PRÊT
            </button>
          ) : (
            <button
              type="button"
              onClick={onEndTurn}
              disabled={finished}
              className="flex h-12 min-w-[7.5rem] items-center justify-center gap-2 rounded-md border-2 border-amber-200/80 bg-gradient-to-b from-amber-300 via-amber-400 to-amber-600 px-4 text-sm font-black uppercase tracking-wider text-amber-950 shadow-[0_0_18px_rgba(245,158,11,0.35)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <SkipForward className="h-4 w-4" aria-hidden="true" /> {finished ? 'TERMINÉ' : 'FIN DE TOUR'}
            </button>
          )}
          <span className="text-center text-[9px] font-bold uppercase tracking-wider text-amber-200/50">
            Tour {started ? turn : '—'} · {formatNumber(turnDamage)} ce tour
          </span>
        </div>
      </div>

      {message && <p role="alert" className="mx-auto mt-1 max-w-[1500px] text-[10px] font-semibold text-red-300">{message}</p>}
    </footer>
  );
}