import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Maximize2, ZoomIn, ZoomOut } from 'lucide-react';
import DofusEntityToken from '@/components/tuto-gaming/DofusEntityToken';
import DofusPoutchToken from '@/components/tuto-gaming/DofusPoutchToken';
import { GRID_COLS, GRID_ROWS, PLAYER_ZONE, POUTCH_ZONE, POOL_CELLS, cellKey } from '@/components/tuto-gaming/dofusCombat';
import { DEFAULT_GRID_CALIBRATION, gridCalibrationStyle } from '@/components/tuto-gaming/dofusGridCalibration';
import { SANCTUARY_ASPECT, SANCTUARY_FLOOR, SANCTUARY_FLOOR_CORNERS, SANCTUARY_IMAGE } from '@/lib/dofusSanctuary';

const BASE_FILL = 'rgba(12, 10, 8, 0.16)';
const MOVE_FILL = 'rgba(34, 197, 94, 0.34)';
const PATH_FILL = 'rgba(21, 128, 61, 0.58)';
const HOVER_FILL = 'rgba(74, 222, 128, 0.5)';
const RANGE_FILL = 'rgba(251, 191, 36, 0.38)';
const SELECTED_FILL = 'rgba(34, 211, 238, 0.4)';
const ACTIVE_FILL = 'rgba(251, 191, 36, 0.3)';
const PLAYER_ZONE_FILL = 'rgba(37, 99, 235, 0.3)';
const POUTCH_ZONE_FILL = 'rgba(220, 38, 38, 0.28)';
const GRID_STROKE = 'rgba(255, 244, 214, 0.34)';
const ZOOM_MIN = 0.55;
const ZOOM_MAX = 2.8;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export default function DofusIsoBoard({
  playerPos,
  movingPos,
  moving = false,
  allies = [],
  selectedEntity = 'player',
  onEntityClick,
  poutchs = [],
  activePoutchIndex = 0,
  phase = 'placement',
  mode = 'move',
  reachable = new Set(),
  range = new Set(),
  path = [],
  hoveredCell = null,
  onCellHover,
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
  const [view, setView] = useState({ zoom: 1, x: 0, y: 0 });
  const viewportRef = useRef(null);
  const dragRef = useRef(null);
  const lastDragEndRef = useRef(0);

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

  const localCorner = (corner) => ({
    x: ((corner.x - SANCTUARY_FLOOR.left) / SANCTUARY_FLOOR.width) * floorW,
    y: ((corner.y - SANCTUARY_FLOOR.top) / SANCTUARY_FLOOR.height) * floorH,
  });
  const top = localCorner(SANCTUARY_FLOOR_CORNERS.top);
  const right = localCorner(SANCTUARY_FLOOR_CORNERS.right);
  const bottom = localCorner(SANCTUARY_FLOOR_CORNERS.bottom);
  const left = localCorner(SANCTUARY_FLOOR_CORNERS.left);

  const pointAt = (u, v) => ({
    x: (1 - u) * (1 - v) * top.x + u * (1 - v) * right.x + u * v * bottom.x + (1 - u) * v * left.x,
    y: (1 - u) * (1 - v) * top.y + u * (1 - v) * right.y + u * v * bottom.y + (1 - u) * v * left.y,
  });
  const cellCenter = (row, col) => pointAt((col + 0.5) / GRID_COLS, (row + 0.5) / GRID_ROWS);

  const displayPlayerPos = movingPos || playerPos;
  const selectedAlly = allies.find((ally) => ally.id === selectedEntity);
  const selectedPos = selectedEntity === 'player' ? displayPlayerPos : selectedAlly?.pos || displayPlayerPos;
  const selectedCellKey = selectedPos ? cellKey(selectedPos.row, selectedPos.col) : null;
  const activePoutch = poutchs[activePoutchIndex];
  const activePoutchCellKey = activePoutch ? cellKey(activePoutch.pos.row, activePoutch.pos.col) : null;

  const selectedVariant = breed?.variants?.find((value) => value.id === variant) || breed?.variants?.[0];
  const playerImage = breed?.artworkDataUrl || selectedVariant?.img || null;
  const playerCrop = selectedVariant?.crop === 'right' ? 'right' : 'left';

  const pathSet = useMemo(() => new Set(path || []), [path]);
  const hoveredKey = hoveredCell ? cellKey(hoveredCell.row, hoveredCell.col) : null;

  const tokens = useMemo(() => {
    const list = [];
    if (displayPlayerPos) {
      list.push({
        type: 'player',
        id: 'player',
        row: displayPlayerPos.row,
        col: displayPlayerPos.col,
        name: playerName,
        level,
        image: playerImage,
        crop: playerCrop,
      });
    }
    allies.forEach((ally) => {
      list.push({ type: 'ally', id: ally.id, row: ally.pos.row, col: ally.pos.col, name: ally.name });
    });
    poutchs.forEach((poutch, index) => {
      list.push({ type: 'poutch', id: poutch.id, row: poutch.pos.row, col: poutch.pos.col, index, poutch });
    });
    return list.sort((a, b) => (a.row + a.col) - (b.row + b.col) || a.row - b.row);
  }, [displayPlayerPos, allies, poutchs, playerName, level, playerImage, playerCrop]);

  const cells = [];
  for (let row = 0; row < GRID_ROWS; row += 1) {
    for (let col = 0; col < GRID_COLS; col += 1) {
      const key = cellKey(row, col);
      const pool = POOL_CELLS.has(key);
      const playerZone = !pool && phase === 'placement' && PLAYER_ZONE.has(key);
      const poutchZone = !pool && phase === 'placement' && POUTCH_ZONE.has(key);
      const moveCell = !pool && phase === 'combat' && mode === 'move' && reachable.has(key);
      const rangeCell = !pool && phase === 'combat' && mode === 'cast' && range.has(key);
      const pathCell = !pool && pathSet.has(key) && key !== selectedCellKey;
      const hovered = !pool && hoveredKey === key;

      let fill = BASE_FILL;
      if (hovered) fill = HOVER_FILL;
      else if (pathCell) fill = PATH_FILL;
      else if (moveCell) fill = MOVE_FILL;
      else if (rangeCell) fill = RANGE_FILL;
      else if (selectedCellKey === key) fill = SELECTED_FILL;
      else if (activePoutchCellKey === key) fill = ACTIVE_FILL;
      else if (playerZone) fill = PLAYER_ZONE_FILL;
      else if (poutchZone) fill = POUTCH_ZONE_FILL;

      const interactive = !finished && !pool && (moveCell || rangeCell || playerZone || poutchZone || pathCell);
      const cursor = pool ? 'default' : interactive ? 'pointer' : 'default';
      const label = pool
        ? 'case bloquée'
        : moveCell
          ? 'déplacement'
          : pathCell
            ? 'chemin'
            : rangeCell
              ? 'portée'
              : playerZone
                ? 'zone joueur'
                : poutchZone
                  ? 'zone Poutch'
                  : selectedCellKey === key
                    ? 'personnage'
                    : activePoutchCellKey === key
                      ? 'Poutch'
                      : '';

      const points = [
        pointAt(col / GRID_COLS, row / GRID_ROWS),
        pointAt((col + 1) / GRID_COLS, row / GRID_ROWS),
        pointAt((col + 1) / GRID_COLS, (row + 1) / GRID_ROWS),
        pointAt(col / GRID_COLS, (row + 1) / GRID_ROWS),
      ]
        .map((point) => `${point.x},${point.y}`)
        .join(' ');

      cells.push({ row, col, key, points, fill, cursor, label });
    }
  }

  const zoomBy = (factor) => {
    setView((previous) => {
      const zoom = clamp(previous.zoom * factor, ZOOM_MIN, ZOOM_MAX);
      const ratio = zoom / previous.zoom;
      return { zoom, x: previous.x * ratio, y: previous.y * ratio };
    });
  };

  const resetView = () => setView({ zoom: 1, x: 0, y: 0 });

  useEffect(() => {
    const element = viewportRef.current;
    if (!element) return undefined;
    const onWheel = (event) => {
      event.preventDefault();
      const rect = element.getBoundingClientRect();
      const cx = event.clientX - rect.left - rect.width / 2;
      const cy = event.clientY - rect.top - rect.height / 2;
      setView((previous) => {
        const zoom = clamp(previous.zoom * (event.deltaY < 0 ? 1.12 : 1 / 1.12), ZOOM_MIN, ZOOM_MAX);
        return {
          zoom,
          x: cx - ((cx - previous.x) / previous.zoom) * zoom,
          y: cy - ((cy - previous.y) / previous.zoom) * zoom,
        };
      });
    };
    element.addEventListener('wheel', onWheel, { passive: false });
    return () => element.removeEventListener('wheel', onWheel);
  }, []);

  const handlePointerDown = (event) => {
    if (event.button !== 0) return;
    if (event.target.closest?.('[data-no-pan]')) return;
    dragRef.current = { startX: event.clientX, startY: event.clientY, originX: view.x, originY: view.y, moved: false };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 4) return;
    drag.moved = true;
    setView((previous) => ({ ...previous, x: drag.originX + dx, y: drag.originY + dy }));
  };

  const handlePointerUp = (event) => {
    const drag = dragRef.current;
    if (drag?.moved) lastDragEndRef.current = Date.now();
    dragRef.current = null;
    event.currentTarget.releasePointerCapture?.(event.pointerId);
  };

  const handleCell = (row, col) => {
    if (Date.now() - lastDragEndRef.current < 220) return;
    onCellClick?.(row, col);
  };

  const handleEntity = (id) => {
    if (Date.now() - lastDragEndRef.current < 220) return;
    onEntityClick?.(id);
  };

  const handlePoutch = (index) => {
    if (Date.now() - lastDragEndRef.current < 220) return;
    onPoutchClick?.(index);
  };

  return (
    <div
      ref={viewportRef}
      className="relative h-full w-full touch-none select-none overflow-hidden cursor-grab active:cursor-grabbing"
      role="group"
      aria-label="Arène de combat Dofus — quadrillage calé sur les dalles du sanctuaire"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <div
        className="absolute left-1/2 top-1/2"
        style={{
          width: boardW,
          height: boardH,
          transform: `translate(-50%, -50%) translate(${view.x}px, ${view.y}px) scale(${view.zoom})`,
          transformOrigin: '50% 50%',
        }}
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
            ...gridCalibrationStyle(calibration),
          }}
        >
          <svg
            width={floorW}
            height={floorH}
            viewBox={`0 0 ${floorW} ${floorH}`}
            className="absolute inset-0"
            onMouseLeave={() => onCellHover?.(null)}
          >
            {cells.map((cell) => (
              <polygon
                key={cell.key}
                points={cell.points}
                fill={cell.fill}
                stroke={GRID_STROKE}
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
                role="button"
                tabIndex={0}
                aria-label={`Case ${cell.row + 1}-${cell.col + 1} ${cell.label}`.trim()}
                onClick={() => handleCell(cell.row, cell.col)}
                onMouseEnter={() => onCellHover?.({ row: cell.row, col: cell.col })}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleCell(cell.row, cell.col);
                  }
                }}
                className="transition hover:brightness-125 focus:outline-none"
                style={{ cursor: cell.cursor }}
              />
            ))}
          </svg>

          {tokens.map((token) => {
            const center = cellCenter(token.row, token.col);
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
                  onClick={() => handlePoutch(token.index)}
                  onFloatingDone={onFloatingDone}
                  left={center.x}
                  top={center.y}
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
                crop={token.crop}
                selected={selectedEntity === token.id}
                running={token.type === 'player' && moving}
                onClick={() => handleEntity(token.id)}
                left={center.x}
                top={center.y}
                size={cellW}
                zIndex={zIndex}
              />
            );
          })}
        </div>
      </div>

      <div className="absolute right-2 top-2 z-30 flex flex-col gap-1" data-no-pan>
        <button
          type="button"
          onClick={() => zoomBy(1.15)}
          aria-label="Zoomer"
          title="Zoomer"
          className="tap-sm flex h-7 w-7 items-center justify-center rounded border border-amber-700/60 bg-[#0c0906]/90 text-amber-100/80 shadow transition hover:text-amber-100"
        >
          <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => zoomBy(1 / 1.15)}
          aria-label="Dézoomer"
          title="Dézoomer"
          className="tap-sm flex h-7 w-7 items-center justify-center rounded border border-amber-700/60 bg-[#0c0906]/90 text-amber-100/80 shadow transition hover:text-amber-100"
        >
          <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={resetView}
          aria-label="Recentrer la vue"
          title="Recentrer la vue"
          className="tap-sm flex h-7 w-7 items-center justify-center rounded border border-amber-700/60 bg-[#0c0906]/90 text-amber-100/80 shadow transition hover:text-amber-100"
        >
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}