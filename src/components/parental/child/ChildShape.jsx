import React from "react";

const SHAPES = {
  cercle: <circle cx="50" cy="50" r="40" />,
  carre: <rect x="12" y="12" width="76" height="76" rx="10" />,
  triangle: <polygon points="50,10 92,88 8,88" />,
  etoile: <polygon points="50,5 61,38 96,38 68,59 79,92 50,71 21,92 32,59 4,38 39,38" />,
  coeur: <path d="M50 88 C20 66 8 48 18 30 C28 14 46 18 50 32 C54 18 72 14 82 30 C92 48 80 66 50 88 Z" />,
};

export default function ChildShape({ id, color = "#4F8DE8", className = "" }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <g fill={color}>{SHAPES[id] || SHAPES.cercle}</g>
    </svg>
  );
}