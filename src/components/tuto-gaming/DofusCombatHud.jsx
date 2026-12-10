import React, { useEffect, useRef, useState } from 'react';
import { Check, Footprints, Heart, ScrollText, SkipForward, Sparkles, Swords } from 'lucide-react';
import CatalogueImage from '@/components/tuto-gaming/CatalogueImage';
import DofusHudWindow from '@/components/tuto-gaming/DofusHudWindow';
import { appliedDamage, formatNumber } from '@/components/tuto-gaming/dofusCombat';

const KIND_STYLES = {
  system: 'text-slate-400',
  move: 'text-emerald-300',
  cast: 'text-amber-300',
  critical: 'text-orange-300',
  turn: 'text-violet-300',
  victory: 'text-emerald-300',
};

function ActionIcon({ action }) {
  if (action.img) return <CatalogueImage src={action.img} alt="" className="h-7 w-7 rounded" />;
  return action.kind === 'weapon' ? <Swords className="h-4 w-4" aria-hidden="true" /> : <Sparkles className="h-4 w-4" aria-hidden="true" />;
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
  moving = false,
}) {
  const [z, setZ] = useState({ stats: 60, spells: 61, chat: 62, ready: 63 });
  const logRef = useRef(null);
  const focus = (key) => setZ((previous) => ({ ...previous, [key]: Math.max(...Object.values(previous)) + 1 }));

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [log.length]);

  const alivePoutchs = poutchs.filter((poutch) => poutch.hp > 0);
  const applied = appliedDamage(selectedRanges, criticalMode, rollMode);
  const rollLabel = rollMode === 'min' ? 'min' : rollMode === 'max' ? 'max' : 'moyen';

  return (
    <>
      <DofusHudWindow
        title="Vie & points"
        icon={Heart}
        initialStyle={{ left: 12, bottom: 12 }}
        width="min(272px, calc(100vw - 24px))"
        zIndex={z.stats}
        onFocus={() => focus('stats')}
      >
        <div className="flex items-center gap-2">
          <div className="relative flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full border-2 border-amber-300/80 bg-gradient-to-b from-rose-500 via-red-700 to-red-950 shadow-[0_0_22px_rgba(244,63,94,0.45)]">
            <Heart className="h-4 w-4 text-rose-100" aria-hidden="true" />
            <span className="text-sm font-black leading-none text-white">{formatNumber(totals?.pdv)}</span>
            <span className="text-[7px] font-bold uppercase tracking-wider text-rose-100/80">PV</span>
          </div>
          <div className="grid flex-1 grid-cols-1 gap-1">
            <span className="flex items-center justify-between rounded border border-sky-400/50 bg-sky-700/80 px-1.5 py-0.5 text-[9px] font-black text-sky-50">
              <span>PA</span>
              <span>{remainingAp}/{maxAp}</span>
            </span>
            <span className="flex items-center justify-between rounded border border-emerald-400/50 bg-emerald-700/80 px-1.5 py-0.5 text-[9px] font-black text-emerald-50">
              <span>PM</span>
              <span>{remainingPm}/{maxPm}</span>
            </span>
            <span className="flex items-center justify-between rounded border border-amber-400/50 bg-amber-700/80 px-1.5 py-0.5 text-[9px] font-black text-amber-50">
              <span>PO</span>
              <span>{formatNumber(totals?.range)}</span>
            </span>
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between text-[9px] font-bold uppercase tracking-wider text-amber-200/60">
          <span>Tour {started ? turn : '—'}</span>
          <span>{formatNumber(turnDamage)} ce tour</span>
        </div>
      </DofusHudWindow>

      <DofusHudWindow
        title="Sorts & arme"
        icon={Sparkles}
        initialStyle={{ left: '50%', bottom: 12, transform: 'translateX(-50%)' }}
        width="min(600px, calc(100vw - 24px))"
        zIndex={z.spells}
        onFocus={() => focus('spells')}
      >
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            aria-pressed={mode === 'move'}
            disabled={!started || finished || remainingPm <= 0 || moving}
            onClick={onMoveMode}
            aria-label="Déplacement"
            title="Déplacement"
            className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded border-2 transition ${
              mode === 'move' ? 'border-emerald-300 bg-emerald-500/20 text-emerald-100' : 'border-amber-900/60 bg-[#1a1410] text-amber-100/70'
            } disabled:opacity-40`}
          >
            <Footprints className="h-4 w-4" aria-hidden="true" />
            <span className="absolute -right-1 -top-1 rounded-full bg-emerald-600 px-1 text-[8px] font-black text-white">{remainingPm}</span>
          </button>

          <span className="ml-1 text-[9px] font-bold uppercase tracking-wider text-amber-200/50">Cible</span>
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
                {poutch.name} · {formatNumber(poutch.hp)}
              </button>
            );
          })}
          {!alivePoutchs.length && <span className="text-[9px] text-amber-100/50">Aucune cible vivante.</span>}
        </div>

        <div className="mt-1 grid grid-cols-6 gap-1 sm:grid-cols-8">
          {actions.map((action) => {
            const disabled = !started || finished || action.apCost > remainingAp || moving;
            const selected = selectedActionId === action.id;
            return (
              <button
                key={action.id}
                type="button"
                aria-pressed={selected}
                disabled={disabled}
                onClick={() => onSelectAction(action)}
                aria-label={`${action.name}, ${action.apCost} PA, portée ${action.minRange}–${action.range}`}
                title={`${action.name} · ${action.apCost} PA · portée ${action.minRange}–${action.range}`}
                className={`relative flex h-10 w-10 items-center justify-center rounded border-2 transition ${
                  selected ? 'border-amber-300 bg-amber-500/20' : 'border-amber-900/60 bg-[#1a1410]'
                } disabled:opacity-40`}
              >
                <ActionIcon action={action} />
                <span className="absolute -right-1 -top-1 rounded-full bg-sky-600 px-1 text-[8px] font-black text-white">{action.apCost}</span>
              </button>
            );
          })}
          {!actions.length && (
            <p className="col-span-full text-[10px] text-amber-100/50">Aucun sort ni arme. Équipe une arme ou choisis une classe avec des sorts.</p>
          )}
        </div>

        {selectedAction && selectedRanges ? (
          <div className="mt-1 rounded border border-amber-900/50 bg-black/30 p-1.5">
            <div className="flex flex-wrap items-center justify-between gap-1 text-[9px]">
              <span className="font-black text-amber-200">{selectedAction.name}</span>
              <span className="text-amber-100/60">
                {selectedAction.apCost} PA · {selectedAction.minRange}–{selectedAction.range} · {selectedAction.criticalChance}% crit · {rollLabel}
              </span>
            </div>
            <div className="mt-1 grid grid-cols-3 gap-1 text-center text-[9px]">
              <span className="rounded bg-black/40 px-1 py-0.5 text-slate-200">Normale {selectedRanges.normal.min}–{selectedRanges.normal.max}</span>
              <span className="rounded bg-black/40 px-1 py-0.5 text-amber-200">Critique {selectedRanges.critical.min}–{selectedRanges.critical.max}</span>
              <span className="rounded border border-emerald-400/40 bg-emerald-500/15 px-1 py-0.5 font-bold text-emerald-200">Appliqué {formatNumber(applied)}</span>
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-1">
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
        ) : (
          <p className="mt-1 text-[9px] text-amber-100/50">
            {finished ? 'Combat terminé.' : started ? 'Choisis un sort ou une arme, puis une cible.' : 'Place les combattants puis PRÊT.'}
          </p>
        )}

        {spellsLoading && <span className="mt-1 block text-[9px] text-amber-200/50">Chargement des sorts…</span>}
        {spellsError && <span className="mt-1 block text-[9px] text-red-300">Sorts indisponibles : l’arme équipée reste utilisable.</span>}
        {message && <p role="alert" className="mt-1 text-[10px] font-semibold text-red-300">{message}</p>}
      </DofusHudWindow>

      <DofusHudWindow
        title="Chat / Journal"
        icon={ScrollText}
        initialStyle={{ right: 12, bottom: 12 }}
        width="min(330px, calc(100vw - 24px))"
        zIndex={z.chat}
        onFocus={() => focus('chat')}
      >
        <div className="grid grid-cols-3 gap-1 text-center">
          <span className="rounded border border-amber-900/50 bg-black/40 px-1 py-0.5 text-[9px] font-bold text-amber-200/70">Tour {started ? turn : '—'}</span>
          <span className="rounded border border-amber-900/50 bg-black/40 px-1 py-0.5 text-[9px] font-bold text-amber-200/70">Tour {formatNumber(turnDamage)}</span>
          <span className="rounded border border-amber-900/50 bg-black/40 px-1 py-0.5 text-[9px] font-bold text-amber-200/70">Total {formatNumber(totalDamage)}</span>
        </div>
        <div ref={logRef} className="mt-1 max-h-32 space-y-0.5 overflow-y-auto pr-1" role="log" aria-live="polite">
          {log.length ? (
            log.slice(-14).map((entry) => (
              <p key={entry.id} className={`text-[9px] leading-tight ${KIND_STYLES[entry.kind] || KIND_STYLES.system}`}>
                <span className="font-bold">T{entry.turn}</span> {entry.text}
              </p>
            ))
          ) : (
            <p className="text-[9px] text-amber-100/40">Aucun coup joué.</p>
          )}
        </div>
      </DofusHudWindow>

      <DofusHudWindow
        title="Action"
        icon={Swords}
        initialStyle={{ right: 12, bottom: 270 }}
        width="min(220px, calc(100vw - 24px))"
        zIndex={z.ready}
        onFocus={() => focus('ready')}
      >
        {!started ? (
          <button
            type="button"
            onClick={onStart}
            disabled={moving}
            className="flex h-12 w-full items-center justify-center gap-2 rounded border-2 border-amber-200/80 bg-gradient-to-b from-amber-300 via-amber-400 to-amber-600 px-3 text-sm font-black uppercase tracking-wider text-amber-950 shadow-[0_0_18px_rgba(245,158,11,0.35)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Check className="h-4 w-4" aria-hidden="true" /> PRÊT
          </button>
        ) : (
          <button
            type="button"
            onClick={onEndTurn}
            disabled={finished || moving}
            className="flex h-12 w-full items-center justify-center gap-2 rounded border-2 border-amber-200/80 bg-gradient-to-b from-amber-300 via-amber-400 to-amber-600 px-3 text-sm font-black uppercase tracking-wider text-amber-950 shadow-[0_0_18px_rgba(245,158,11,0.35)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <SkipForward className="h-4 w-4" aria-hidden="true" /> {finished ? 'TERMINÉ' : 'FIN DE TOUR'}
          </button>
        )}
        <span className="mt-1 block text-center text-[9px] font-bold uppercase tracking-wider text-amber-200/50">
          Tour {started ? turn : '—'} · {formatNumber(turnDamage)} ce tour
        </span>
      </DofusHudWindow>
    </>
  );
}