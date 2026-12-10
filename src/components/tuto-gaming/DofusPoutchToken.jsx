import React, { useEffect, useState } from 'react';
import { Skull } from 'lucide-react';
import DofusDamageFloat from '@/components/tuto-gaming/DofusDamageFloat';
import DofusPoutchIngball from '@/components/tuto-gaming/DofusPoutchIngball';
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
  const [hit, setHit] = useState(false);

  useEffect(() => {
    if (!floating?.key) return undefined;
    setHit(true);
    const timer = setTimeout(() => setHit(false), 340);
    return () => clearTimeout(timer);
  }, [floating?.key]);

  const creature = Math.max(44, size * 1.15);
  const hpPercent = poutch.maxHp > 0 ? Math.max(0, Math.min(100, (poutch.hp / poutch.maxHp) * 100)) : 0;
  const plateWidth = Math.max(86, size * 1.4);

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
      <span className="relative flex flex-col items-center">
        <span className="absolute bottom-0 h-2 rounded-full bg-black/60 blur-[2px]" style={{ width: creature * 0.7 }} aria-hidden="true" />
        {active && (
          <span className="absolute -inset-1 rounded-xl border-2 border-amber-300/80 shadow-[0_0_18px_rgba(251,191,36,0.65)]" aria-hidden="true" />
        )}
        {inRange && !active && <span className="absolute -inset-1 rounded-xl border border-amber-300/50" aria-hidden="true" />}

        <DofusPoutchIngball size={creature} active={active} inRange={inRange} defeated={defeated} hit={hit} />

        {defeated && <Skull className="absolute inset-0 m-auto h-6 w-6 text-white drop-shadow" aria-hidden="true" />}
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