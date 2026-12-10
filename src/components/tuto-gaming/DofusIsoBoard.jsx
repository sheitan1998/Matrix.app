import React, { useMemo } from 'react';
import { Droplets } from 'lucide-react';
import DofusEntityToken from '@/components/tuto-gaming/DofusEntityToken';
import DofusPoutchToken from '@/components/tuto-gaming/DofusPoutchToken';
import { GRID_COLS, GRID_ROWS, PLAYER_ZONE, POUTCH_ZONE, POOL_CELLS, cellKey } from '@/components/tuto-gaming/dofusCombat';
import { DEFAULT_GRID_CALIBRATION, gridCalibrationStyle } from '@/components/tuto-gaming/dofusGridCalibration';
import { SANCTUARY_ASPECT, SANCTUARY_FLOOR, SANCTUARY_IMAGE } from '@/lib/dofusSanctuary';

const DIAMOND_CLIP = 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)';
const CELL_TINT = 'rgba(12, 10, 8, 0.18)';
const CELL_BORDER = 'inset 0 0 0 1px rgba(255, 246, 224, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.08)';
const POOL_TINT = 'rgba(4, 32, 40, 0.34)';
const POOL_BORDER = 'inset 0 0 0 1px rgba(103, 232, 249, 0.48)';

export default function DofusIsoBoard({
  playerPos,
  allies = [],
  selectedEntity = 'player',
  onEntityClick,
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
  breed,
  variant,
  availableWidth,
  availableHeight,
  calibration = DEFAULT_GRID_CALIBRATION,
}) {
  const fallbackWidth = typeof window !== 'undefined' ? Math.min(window.innerWidth - 32, 1200) : 900;
  const fallbackHeight = typeof window !== 'undefined' ? Math.min(window.innerHeight - 300, 760) : 620;
  const width = Math.max(320, Number(availableWidth) || fallbackWidth);
  const height = Math.max(240, Number(availableHeight) || fallbackHeight);

  const boardW = Math.max(300, Math.min(width - 28, (height - 24) * SANCTUARY_ASPECT));
  const boardH = boardW / SANCTUARY_ASPECT;

  const floorLeft = boardW * SANCTUARY_FLOOR.left;
  const floorTop = boardH * SANCTUARY_FLOOR.top;
  const floorW = boardW * SANCTUARY_FLOOR.width;
  const floorH = boardH * SANCTUARY_FLOOR.height;

  const cellW = floorW / GRID_COLS;
  const cellH = floorH / GRID_ROWS;

  const cellPosition = (row, col) => ({
    left: (col - row) * (cellW / 2) + floorW / 2 - cellW / 2,
    top: (row + col) * (cellH / 2),
  });

  const cellCenter = (row, col) => ({
    left: (col - row) * (cellW / 2) + floorW / 2,
    top: (row + col) * (cellH / 2) + cellH / 2,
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

  const selectedAlly = allies.find((ally) => ally.id === selectedEntity);
  const selectedPos = selectedEntity === 'player' ? playerPos : selectedAlly?.pos || playerPos;
  const selectedCellKey = selectedPos ? cellKey(selectedPos.row, selectedPos.col) : null;
  const activePoutch = poutchs[activePoutchIndex];
  const activePoutchCellKey = activePoutch ? cellKey(activePoutch.pos.row, activePoutch.pos.col) : null;

  const selectedVariant = breed?.variants?.find((value) => value.id === variant) || breed?.variants?.[0];
  const playerImage = breed?.artworkDataUrl || selectedVariant?.img || null;

  const tokens = useMemo(() => {
    const list = [];
    if (playerPos) {
      list.push({
        type: 'player',
        id: 'player',
        row: playerPos.row,
        col: playerPos.col,
        name: playerName,
        level,
        image: playerImage,
      });
    }
    allies.forEach((ally) => {
      list.push({ type: 'ally', id: ally.id, row: ally.pos.row, col: ally.pos.col, name: ally.name });
    });
    poutchs.forEach((poutch, index) => {
      list.push({ type: 'poutch', id: poutch.id, row: poutch.pos.row, col: poutch.pos.col, index, poutch });
    });
    return list.sort((a, b) => (a.row + a.col) - (b.row + b.col) || a.row - b.row);
  }, [playerPos, allies, poutchs, playerName, level, playerImage]);

  const poolTop = cellPosition(5, 5);
  const poolLeft = cellPosition(6, 5);
  const poolRight = cellPosition(5, 6);
  const poolBottom = cellPosition(6, 6);
  const poolBox = {
    left: poolLeft.left,
    top: poolTop.top,
    width: poolRight.left + cellW - poolLeft.left,
    height: poolBottom.top + cellH - poolTop.top,
  };

  return (
    <div
      className="relative select-none"
      style={{ width: boardW, height: boardH }}
      role="group"
      aria-label="Arène de combat Dofus — sanctuaire avec bassin central"
    >
      <img
        src={SANCTUARY_IMAGE}
        alt="Sanctuaire isométrique avec murs, piliers, bannières et bassin central"
        loading="eager"
        fetchPriority="high"
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain"
      />

      <div
        className="absolute"
        style={{
          left: floorLeft,
          top: floorTop,
          width: floorW,
          height: floorH,
          zIndex: 3,
          ...gridCalibrationStyle(calibration),
        }}
      >
        {cells.map(({ row, col, key }) => {
          const pool = POOL_CELLS.has(key);
          const playerZone = !pool && phase === 'placement' && PLAYER_ZONE.has(key);
          const poutchZone = !pool && phase === 'placement' && POUTCH_ZONE.has(key);
          const moveCell = !pool && phase === 'combat' && mode === 'move' && reachable.has(key);
          const rangeCell = !pool && phase === 'combat' && mode === 'cast' && range.has(key);
          const layers = [];
          if (pool) layers.push(POOL_TINT);
          if (!pool && selectedCellKey === key) layers.push('rgba(34, 211, 238, 0.4)');
          if (!pool && activePoutchCellKey === key) layers.push('rgba(251, 191, 36, 0.32)');
          if (playerZone) layers.push('rgba(37, 99, 235, 0.34)');
          if (poutchZone) layers.push('rgba(220, 38, 38, 0.32)');
          if (moveCell) layers.push('rgba(34, 211, 238, 0.4)');
          if (rangeCell) layers.push('rgba(251, 191, 36, 0.4)');
          const background = layers.length
            ? `${layers.map((color) => `linear-gradient(${color}, ${color})`).join(', ')}, ${CELL_TINT}`
            : CELL_TINT;
          const interactive = !finished && (pool || playerZone || poutchZone || moveCell || rangeCell);
          const zoneLabel = pool
            ? ' bassin central non marchable'
            : playerZone
              ? ' zone joueur'
              : poutchZone
                ? ' zone Poutch'
                : moveCell
                  ? ' déplacement'
                  : rangeCell
                    ? ' portée'
                    : '';
          const { left, top } = cellPosition(row, col);
          return (
            <button
              key={key}
              type="button"
              aria-label={`Case ${row + 1}-${col + 1}${zoneLabel}`}
              onClick={() => onCellClick?.(row, col)}
              className="tap-sm absolute transition hover:brightness-125 focus-visible:brightness-125"
              style={{
                left,
                top,
                width: cellW,
                height: cellH,
                background,
                clipPath: DIAMOND_CLIP,
                boxShadow: pool ? POOL_BORDER : CELL_BORDER,
                cursor: pool ? 'not-allowed' : interactive ? 'pointer' : 'default',
              }}
            />
          );
        })}

        <div
          className="pointer-events-none absolute flex flex-col items-center justify-center gap-0.5 text-cyan-100/85"
          style={{
            left: poolBox.left,
            top: poolBox.top,
            width: poolBox.width,
            height: poolBox.height,
            clipPath: DIAMOND_CLIP,
            background: 'linear-gradient(135deg, rgba(8, 47, 58, 0.35), rgba(3, 24, 30, 0.55))',
            boxShadow: 'inset 0 0 0 1px rgba(103, 232, 249, 0.45)',
            zIndex: 5,
          }}
          aria-hidden="true"
        >
          <Droplets className="h-3 w-3" aria-hidden="true" />
          <span className="text-[7px] font-black uppercase tracking-wider">Bassin</span>
        </div>

        {tokens.map((token) => {
          const { left, top } = cellCenter(token.row, token.col);
          const zIndex = 20 + token.row + token.col;
          if (token.type === 'poutch') {
            const poutch = token.poutch;
            return (
              <DofusPoutchToken
                key={token.id}
                poutch={poutch}
                index={token.index}
                active={token.index === activePoutchIndex}
                inRange={phase === 'combat' && mode === 'cast' && range.has(cellKey(token.row, token.col))}
                defeated={poutch.hp <= 0}
                floating={floating[poutch.id]}
                onClick={() => onPoutchClick?.(token.index)}
                onFloatingDone={onFloatingDone}
                left={left}
                top={top}
                size={cellW}
                zIndex={zIndex}
              />
            );
          }

          return (
            <DofusEntityToken
              key={token.id}
              type={token.type}
              name={token.name}
              level={token.level}
              image={token.image}
              selected={selectedEntity === token.id}
              onClick={() => onEntityClick?.(token.id)}
              left={left}
              top={top}
              size={cellW}
              zIndex={zIndex}
            />
          );
        })}
      </div>
    </div>
  );
}