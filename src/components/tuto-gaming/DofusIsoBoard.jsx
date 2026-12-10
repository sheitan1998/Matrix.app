import React, { useMemo } from 'react';
import DofusArenaBackdrop from '@/components/tuto-gaming/DofusArenaBackdrop';
import DofusEntityToken from '@/components/tuto-gaming/DofusEntityToken';
import DofusPoutchToken from '@/components/tuto-gaming/DofusPoutchToken';
import { GRID_COLS, GRID_ROWS, PLAYER_ZONE, POUTCH_ZONE, cellKey } from '@/components/tuto-gaming/dofusCombat';

const DIAMOND_CLIP = 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)';
const WALL_FACTOR = 3.4;
const BASE_EXTRA = 0.25;
const STONE_TONES = [
  'linear-gradient(135deg, rgba(124,101,67,0.98), rgba(70,53,32,0.99))',
  'linear-gradient(135deg, rgba(110,89,58,0.98), rgba(62,46,28,0.99))',
  'linear-gradient(135deg, rgba(134,110,74,0.98), rgba(76,58,35,0.99))',
  'linear-gradient(135deg, rgba(118,95,62,0.98), rgba(66,49,30,0.99))',
];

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
}) {
  const fallbackWidth = typeof window !== 'undefined' ? Math.min(window.innerWidth - 32, 1100) : 800;
  const fallbackHeight = typeof window !== 'undefined' ? Math.min(window.innerHeight - 300, 700) : 600;
  const width = Math.max(260, Number(availableWidth) || fallbackWidth);
  const height = Math.max(220, Number(availableHeight) || fallbackHeight);
  const byWidth = (width - 32) / GRID_COLS;
  const byHeight = (height - 36) / ((GRID_COLS + GRID_ROWS) / 4 + WALL_FACTOR + BASE_EXTRA);
  const cellW = Math.max(18, Math.min(84, Math.floor(Math.min(byWidth, byHeight))));
  const cellH = cellW / 2;
  const boardW = GRID_COLS * cellW;
  const boardH = ((GRID_COLS + GRID_ROWS) * cellH) / 2 + 16;
  const wallH = cellW * WALL_FACTOR;
  const roomH = wallH + boardH + cellW * BASE_EXTRA;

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

  return (
    <div className="relative" style={{ width: boardW, height: roomH }} role="group" aria-label="Arène de combat Dofus">
      <DofusArenaBackdrop width={boardW} height={roomH} cellW={cellW} wallH={wallH} />

      <div
        className="absolute"
        style={{
          left: -cellW * 0.16,
          top: wallH - cellW * 0.06,
          width: boardW + cellW * 0.32,
          height: boardH + cellW * 0.32,
          clipPath: DIAMOND_CLIP,
          background: 'linear-gradient(180deg, #8a6333 0%, #4a2f16 42%, #1a0f06 100%)',
          zIndex: 1,
        }}
        aria-hidden="true"
      />
      <div
        className="absolute"
        style={{
          left: -cellW * 0.06,
          top: wallH - cellW * 0.02,
          width: boardW + cellW * 0.12,
          height: boardH + cellW * 0.12,
          clipPath: DIAMOND_CLIP,
          background: 'linear-gradient(180deg, #3a2412, #120a05)',
          zIndex: 2,
        }}
        aria-hidden="true"
      />

      <div className="absolute" style={{ left: 0, top: wallH, width: boardW, height: boardH, zIndex: 3 }}>
        {cells.map(({ row, col, key }) => {
          const playerZone = phase === 'placement' && PLAYER_ZONE.has(key);
          const poutchZone = phase === 'placement' && POUTCH_ZONE.has(key);
          const moveCell = phase === 'combat' && mode === 'move' && reachable.has(key);
          const rangeCell = phase === 'combat' && mode === 'cast' && range.has(key);
          const layers = [];
          if (selectedCellKey === key) layers.push('linear-gradient(135deg, rgba(34,211,238,0.42), rgba(8,145,178,0.24))');
          if (activePoutchCellKey === key) layers.push('linear-gradient(135deg, rgba(251,191,36,0.3), rgba(185,28,28,0.22))');
          if (playerZone) layers.push('linear-gradient(135deg, rgba(37,99,235,0.94), rgba(29,78,216,0.78))');
          if (poutchZone) layers.push('linear-gradient(135deg, rgba(220,38,38,0.94), rgba(153,27,27,0.8))');
          if (moveCell) layers.push('linear-gradient(135deg, rgba(34,211,238,0.56), rgba(8,145,178,0.42))');
          if (rangeCell) layers.push('linear-gradient(135deg, rgba(251,191,36,0.56), rgba(217,119,6,0.42))');
          const background = [...layers, STONE_TONES[(row * 3 + col * 5) % STONE_TONES.length]].join(', ');
          const interactive = !finished && (playerZone || poutchZone || moveCell || rangeCell);
          const zoneLabel = playerZone ? ' zone joueur' : poutchZone ? ' zone Poutch' : moveCell ? ' déplacement' : rangeCell ? ' portée' : '';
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
                boxShadow: 'inset 0 0 0 1px rgba(25,14,6,0.55), inset 0 1px 0 rgba(255,240,200,0.07)',
                cursor: interactive ? 'pointer' : 'default',
              }}
            />
          );
        })}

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