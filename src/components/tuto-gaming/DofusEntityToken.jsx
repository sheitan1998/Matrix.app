import React, { useEffect, useState } from 'react';
import { Shield } from 'lucide-react';

export default function DofusEntityToken({
  type = 'player',
  name = 'Aventurier',
  level = 200,
  image,
  crop = 'left',
  selected = false,
  running = false,
  onClick,
  left,
  top,
  size = 48,
  zIndex = 20,
}) {
  const [failed, setFailed] = useState(false);
  const isPlayer = type === 'player';
  const figureHeight = isPlayer ? Math.max(54, size * 1.45) : Math.max(30, size * 0.7);
  const figureWidth = figureHeight * 0.45;
  const badgeSize = isPlayer ? Math.max(30, size * 0.56) : Math.max(26, size * 0.54);

  useEffect(() => {
    setFailed(false);
  }, [image]);

  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        onClick?.();
      }}
      aria-label={isPlayer ? `${name}, niveau ${level}` : name}
      aria-pressed={selected}
      className={`tap-sm group absolute flex flex-col items-center bg-transparent ${running ? 'dofus-token-running' : ''}`}
      style={{ left, top, transform: 'translate(-50%, -100%)', zIndex, transition: 'left 165ms linear, top 165ms linear' }}
    >
      <span className="relative flex flex-col items-center">
        <span className="absolute bottom-0 h-2 w-8 rounded-full bg-black/60 blur-[2px]" aria-hidden="true" />
        {selected && <span className="absolute bottom-0 h-3 w-10 rounded-full bg-cyan-400/45 blur-md" aria-hidden="true" />}

        {isPlayer && image && !failed ? (
          <span
            className={`dofus-token-figure relative z-10 overflow-hidden ${selected ? 'drop-shadow-[0_0_10px_rgba(34,211,238,0.9)]' : ''}`}
            style={{ height: figureHeight, width: figureWidth }}
          >
            <img
              src={image}
              alt=""
              loading="eager"
              onError={() => setFailed(true)}
              className={`absolute top-0 h-full w-auto max-w-none object-contain drop-shadow-[0_6px_6px_rgba(0,0,0,0.7)] ${crop === 'right' ? 'right-0' : 'left-0'}`}
            />
          </span>
        ) : isPlayer ? (
          <span
            className={`relative z-10 flex items-center justify-center rounded-full border-2 text-sm font-black text-white shadow-lg ${
              selected
                ? 'border-cyan-200 bg-gradient-to-br from-cyan-400 to-blue-800 shadow-cyan-500/40'
                : 'border-cyan-300/80 bg-gradient-to-br from-cyan-500 to-blue-800'
            }`}
            style={{ width: badgeSize, height: badgeSize }}
          >
            {String(name || 'A').slice(0, 1).toUpperCase()}
          </span>
        ) : (
          <span
            className={`relative z-10 flex items-center justify-center rounded-full border-2 text-white shadow-lg ${
              selected
                ? 'border-cyan-200 bg-gradient-to-br from-cyan-400 to-blue-800 shadow-cyan-500/40'
                : 'border-cyan-300/70 bg-gradient-to-br from-sky-500 to-blue-900'
            }`}
            style={{ width: badgeSize, height: badgeSize }}
          >
            <Shield className="h-4 w-4" aria-hidden="true" />
          </span>
        )}

        <span className="relative z-10 -mt-1 rounded-full border border-amber-900/60 bg-black/80 px-1.5 py-0.5 text-[8px] font-bold text-amber-100">
          {isPlayer ? `Niv. ${level}` : name}
        </span>
      </span>
    </button>
  );
}