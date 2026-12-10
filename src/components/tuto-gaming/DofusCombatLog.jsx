import React, { useEffect, useRef } from 'react';
import { Flag, Footprints, ScrollText, Swords, Trophy } from 'lucide-react';
import { formatNumber } from '@/components/tuto-gaming/dofusCombat';

const KIND_STYLES = {
  system: 'text-muted-foreground',
  move: 'text-cyan-400',
  cast: 'text-amber-300',
  critical: 'text-orange-400',
  turn: 'text-violet-300',
  victory: 'text-emerald-400',
};

const KIND_ICONS = {
  move: Footprints,
  cast: Swords,
  critical: Swords,
  turn: Flag,
  victory: Trophy,
  system: ScrollText,
};

export default function DofusCombatLog({ log = [], turnHistory = [], turnDamage = 0, totalDamage = 0, turn = 1, started = false }) {
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [log.length]);

  return (
    <aside className="space-y-3 rounded-2xl border border-purple-500/20 bg-card p-4">
      <header className="flex items-center gap-2">
        <ScrollText className="h-5 w-5 text-primary" aria-hidden="true" />
        <div>
          <h3 className="font-bold">Journal du combat</h3>
          <p className="text-xs text-muted-foreground">Coups, déplacements et fins de tour.</p>
        </div>
      </header>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-lg bg-muted p-2">
          <p className="text-[10px] text-muted-foreground">Tour</p>
          <p className="text-lg font-black">{started ? turn : '—'}</p>
        </div>
        <div className="rounded-lg bg-muted p-2">
          <p className="text-[10px] text-muted-foreground">Dégâts du tour</p>
          <p className="text-lg font-black text-primary">{formatNumber(turnDamage)}</p>
        </div>
        <div className="rounded-lg bg-muted p-2">
          <p className="text-[10px] text-muted-foreground">Total</p>
          <p className="text-lg font-black">{formatNumber(totalDamage)}</p>
        </div>
      </div>

      <div ref={listRef} className="max-h-[22rem] space-y-1.5 overflow-y-auto pr-1" role="log" aria-live="polite">
        {log.length === 0 ? (
          <p className="text-sm text-muted-foreground">Le combat n’a pas encore commencé.</p>
        ) : (
          log.map((entry) => {
            const Icon = KIND_ICONS[entry.kind] || ScrollText;
            return (
              <p key={entry.id} className="flex items-start gap-2 rounded-lg bg-muted/60 px-2 py-1.5 text-xs text-foreground">
                <Icon className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${KIND_STYLES[entry.kind] || KIND_STYLES.system}`} aria-hidden="true" />
                <span><strong className="mr-1">T{entry.turn}</strong>{entry.text}</span>
              </p>
            );
          })
        )}
      </div>

      <div>
        <h4 className="mb-2 text-xs font-semibold text-muted-foreground">Dégâts par tour</h4>
        {turnHistory.length === 0 ? (
          <p className="text-xs text-muted-foreground">Aucun tour terminé.</p>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {turnHistory.map((entry) => (
              <span key={entry.turn} className="rounded-full border bg-background px-2 py-1 text-[11px]">
                <strong>T{entry.turn}</strong> · {formatNumber(entry.damage)}
              </span>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}