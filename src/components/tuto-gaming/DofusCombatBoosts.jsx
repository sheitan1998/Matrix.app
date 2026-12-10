import React from 'react';
import { Flame } from 'lucide-react';

const FIELDS = [
  ['ap', '+PA'],
  ['power', '+Puissance'],
  ['damage', '+Dommages'],
  ['critical', '+Critiques'],
  ['vulnerability', 'Vulnérabilité %'],
];

export default function DofusCombatBoosts({ boosts, onChange, remainingAp, maxAp, criticalMode, onCriticalModeChange, rollMode, onRollModeChange }) {
  return (
    <section className="space-y-4 rounded-xl border bg-background/60 p-4">
      <header className="flex items-center gap-2">
        <Flame className="h-5 w-5 text-primary" aria-hidden="true" />
        <h3 className="font-bold">Boosts du tour</h3>
      </header>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {FIELDS.map(([key, label]) => (
          <label key={key} className="text-[11px] font-semibold text-muted-foreground">
            {label}
            <input
              type="number"
              min="0"
              value={boosts[key] ?? 0}
              onChange={(event) => onChange({ [key]: Math.max(0, Number(event.target.value) || 0) })}
              className="mt-1 w-full rounded-lg border bg-background px-2 py-2 text-sm text-foreground"
            />
          </label>
        ))}
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <div>
          <p className="mb-1 text-[11px] font-semibold text-muted-foreground">Coup</p>
          <div role="group" aria-label="Coup critique" className="flex gap-2">
            {['normal', 'critical'].map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={criticalMode === mode}
                onClick={() => onCriticalModeChange(mode)}
                className={`flex-1 rounded-lg border px-2 py-2 text-xs font-semibold ${criticalMode === mode ? 'bg-primary text-primary-foreground' : 'bg-background'}`}
              >
                {mode === 'normal' ? 'Normal' : 'Critique'}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-1 text-[11px] font-semibold text-muted-foreground">Jet appliqué</p>
          <div role="group" aria-label="Jet de dégâts" className="flex gap-2">
            {['min', 'average', 'max'].map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={rollMode === mode}
                onClick={() => onRollModeChange(mode)}
                className={`flex-1 rounded-lg border px-2 py-2 text-xs font-semibold ${rollMode === mode ? 'bg-primary text-primary-foreground' : 'bg-background'}`}
              >
                {mode === 'min' ? 'Min' : mode === 'max' ? 'Max' : 'Moyen'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="text-[11px] text-muted-foreground">+Critiques s’ajoute aux dégâts critiques ; le mode Normal/Critique choisit le jet appliqué.</p>
      <p className="rounded-lg bg-muted px-3 py-2 text-sm">PA du tour : <strong>{remainingAp}/{maxAp}</strong></p>
    </section>
  );
}