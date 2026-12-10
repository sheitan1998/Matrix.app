import React from 'react';

/**
 * Décor isométrique de la salle d'entraînement : murs de pierre, portes,
 * bannières, torches et piliers. Le sol et les cases restent gérés par le
 * plateau HTML pour garder une grille parfaitement cliquable.
 */
export default function DofusArenaBackdrop({ width, height, cellW, wallH }) {
  const topX = width / 2;
  const floorTop = wallH;
  const topY = floorTop + 8;
  const midY = floorTop + 3 * cellW + 8;
  const leftAngle = (Math.atan2(topY - midY, topX) * 180) / Math.PI;
  const rightAngle = (Math.atan2(midY - topY, width - topX) * 180) / Math.PI;

  const leftWall = `M ${topX} ${topY - wallH} L 0 ${midY - wallH} L 0 ${midY} L ${topX} ${topY} Z`;
  const rightWall = `M ${topX} ${topY - wallH} L ${width} ${midY - wallH} L ${width} ${midY} L ${topX} ${topY} Z`;

  const seams = [
    ...Array.from({ length: 5 }, (_, index) => {
      const t = (index + 1) / 6;
      const x = topX * (1 - t);
      const y = topY + (midY - topY) * t;
      return { id: `left-${index}`, x, y };
    }),
    ...Array.from({ length: 5 }, (_, index) => {
      const t = (index + 1) / 6;
      const x = topX + (width - topX) * t;
      const y = topY + (midY - topY) * t;
      return { id: `right-${index}`, x, y };
    }),
  ];

  const courses = Array.from({ length: 4 }, (_, index) => {
    const offset = wallH * ((index + 1) / 5);
    return {
      id: `course-${index}`,
      left: `M 0 ${midY - offset} L ${topX} ${topY - offset}`,
      right: `M ${topX} ${topY - offset} L ${width} ${midY - offset}`,
    };
  });

  const doorT = 0.42;
  const doorX = topX * (1 - doorT);
  const doorY = topY + (midY - topY) * doorT;
  const doorW = cellW * 1.2;
  const doorH = wallH * 0.6;

  const banners = [
    { id: 'bl-1', t: 0.2, angle: leftAngle },
    { id: 'bl-2', t: 0.72, angle: leftAngle },
    { id: 'br-1', t: 0.32, angle: rightAngle },
    { id: 'br-2', t: 0.68, angle: rightAngle },
  ].map((banner) => {
    const isLeft = banner.id.startsWith('bl');
    const x = isLeft ? topX * (1 - banner.t) : topX + (width - topX) * banner.t;
    const bottom = topY + (midY - topY) * banner.t;
    return { ...banner, x, y: bottom - wallH * 0.2 };
  });

  const torches = [
    { id: 'tl', x: topX * 0.38, bottom: topY + (midY - topY) * 0.62 },
    { id: 'tr', x: topX + (width - topX) * 0.5, bottom: topY + (midY - topY) * 0.5 },
  ].map((torch) => ({ ...torch, y: torch.bottom - wallH * 0.5 }));

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="pointer-events-none absolute inset-0 overflow-visible"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="dofus-left-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8a6333" />
          <stop offset="55%" stopColor="#5b3d1d" />
          <stop offset="100%" stopColor="#2e1a0c" />
        </linearGradient>
        <linearGradient id="dofus-right-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6b4824" />
          <stop offset="55%" stopColor="#432a12" />
          <stop offset="100%" stopColor="#1e1008" />
        </linearGradient>
        <linearGradient id="dofus-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3cf82" />
          <stop offset="55%" stopColor="#c99543" />
          <stop offset="100%" stopColor="#7c511b" />
        </linearGradient>
        <linearGradient id="dofus-banner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c02626" />
          <stop offset="100%" stopColor="#5b0f0f" />
        </linearGradient>
        <linearGradient id="dofus-pillar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2c1a0c" />
          <stop offset="45%" stopColor="#6b4824" />
          <stop offset="100%" stopColor="#241407" />
        </linearGradient>
        <linearGradient id="dofus-flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="55%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#fff7d6" />
        </linearGradient>
        <radialGradient id="dofus-torch-glow">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#f97316" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="dofus-door-glow">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
      </defs>

      <path d={leftWall} fill="url(#dofus-left-wall)" />
      <path d={rightWall} fill="url(#dofus-right-wall)" />

      <g stroke="#1a0f06" strokeOpacity="0.45" strokeWidth={Math.max(1, cellW * 0.02)}>
        {seams.map((seam) => (
          <line key={seam.id} x1={seam.x} y1={seam.y} x2={seam.x} y2={seam.y - wallH} />
        ))}
        {courses.map((course) => (
          <React.Fragment key={course.id}>
            <path d={course.left} fill="none" />
            <path d={course.right} fill="none" />
          </React.Fragment>
        ))}
      </g>

      <g transform={`translate(${doorX} ${doorY}) skewY(${leftAngle})`}>
        <ellipse cx="0" cy={-doorH * 0.45} rx={doorW * 0.75} ry={doorH * 0.75} fill="url(#dofus-door-glow)" />
        <path
          d={`M ${-doorW / 2} 0 L ${-doorW / 2} ${-doorH + doorW / 2} Q 0 ${-doorH - doorW / 2} ${doorW / 2} ${-doorH + doorW / 2} L ${doorW / 2} 0 Z`}
          fill="#120a05"
          stroke="#b8863b"
          strokeWidth={Math.max(2, cellW * 0.045)}
        />
        <path
          d={`M ${-doorW * 0.34} 0 L ${-doorW * 0.34} ${-doorH * 0.72} Q 0 ${-doorH * 1.02} ${doorW * 0.34} ${-doorH * 0.72} L ${doorW * 0.34} 0`}
          fill="#1d1108"
          stroke="#7c511b"
          strokeWidth={Math.max(1, cellW * 0.02)}
        />
        <circle cx={doorW * 0.24} cy={-doorH * 0.38} r={Math.max(1.5, cellW * 0.035)} fill="#e8c27a" />
      </g>

      {banners.map((banner) => {
        const bannerW = cellW * 0.5;
        const bannerH = wallH * 0.3;
        return (
          <g key={banner.id} transform={`translate(${banner.x} ${banner.y}) skewY(${banner.angle})`}>
            <rect
              x={-bannerW / 2}
              y={-bannerH}
              width={bannerW}
              height={bannerH}
              fill="url(#dofus-banner)"
              stroke="#e0b15a"
              strokeWidth={Math.max(1.5, cellW * 0.025)}
            />
            <rect x={-bannerW / 2} y={-bannerH * 0.16} width={bannerW} height={bannerH * 0.16} fill="#e0b15a" opacity="0.7" />
            <circle cx="0" cy={-bannerH * 0.58} r={bannerW * 0.16} fill="#f3cf82" opacity="0.9" />
          </g>
        );
      })}

      {torches.map((torch) => (
        <g key={torch.id}>
          <circle cx={torch.x} cy={torch.y} r={cellW * 0.6} fill="url(#dofus-torch-glow)" />
          <rect
            x={torch.x - cellW * 0.06}
            y={torch.y}
            width={cellW * 0.12}
            height={cellW * 0.3}
            fill="#3a2412"
            stroke="#8a6333"
            strokeWidth={Math.max(1, cellW * 0.018)}
          />
          <path
            className="dofus-torch-flame"
            d={`M ${torch.x} ${torch.y - cellW * 0.06} Q ${torch.x - cellW * 0.14} ${torch.y - cellW * 0.3} ${torch.x} ${torch.y - cellW * 0.48} Q ${torch.x + cellW * 0.14} ${torch.y - cellW * 0.3} ${torch.x} ${torch.y - cellW * 0.06} Z`}
            fill="url(#dofus-flame)"
          />
        </g>
      ))}

      <path d={`M 0 ${midY} L ${topX} ${topY} L ${width} ${midY}`} fill="none" stroke="#1b0f06" strokeWidth={Math.max(4, cellW * 0.08)} />
      <path d={`M 0 ${midY - wallH} L ${topX} ${topY - wallH} L ${width} ${midY - wallH}`} fill="none" stroke="#1b0f06" strokeWidth={Math.max(6, cellW * 0.1)} />
      <path d={`M 0 ${midY - wallH - 2} L ${topX} ${topY - wallH - 2} L ${width} ${midY - wallH - 2}`} fill="none" stroke="url(#dofus-gold)" strokeWidth={Math.max(3, cellW * 0.055)} strokeLinecap="round" strokeLinejoin="round" />

      {[
        { id: 'pillar-left', x: -cellW * 0.16, y: midY - wallH, h: wallH + 8 },
        { id: 'pillar-right', x: width - cellW * 0.16, y: midY - wallH, h: wallH + 8 },
        { id: 'pillar-center', x: topX - cellW * 0.16, y: 0, h: wallH + 8 },
      ].map((pillar) => {
        const pillarW = cellW * 0.32;
        return (
          <g key={pillar.id}>
            <rect x={pillar.x} y={pillar.y} width={pillarW} height={pillar.h} fill="url(#dofus-pillar)" stroke="#1b0f06" strokeWidth={Math.max(1, cellW * 0.02)} />
            <rect x={pillar.x - cellW * 0.04} y={pillar.y} width={pillarW + cellW * 0.08} height={cellW * 0.14} fill="url(#dofus-gold)" />
            <rect x={pillar.x - cellW * 0.05} y={pillar.y + pillar.h - cellW * 0.14} width={pillarW + cellW * 0.1} height={cellW * 0.14} fill="url(#dofus-gold)" />
          </g>
        );
      })}
    </svg>
  );
}