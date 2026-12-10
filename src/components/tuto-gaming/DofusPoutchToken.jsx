import React from 'react';
import { Skull } from 'lucide-react';
import DofusDamageFloat from '@/components/tuto-gaming/DofusDamageFloat';
import { formatNumber } from '@/components/tuto-gaming/dofusCombat';

export default function DofusPoutchToken({
  poutch,
  index = 0,
  active = false,
  inRange = false,
  defeated = false,
  floating,
  onClick,
  onFloatingDone,
  left,
  top,
  size = 48,
  zIndex = 20,
}) {
  const creature = Math.max(26, size * 0.85);
  const hpPercent = poutch.maxHp > 0 ? Math.max(0, Math.min(100, (poutch.hp / poutch.maxHp) * 100)) : 0;
  const plateWidth = Math.max(68, size * 1.15);

  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        onClick?.();
      }}
      aria-label={`${poutch.name}, ${formatNumber(poutch.hp)} PV sur ${formatNumber(poutch.maxHp)}`}
      className="tap-sm group absolute flex flex-col items-center bg-transparent"
      style={{ left, top, transform: 'translate(-50%, -100%)', zIndex }}
    >
      <span className="relative block" style={{ width: creature, height: creature }}>
        {active && (
          <span className="absolute -inset-1 rounded-full border-2 border-amber-300/90 shadow-[0_0_18px_rgba(251,191,36,0.7)]" aria-hidden="true" />
        )}
        <span className="absolute -top-1 left-1 h-3 w-3 rotate-[-18deg] rounded-sm border border-rose-200 bg-rose-300" aria-hidden="true" />
        <span className="absolute -top-1 right-1 h-3 w-3 rotate-[18deg] rounded-sm border border-rose-200 bg-rose-300" aria-hidden="true" />
        <span
          className={`relative flex h-full w-full flex-col items-center justify-center rounded-full border-2 shadow-[0_5px_12px_rgba(0,0,0,0.65)] ${
            defeated
              ? 'border-slate-500 bg-slate-700 grayscale'
              : active
                ? 'border-amber-200 bg-gradient-to-b from-rose-200 via-rose-400 to-red-800'
                : inRange
                  ? 'border-amber-300 bg-gradient-to-b from-rose-300 via-rose-500 to-red-900'
                  : 'border-rose-200 bg-gradient-to-b from-rose-300 via-rose-500 to-red-900'
          }`}
        >
          <span className="absolute bottom-1 h-1/3 w-2/3 rounded-full bg-rose-100/20" aria-hidden="true" />
          <span className="relative flex gap-1" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-slate-950" />
            <span className="h-1.5 w-1.5 rounded-full bg-slate-950" />
          </span>
          <span className="relative mt-0.5 h-1 w-3 rounded-full bg-slate-900/80" aria-hidden="true" />
        </span>
        {defeated && <Skull className="absolute inset-0 m-auto h-5 w-5 text-white" aria-hidden="true" />}
        <span className="absolute -left-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full border border-amber-300/70 bg-black/80 text-[8px] font-black text-amber-100">
          {index + 1}
        </span>
      </span>

      <span className="mt-0.5 block" style={{ width: plateWidth }}>
        <span className="block rounded border border-amber-900/70 bg-black/80 px-1 py-0.5">
          <span className="flex items-center justify-between gap-1 text-[8px] font-bold text-amber-100/90">
            <span className="truncate">{poutch.name}</span>
            <span>{defeated ? 'K.O.' : formatNumber(poutch.hp)}</span>
          </span>
          <span className="mt-0.5 block h-1 overflow-hidden rounded-full bg-slate-800">
            <span className="block h-full rounded-full bg-gradient-to-r from-rose-500 to-emerald-400 transition-all" style={{ width: `${hpPercent}%` }} />
          </span>
        </span>
      </span>

      {floating && (
        <DofusDamageFloat
          key={floating.key}
          amount={floating.amount}
          critical={floating.critical}
          onDone={() => onFloatingDone?.(poutch.id)}
        />
      )}
    </button>
  );
}