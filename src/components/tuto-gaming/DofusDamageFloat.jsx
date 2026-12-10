import React, { useEffect, useRef } from 'react';
import { formatNumber } from '@/components/tuto-gaming/dofusCombat';

export default function DofusDamageFloat({ amount, critical, onDone }) {
  const doneRef = useRef(onDone);

  useEffect(() => {
    doneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const timer = setTimeout(() => doneRef.current?.(), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <span
      className={`dofus-damage-float pointer-events-none absolute z-30 whitespace-nowrap text-xl font-black ${critical ? 'text-amber-300' : 'text-red-300'}`}
      style={{ left: '50%', top: -22, textShadow: '0 2px 6px rgba(0,0,0,0.95)' }}
    >
      {critical ? 'Crit ' : ''}-{formatNumber(amount)}
    </span>
  );
}