import React from 'react';
import { Settings2, X } from 'lucide-react';
import { RESISTANCE_ROWS } from '@/components/tuto-gaming/dofusPoutchMath';
import { formatNumber } from '@/components/tuto-gaming/dofusCombat';

export default function DofusPoutchSettings({
  count,
  configs = [],
  poutchs = [],
  selectedIndex = 0,
  onSelect,
  onCountChange,
  onConfigChange,
  onClose,
}) {
  const safeIndex = Math.min(Math.max(0, selectedIndex), Math.max(0, configs.length - 1));
  const config = configs[safeIndex] || { hp: 10000, resistance: {} };

  const updateResistance = (id, field, value) => {
    onConfigChange(safeIndex, {
      resistance: {
        ...config.resistance,
        [id]: { ...(config.resistance?.[id] || {}), [field]: Math.max(0, Number(value) || 0) },
      },
    });
  };

  return (
    <section className="space-y-4 rounded-2xl border border-purple-500/30 bg-card p-4">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Settings2 className="h-5 w-5 text-primary" aria-hidden="true" />
          <div>
            <h3 className="font-bold">Réglages des Poutchs</h3>
            <p className="text-xs text-muted-foreground">PV et résistances du Poutch sélectionné.</p>
          </div>
        </div>
        {onClose && (
          <button type="button" onClick={onClose} aria-label="Fermer les réglages" className="rounded-lg border p-2">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </header>

      <div className="grid gap-3 sm:grid-cols-[10rem_1fr]">
        <label className="text-xs font-semibold text-muted-foreground">
          Nombre de Poutchs
          <select
            value={count}
            onChange={(event) => onCountChange(Number(event.target.value))}
            className="mt-1 w-full rounded-lg border bg-background px-2 py-2 text-sm text-foreground"
          >
            {[1, 2, 3, 4].map((value) => (
              <option key={value} value={value}>{value}</option>
            ))}
          </select>
        </label>
        <div className="flex flex-wrap items-end gap-2">
          {configs.map((value, index) => (
            <button
              key={index}
              type="button"
              aria-pressed={safeIndex === index}
              onClick={() => onSelect(index)}
              className={`rounded-lg border px-3 py-2 text-xs font-semibold ${safeIndex === index ? 'bg-primary text-primary-foreground' : 'bg-background'}`}
            >
              Poutch {index + 1}
              <span className="block text-[10px] font-normal opacity-80">
                {poutchs[index] ? `${formatNumber(poutchs[index].hp)} / ${formatNumber(poutchs[index].maxHp)} PV` : 'PV'}
              </span>
            </button>
          ))}
        </div>
      </div>

      <label className="block text-xs font-semibold text-muted-foreground">
        PV maximum
        <input
          type="number"
          min="1"
          value={config.hp}
          onChange={(event) => onConfigChange(safeIndex, { hp: Math.max(1, Number(event.target.value) || 1) })}
          className="mt-1 w-full max-w-[12rem] rounded-lg border bg-background px-3 py-2 text-sm text-foreground"
        />
      </label>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[22rem] text-xs">
          <caption className="sr-only">Résistances du Poutch sélectionné</caption>
          <thead>
            <tr className="text-muted-foreground">
              <th className="py-2 text-left">Type</th>
              <th>%</th>
              <th>Fixe</th>
            </tr>
          </thead>
          <tbody>
            {RESISTANCE_ROWS.map(({ id, label }) => (
              <tr key={id}>
                <th className="py-1 text-left font-medium">{label}</th>
                {['percent', 'flat'].map((field) => (
                  <td key={field} className="px-1">
                    <input
                      aria-label={`${label} ${field === 'percent' ? 'pourcentage' : 'fixe'}`}
                      type="number"
                      min="0"
                      value={config.resistance?.[id]?.[field] ?? 0}
                      onChange={(event) => updateResistance(id, field, event.target.value)}
                      className="w-16 rounded border bg-background px-1.5 py-1 text-right"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-[11px] text-muted-foreground">
        Les résistances critiques, mêlée et distance s’ajoutent à la résistance élémentaire. Modifier le nombre de Poutchs réinitialise le combat.
      </p>
    </section>
  );
}