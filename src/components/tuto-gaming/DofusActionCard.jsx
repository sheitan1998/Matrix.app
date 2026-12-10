import React from 'react';
import { Sparkles, Swords } from 'lucide-react';

export default function DofusActionCard({ action, normal, critical, remainingAp, onCast, levels, levelId, onLevelChange }) {
  const disabled = action.apCost > remainingAp;
  const Icon = action.kind === 'weapon' ? Swords : Sparkles;

  return (
    <article className="rounded-xl border bg-card p-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex min-w-0 items-start gap-2">
          <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <div className="min-w-0">
            <h4 className="truncate text-sm font-bold">{action.name}</h4>
            <p className="text-[11px] text-muted-foreground">
              {action.apCost} PA · portée {action.minRange}–{action.range} · {action.criticalChance}% critique
            </p>
          </div>
        </div>
        {levels?.length > 1 && (
          <select
            aria-label={`Rang de ${action.name}`}
            value={levelId}
            onChange={(event) => onLevelChange(Number(event.target.value))}
            className="rounded-lg border bg-background px-2 py-1 text-xs"
          >
            {levels.map((level) => (
              <option key={level.id} value={level.id}>
                Rang {level.grade} · niv. {level.minPlayerLevel}
              </option>
            ))}
          </select>
        )}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-lg bg-muted px-2 py-1.5">
          <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Normal</p>
          <p className="font-black">{normal.min}–{normal.max}</p>
          <p className="text-[10px] text-muted-foreground">moy. {normal.average}</p>
        </div>
        <div className="rounded-lg bg-muted px-2 py-1.5">
          <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Critique</p>
          <p className="font-black">{critical.min}–{critical.max}</p>
          <p className="text-[10px] text-muted-foreground">moy. {critical.average}</p>
        </div>
      </div>

      {action.lines?.length > 0 && (
        <p className="mt-2 line-clamp-2 text-[11px] text-muted-foreground">
          {action.lines.map((line) => line.label).join(' · ')}
        </p>
      )}

      <button
        type="button"
        disabled={disabled}
        onClick={() => onCast(action)}
        className="mt-3 w-full rounded-lg bg-primary px-3 py-2 text-sm font-bold text-primary-foreground disabled:opacity-40"
      >
        {disabled ? 'PA insuffisants' : 'Lancer'}
      </button>
    </article>
  );
}