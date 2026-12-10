import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Skull, Target } from 'lucide-react';
import { GRID_COLS, GRID_ROWS, PLAYER_ZONE, POUTCH_ZONE, cellKey } from '@/components/tuto-gaming/dofusCombat';

function DamageFloat({ amount, critical, onDone }) {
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
      className={`dofus-damage-float pointer-events-none absolute z-30 whitespace-nowrap text-lg font-black ${critical ? 'text-amber-300' : 'text-red-300'}`}
      style={{ left: '50%', top: -8 }}
    >
      {critical ? 'Crit ' : ''}-{amount}
    </span>
  );
}

export default function DofusIsoBoard({
  playerPos,
  poutchs = [],
  activePoutchIndex = 0,
  phase = 'placement',
  mode = 'move',
  reachable = new Set(),
  range = new Set(),
  onCellClick,
  onPoutchClick,
  floating = {},
  onFloatingDone,
  playerName = 'Aventurier',
  level = 200,
  finished = false,
}) {
  const [cellW, setCellW] = useState(() => {
    if (typeof window === 'undefined') return 48;
    const available = Math.max(240, Math.min(window.innerWidth - 80, 720));
    return Math.max(20, Math.min(48, Math.floor(available / GRID_COLS)));
  });

  useEffect(() => {
    const update = () => {
      const available = Math.max(240, Math.min(window.innerWidth - 80, 720));
      setCellW(Math.max(20, Math.min(48, Math.floor(available / GRID_COLS))));
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const cellH = cellW / 2;
  const boardW = GRID_COLS * cellW;
  const boardH = ((GRID_COLS + GRID_ROWS) * cellH) / 2 + 16;

  const cellPosition = (row, col) => ({
    left: (col - row) * (cellW / 2) + boardW / 2 - cellW / 2,
    top: (row + col) * (cellH / 2) + 8,
  });

  const cellCenter = (row, col) => ({
    left: (col - row) * (cellW / 2) + boardW / 2,
    top: (row + col) * (cellH / 2) + 8 + cellH / 2,
  });

  const cells = useMemo(() => {
    const result = [];
    for (let row = 0; row < GRID_ROWS; row += 1) {
      for (let col = 0; col < GRID_COLS; col += 1) {
        result.push({ row, col, key: cellKey(row, col) });
      }
    }
    return result;
  }, []);

  const poutchByCell = useMemo(() => {
    const map = new Map();
    poutchs.forEach((poutch, index) => {
      if (poutch.hp > 0) map.set(cellKey(poutch.pos.row, poutch.pos.col), index);
    });
    return map;
  }, [poutchs]);

  const tokens = useMemo(() => {
    const list = [];
    if (playerPos) list.push({ type: 'player', row: playerPos.row, col: playerPos.col });
    poutchs.forEach((poutch, index) => list.push({ type: 'poutch', index, row: poutch.pos.row, col: poutch.pos.col, poutch }));
    return list.sort((a, b) => (a.row + a.col) - (b.row + b.col) || a.row - b.row);
  }, [playerPos, poutchs]);

  return (
    <div className="space-y-3">
      <div data-theme-modal className="overflow-visible rounded-3xl border border-purple-500/30 bg-gradient-to-br from-slate-950 via-purple-950/40 to-slate-900 p-3 pt-16 shadow-[0_0_40px_rgba(88,28,135,0.35)]">
        <div className="relative mx-auto" style={{ width: boardW, height: boardH }}>
          {cells.map(({ row, col, key }) => {
            const playerZone = phase === 'placement' && PLAYER_ZONE.has(key);
            const poutchZone = phase === 'placement' && POUTCH_ZONE.has(key);
            const moveCell = phase === 'combat' && mode === 'move' && reachable.has(key);
            const rangeCell = phase === 'combat' && mode === 'cast' && range.has(key);
            const occupied = (playerPos?.row === row && playerPos?.col === col) || poutchByCell.has(key);
            let background = 'rgba(255,255,255,0.035)';
            if (playerZone) background = 'rgba(59,130,246,0.30)';
            if (poutchZone) background = 'rgba(239,68,68,0.26)';
            if (moveCell) background = 'rgba(34,211,238,0.28)';
            if (rangeCell) background = 'rgba(251,191,36,0.24)';
            if (occupied && !moveCell && !rangeCell && phase === 'combat') background = 'rgba(255,255,255,0.06)';
            const { left, top } = cellPosition(row, col);
            const interactive = !finished && (playerZone || poutchZone || moveCell || rangeCell);
            return (
              <button
                key={key}
                type="button"
                aria-label={`Case ${row + 1}-${col + 1}`}
                onClick={() => onCellClick?.(row, col)}
                className="absolute transition hover:brightness-150 focus-visible:brightness-150"
                style={{
                  left,
                  top,
                  width: cellW,
                  height: cellH,
                  background,
                  clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
                  boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)',
                  cursor: interactive ? 'pointer' : 'default',
                }}
              />
            );
          })}

          {tokens.map((token) => {
            const { left, top } = cellCenter(token.row, token.col);
            if (token.type === 'player') {
              return (
                <div
                  key="player"
                  className="pointer-events-none absolute z-20 flex flex-col items-center"
                  style={{ left, top, transform: 'translate(-50%, -85%)' }}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-cyan-300 bg-gradient-to-br from-cyan-500 to-blue-700 text-sm font-black text-white shadow-lg shadow-cyan-500/40">
                    {String(playerName || 'A').slice(0, 1).toUpperCase()}
                  </span>
                  <span className="mt-1 rounded-full bg-slate-950/90 px-1.5 py-0.5 text-[9px] font-bold text-cyan-200">Niv. {level}</span>
                </div>
              );
            }

            const poutch = token.poutch;
            const isActive = token.index === activePoutchIndex;
            const inRange = phase === 'combat' && mode === 'cast' && range.has(cellKey(token.row, token.col));
            const defeated = poutch.hp <= 0;
            const hpPercent = poutch.maxHp > 0 ? Math.max(0, Math.min(100, (poutch.hp / poutch.maxHp) * 100)) : 0;
            return (
              <div
                key={poutch.id}
                className="absolute z-20 flex cursor-pointer flex-col items-center"
                style={{ left, top, transform: 'translate(-50%, -90%)' }}
                onClick={(event) => {
                  event.stopPropagation();
                  onPoutchClick?.(token.index);
                }}
              >
                <button
                  type="button"
                  aria-label={`${poutch.name}, ${poutch.hp} PV sur ${poutch.maxHp}`}
                  onClick={(event) => {
                    event.stopPropagation();
                    onPoutchClick?.(token.index);
                  }}
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 text-white shadow-lg transition ${
                    defeated
                      ? 'border-slate-600 bg-slate-700 opacity-50 grayscale'
                      : isActive
                        ? 'border-red-300 bg-gradient-to-br from-rose-500 to-purple-800 shadow-red-500/40'
                        : inRange
                          ? 'border-amber-300 bg-gradient-to-br from-fuchsia-500 to-purple-800 shadow-amber-400/30'
                          : 'border-fuchsia-300/70 bg-gradient-to-br from-purple-500 to-slate-900 shadow-purple-500/30'
                  }`}
                >
                  {defeated ? <Skull className="h-5 w-5" aria-hidden="true" /> : <Target className="h-5 w-5" aria-hidden="true" />}
                </button>
                <div className="mt-1 w-20 rounded-full bg-slate-950/90 px-1.5 py-1">
                  <div className="flex items-center justify-between text-[8px] font-bold text-slate-200">
                    <span>{poutch.name}</span>
                    <span>{defeated ? 'K.O.' : poutch.hp}</span>
                  </div>
                  <div className="mt-0.5 h-1 overflow-hidden rounded-full bg-slate-700">
                    <div className="h-full rounded-full bg-gradient-to-r from-red-400 to-emerald-400 transition-all" style={{ width: `${hpPercent}%` }} />
                  </div>
                </div>
                {floating[poutch.id] && (
                  <DamageFloat
                    key={floating[poutch.id].key}
                    amount={floating[poutch.id].amount}
                    critical={floating[poutch.id].critical}
                    onDone={() => onFloatingDone?.(poutch.id)}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 text-[10px] text-muted-foreground">
        <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm bg-blue-500" /> Zone joueur</span>
        <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm bg-red-500" /> Zone Poutch</span>
        <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm bg-cyan-400" /> Déplacement</span>
        <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm bg-amber-400" /> Portée</span>
      </div>
    </div>
  );
}