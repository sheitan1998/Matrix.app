import React from 'react';
import { Crosshair, RotateCcw, X } from 'lucide-react';

const FIELDS = [
  { key: 'offsetX', label: 'Décalage X', min: -20, max: 20, step: 0.5, suffix: '%' },
  { key: 'offsetY', label: 'Décalage Y', min: -20, max: 20, step: 0.5, suffix: '%' },
  { key: 'scaleX', label: 'Largeur', min: 70, max: 130, step: 0.5, suffix: '%' },
  { key: 'scaleY', label: 'Hauteur', min: 70, max: 130, step: 0.5, suffix: '%' },
  { key: 'rotation', label: 'Inclinaison', min: -12, max: 12, step: 0.5, suffix: '°' },
];

export default function DofusGridCalibration({ value, onChange, onReset, onClose }) {
  return (
    <div className="rounded-xl border border-amber-700/60 bg-[#100b07]/95 p-3 text-amber-100 shadow-2xl backdrop-blur" data-theme-modal>
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-amber-200">
          <Crosshair className="h-3.5 w-3.5" aria-hidden="true" />
          Calage de la grille
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer le calage"
          className="tap-sm flex h-6 w-6 items-center justify-center rounded text-amber-100/60 transition hover:text-amber-100"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <p className="mb-3 text-[9px] leading-snug text-amber-100/50">
        Ajuste le damier sur les dalles du sol. Le bassin central reste bloqué.
      </p>

      <div className="space-y-2">
        {FIELDS.map(({ key, label, min, max, step, suffix }) => (
          <label key={key} className="grid gap-1">
            <span className="flex items-center justify-between text-[9px] font-bold text-amber-100/70">
              <span>{label}</span>
              <span className="font-mono text-amber-200">
                {Number(value?.[key] || 0).toFixed(1)}
                {suffix}
              </span>
            </span>
            <input
              type="range"
              min={min}
              max={max}
              step={step}
              value={Number(value?.[key]) || 0}
              onChange={(event) => onChange({ ...value, [key]: Number(event.target.value) })}
              aria-label={label}
              className="h-1.5 w-full cursor-pointer accent-amber-400"
            />
          </label>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-1 rounded border border-amber-800/70 bg-[#1a120b] px-2 py-1 text-[9px] font-bold text-amber-100/80 transition hover:text-amber-100"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          Réinitialiser
        </button>
        <span className="text-[9px] text-amber-100/40">Damier 12 × 12</span>
      </div>
    </div>
  );
}