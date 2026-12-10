import React from 'react';
import { RotateCcw, Shield } from 'lucide-react';
import { RESISTANCE_ROWS } from '@/components/tuto-gaming/dofusPoutchMath';

export default function DofusPoutchCard({ poutch, onChange, onResetTurn, onResetPv, damageTotal, remainingAp, maxAp }) {
  const updateResistance = (id, field, value) => {
    onChange({
      resistance: {
        ...poutch.resistance,
        [id]: {
          ...poutch.resistance[id],
          [field]: Math.max(0, Number(value) || 0),
        },
      },
    });
  };

  return (
    <section className="space-y-4 rounded-xl border bg-background/60 p-4">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" aria-hidden="true" />
          <h3 className="font-bold">Poutch</h3>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={onResetTurn} className="flex items-center gap-1.5 rounded-lg border bg-background px-2.5 py-1.5 text-xs font-semibold">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Tour
          </button>
          <button type="button" onClick={onResetPv} className="flex items-center gap-1.5 rounded-lg border bg-background px-2.5 py-1.5 text-xs font-semibold">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            PV
          </button>
        </div>
      </header>

      <div className="grid gap-2 sm:grid-cols-3">
        <div className="rounded-lg bg-muted p-2">
          <p className="text-[11px] text-muted-foreground">PV actuels</p>
          <p className="text-xl font-black">{poutch.infinitePv ? '∞' : poutch.currentPv}</p>
        </div>
        <div className="rounded-lg bg-muted p-2">
          <p className="text-[11px] text-muted-foreground">Dégâts du tour</p>
          <p className="text-xl font-black text-primary">{damageTotal}</p>
        </div>
        <div className="rounded-lg bg-muted p-2">
          <p className="text-[11px] text-muted-foreground">PA restants</p>
          <p className="text-xl font-black">{remainingAp}/{maxAp}</p>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <label className="text-xs font-semibold text-muted-foreground">
          PV maximum
          <input
            type="number"
            min="1"
            value={poutch.pv}
            disabled={poutch.infinitePv}
            onChange={(event) => {
              const value = Math.max(1, Number(event.target.value) || 1);
              onChange({ pv: value, currentPv: poutch.infinitePv ? Infinity : value });
            }}
            className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground disabled:opacity-50"
          />
        </label>
        <label className="flex items-center gap-2 self-end rounded-lg border bg-background px-3 py-2 text-sm font-semibold">
          <input
            type="checkbox"
            checked={poutch.infinitePv}
            onChange={(event) => onChange({ infinitePv: event.target.checked, currentPv: event.target.checked ? Infinity : poutch.pv })}
          />
          PV infinis
        </label>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[20rem] text-xs">
          <caption className="sr-only">Résistances du Poutch</caption>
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
                      value={poutch.resistance[id]?.[field] ?? 0}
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

      <p className="text-[11px] text-muted-foreground">Les résistances critiques, mêlée et distance s’ajoutent à la résistance élémentaire.</p>
    </section>
  );
}