import React, { useId } from 'react';

export default function DofusPoutchIngball({ size = 64, active = false, inRange = false, defeated = false, hit = false }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const width = size * 0.92;
  const height = size * 1.18;
  const glow = active ? '#fbbf24' : '#4ade80';

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 100 128"
      aria-hidden="true"
      className={`overflow-visible ${defeated ? 'opacity-70 grayscale' : ''}`}
    >
      <defs>
        <linearGradient id={`${uid}-straw`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f0d489" />
          <stop offset="55%" stopColor="#d9b45c" />
          <stop offset="100%" stopColor="#b8862f" />
        </linearGradient>
        <linearGradient id={`${uid}-wood`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a9713c" />
          <stop offset="100%" stopColor="#5c3818" />
        </linearGradient>
        <linearGradient id={`${uid}-burlap`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e7cfa0" />
          <stop offset="100%" stopColor="#bd9860" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={glow} stopOpacity="0.45" />
          <stop offset="100%" stopColor={glow} stopOpacity="0" />
        </radialGradient>
      </defs>

      {(active || inRange) && <ellipse cx="50" cy="117" rx="44" ry="11" fill={`url(#${uid}-glow)`} />}
      <ellipse cx="50" cy="120" rx="27" ry="5" fill="rgba(0,0,0,0.5)" />

      <g className={hit ? 'dofus-poutch-hit' : ''}>
        <path d="M22 116 L78 116 L72 123 L28 123 Z" fill={`url(#${uid}-wood)`} stroke="#3a2410" strokeWidth="1.2" />
        <path d="M31 107 L69 107 L67 118 L33 118 Z" fill="#6b4420" stroke="#3a2410" strokeWidth="1.2" />
        <rect x="45" y="84" width="10" height="26" rx="2" fill={`url(#${uid}-wood)`} stroke="#3a2410" strokeWidth="1.2" />

        <g stroke="#3a2410" strokeWidth="1.2">
          <path d="M28 57 C16 57 10 65 8 76 C14 70 20 68 28 67 Z" fill={`url(#${uid}-straw)`} />
          <path d="M72 57 C84 57 90 65 92 76 C86 70 80 68 72 67 Z" fill={`url(#${uid}-straw)`} />
          <path d="M8 76 l-3 7 M10 77 l0 8 M92 76 l3 7 M90 77 l0 8" fill="none" stroke="#a9772f" strokeWidth="1.4" strokeLinecap="round" />
        </g>

        <path d="M31 42 C31 35 69 35 69 42 L74 91 C74 100 26 100 26 91 Z" fill={`url(#${uid}-straw)`} stroke="#7a521f" strokeWidth="1.6" />

        <g stroke="#a9772f" strokeWidth="0.8" opacity="0.8" fill="none">
          <path d="M35 51 l-3 8 M40 49 l-2 9 M46 47 l-1 9 M54 47 l1 9 M60 49 l2 9 M65 51 l3 8" />
          <path d="M32 67 l-2 8 M38 65 l-1 9 M45 64 l0 9 M55 64 l0 9 M62 65 l1 9 M68 67 l2 8" />
          <path d="M30 83 l-1 8 M36 83 l0 8 M44 83 l0 8 M56 83 l0 8 M64 83 l0 8 M70 83 l1 8" />
        </g>

        <g stroke="#8a6a2a" strokeWidth="2.6" fill="none" opacity="0.95">
          <path d="M28 57 C40 61 60 61 72 57" />
          <path d="M26 75 C40 79 60 79 74 75" />
          <path d="M27 91 C40 95 60 95 73 91" />
        </g>
        <g stroke="#e6c87a" strokeWidth="0.8" fill="none" opacity="0.8">
          <path d="M28 57 C40 61 60 61 72 57" />
          <path d="M26 75 C40 79 60 79 74 75" />
          <path d="M27 91 C40 95 60 95 73 91" />
        </g>

        <g>
          <circle cx="50" cy="67" r="12" fill="#f2e2bd" stroke="#5b3a18" strokeWidth="1.2" />
          <circle cx="50" cy="67" r="8.5" fill="#b93b2f" />
          <circle cx="50" cy="67" r="5" fill="#f2e2bd" />
          <circle cx="50" cy="67" r="1.8" fill="#b93b2f" />
        </g>

        <g>
          <path d="M36 29 C36 15 64 15 64 29 L66 41 C60 47 40 47 34 41 Z" fill={`url(#${uid}-burlap)`} stroke="#6b4a20" strokeWidth="1.4" />
          <path d="M43 16 C46 10 54 10 57 16" fill="none" stroke="#8a6a2a" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M44 12 l-4 -5 M56 12 l4 -5 M50 10 l0 -6" fill="none" stroke="#c9a24a" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M38 25 l3 3 M62 25 l-3 3 M37 33 l3 2 M63 33 l-3 2" fill="none" stroke="#8a6534" strokeWidth="1" strokeLinecap="round" />
          <g stroke="#3a2a17" strokeWidth="2.4" strokeLinecap="round">
            <path d="M42 28 l5 5 M47 28 l-5 5" />
            <path d="M53 28 l5 5 M58 28 l-5 5" />
          </g>
          <path d="M44 38 C47 41 53 41 56 38" fill="none" stroke="#3a2a17" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M45 38 l0 3 M49 39 l0 3 M53 39 l0 3" fill="none" stroke="#3a2a17" strokeWidth="1" strokeLinecap="round" />
        </g>

        <path d="M30 43 l-5 5 M32 46 l-4 4 M70 43 l5 5 M68 46 l4 4" fill="none" stroke="#c9a24a" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </svg>
  );
}