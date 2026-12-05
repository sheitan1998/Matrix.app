/**
 * Styles de l'écran de chargement Matrix Hub (.mx-preloader).
 * Toute l'animation est pilotée par --mx-d (durée totale, 3500 ms).
 */
const PRELOADER_CSS = `
.mx-preloader {
  /* Palette */
  --mx-bg-center: #0e0422;
  --mx-bg-edge: #04010a;
  --mx-site-violet: #7f02f1;
  --mx-violet-light: #b57bff;
  --mx-violet: #8b3dff;
  --mx-word-base: #241046;
  --mx-cyan: #22e6ff;
  --mx-glow: #a24bff;
  --mx-edge-len: 2481;

  /* Intérieur des lettres (variante par défaut : néon) */
  --mx-l1: #0b0320;
  --mx-l2: #12062c;
  --mx-l3: #1b0a40;

  /* Durée totale de l'animation (disparition comprise).
     Verrouillée : aucun autre style ne doit pouvoir la raccourcir. */
  --mx-d: 3500ms !important;

  position: fixed;
  inset: 0;
  z-index: 9999;
  /* Décor pur : ne bloque jamais les clics sur le site en dessous. */
  pointer-events: none;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: radial-gradient(
    ellipse at 50% 45%,
    var(--mx-bg-center) 0%,
    var(--mx-bg-edge) 72%
  );
  /* Finit toujours en visibility:hidden, même sans JavaScript */
  animation: mx-exit calc(var(--mx-d) * 0.22) ease-in calc(var(--mx-d) * 0.78) both;
}

.mx-stage {
  position: relative;
  display: grid;
  place-items: center;
  animation: mx-zoom calc(var(--mx-d) * 0.24) cubic-bezier(0.5, 0, 0.9, 0.4)
    calc(var(--mx-d) * 0.76) both;
  will-change: transform;
}

.mx-logo {
  width: min(86vw, 560px);
  height: auto;
  display: block;
  overflow: visible;
  animation: mx-shake calc(var(--mx-d) * 0.1) linear calc(var(--mx-d) * 0.38) both;
}

/* ---------- Décor ---------- */
.mx-smoke {
  position: absolute;
  width: 70vmax;
  height: 70vmax;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(139, 61, 255, 0.45) 0%, rgba(139, 61, 255, 0) 62%);
  opacity: 0;
  animation: mx-smoke calc(var(--mx-d) * 0.9) ease-out both;
}
.mx-smoke--a { left: -25vmax; bottom: -30vmax; }
.mx-smoke--b { right: -28vmax; bottom: -22vmax; animation-delay: calc(var(--mx-d) * 0.06); }
.mx-smoke--c {
  left: 20%;
  top: -40vmax;
  background: radial-gradient(circle, rgba(225, 31, 208, 0.28) 0%, rgba(225, 31, 208, 0) 62%);
  animation-delay: calc(var(--mx-d) * 0.12);
}

.mx-slash {
  position: absolute;
  top: -10%;
  height: 120%;
  width: 7vmin;
  background: linear-gradient(to bottom, rgba(181, 123, 255, 0), rgba(139, 61, 255, 0.85) 50%, rgba(181, 123, 255, 0));
  transform: translateX(-60vw) skewX(-24deg);
  opacity: 0;
  animation: mx-slash calc(var(--mx-d) * 0.5) cubic-bezier(0.4, 0, 0.2, 1) both;
}
.mx-slash--a { left: 8%; }
.mx-slash--b { left: 22%; width: 3vmin; animation-delay: calc(var(--mx-d) * 0.08); }

/* Rayons qui éclatent derrière le logo au moment de l'impact */
.mx-rays {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 150vmax;
  height: 150vmax;
  margin: -75vmax 0 0 -75vmax;
  background: repeating-conic-gradient(rgba(127, 2, 241, 0.26) 0deg 5deg, transparent 5deg 15deg);
  -webkit-mask-image: radial-gradient(circle, #000 0, transparent 55%);
  mask-image: radial-gradient(circle, #000 0, transparent 55%);
  opacity: 0;
  animation: mx-rays calc(var(--mx-d) * 0.6) ease-out calc(var(--mx-d) * 0.34) both;
}

.mx-spark {
  position: absolute;
  bottom: -12px;
  left: var(--x);
  width: var(--s);
  height: var(--s);
  border-radius: 50%;
  background: #e2ccff;
  box-shadow: 0 0 8px 2px rgba(162, 75, 255, 0.9);
  opacity: 0;
  animation: mx-spark calc(var(--mx-d) * 0.5) ease-out calc(var(--mx-d) * var(--t)) both;
}

.mx-flare {
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 3px;
  margin-top: -1px;
  background: linear-gradient(90deg, transparent, #e9d5ff 50%, transparent);
  box-shadow: 0 0 24px 6px rgba(181, 123, 255, 0.8);
  transform: scaleX(0);
  opacity: 0;
  animation: mx-flare calc(var(--mx-d) * 0.26) ease-out calc(var(--mx-d) * 0.34) both;
}

.mx-ring {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 200px;
  height: 200px;
  margin: -100px 0 0 -100px;
  border-radius: 50%;
  border: 2px solid var(--mx-site-violet);
  box-shadow: 0 0 20px var(--mx-glow);
  opacity: 0;
  animation: mx-ring calc(var(--mx-d) * 0.36) cubic-bezier(0.2, 0.7, 0.3, 1) calc(var(--mx-d) * 0.36) both;
}

.mx-scan {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.5;
  background: radial-gradient(ellipse at center, transparent 55%, rgba(0, 0, 0, 0.65) 100%);
}

/* ---------- Couronne : tracé, remplissage, éclat ---------- */
.mx-crown {
  animation: mx-crown-drop calc(var(--mx-d) * 0.3) cubic-bezier(0.2, 1.3, 0.4, 1) calc(var(--mx-d) * 0.04) both;
}
.mx-crown-line {
  stroke: var(--mx-violet-light);
  stroke-dasharray: 1 1;
  animation: mx-crown-draw calc(var(--mx-d) * 0.26) ease-in-out calc(var(--mx-d) * 0.04) both;
}
.mx-crown-fill {
  animation: mx-fade-in calc(var(--mx-d) * 0.14) ease-out calc(var(--mx-d) * 0.22) both;
}
.mx-crown-glow {
  fill: var(--mx-site-violet);
  opacity: 0.8;
  animation: mx-crown-glow calc(var(--mx-d) * 0.4) ease-out calc(var(--mx-d) * 0.24) both;
}
.mx-crown-shine {
  opacity: 0;
  animation: mx-crown-shine calc(var(--mx-d) * 0.22) ease-in-out calc(var(--mx-d) * 0.4) both;
}

/* ---------- Mot MATRIX ---------- */
.mx-wordgrp {
  transform-box: view-box;
  transform-origin: 320px 150px;
  animation: mx-slam calc(var(--mx-d) * 0.34) cubic-bezier(0.16, 1, 0.3, 1) calc(var(--mx-d) * 0.1) both;
}
.mx-word-base { fill: var(--mx-word-base); }

.mx-slat {
  transform-box: fill-box;
  transform-origin: 50% 0;
  animation: mx-slat calc(var(--mx-d) * 0.22) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.mx-slat:nth-child(1) { animation-delay: calc(var(--mx-d) * 0.12); }
.mx-slat:nth-child(2) { animation-delay: calc(var(--mx-d) * 0.148); }
.mx-slat:nth-child(3) { animation-delay: calc(var(--mx-d) * 0.176); }
.mx-slat:nth-child(4) { animation-delay: calc(var(--mx-d) * 0.204); }
.mx-slat:nth-child(5) { animation-delay: calc(var(--mx-d) * 0.232); }
.mx-slat:nth-child(6) { animation-delay: calc(var(--mx-d) * 0.26); }
.mx-slat:nth-child(7) { animation-delay: calc(var(--mx-d) * 0.288); }
.mx-slat:nth-child(8) { animation-delay: calc(var(--mx-d) * 0.316); }

.mx-beam { mix-blend-mode: screen; opacity: 0; }
.mx-beam--cyan { animation: mx-beam calc(var(--mx-d) * 0.38) cubic-bezier(0.4, 0, 0.2, 1) calc(var(--mx-d) * 0.38) both; }
.mx-beam--violet { animation: mx-beam calc(var(--mx-d) * 0.3) cubic-bezier(0.4, 0, 0.2, 1) calc(var(--mx-d) * 0.52) both; }

/* Contour violet qui se trace autour des lettres */
.mx-edge {
  stroke: var(--mx-site-violet);
  stroke-dasharray: var(--mx-edge-len) var(--mx-edge-len);
  animation: mx-edge-draw calc(var(--mx-d) * 0.4) ease-in-out calc(var(--mx-d) * 0.14) both;
}
.mx-edge-glow {
  stroke: var(--mx-site-violet);
  opacity: 0.8;
  animation: mx-edge-glow calc(var(--mx-d) * 0.3) ease-out calc(var(--mx-d) * 0.4) both;
}

.mx-l1 { stop-color: var(--mx-l1); }
.mx-l2 { stop-color: var(--mx-l2); }
.mx-l3 { stop-color: var(--mx-l3); }

.mx-hubtext { animation: mx-rise calc(var(--mx-d) * 0.2) cubic-bezier(0.2, 0.8, 0.2, 1) calc(var(--mx-d) * 0.5) both; }
.mx-swoosh { animation: mx-rise calc(var(--mx-d) * 0.2) cubic-bezier(0.2, 0.8, 0.2, 1) calc(var(--mx-d) * 0.56) both; }
.mx-tag { animation: mx-rise calc(var(--mx-d) * 0.18) ease-out calc(var(--mx-d) * 0.62) both; }

/* ---------- Variantes de l'intérieur des lettres ---------- */
.mx-v-neon  { --mx-l1: #0b0320; --mx-l2: #12062c; --mx-l3: #1b0a40; --mx-word-base: #0b0320; }
.mx-v-steel { --mx-l1: #8a8a99; --mx-l2: #3a3a46; --mx-l3: #16161d; --mx-word-base: #16161d; }
.mx-v-ice   { --mx-l1: #8ff6ff; --mx-l2: #22e6ff; --mx-l3: #0b9fc4; --mx-word-base: #0a4a60; }

/* ---------- Keyframes ---------- */
@keyframes mx-crown-drop {
  from { transform: translateY(-46px) scale(0.85); }
  to   { transform: translateY(0) scale(1); }
}
@keyframes mx-crown-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes mx-crown-glow { from { opacity: 0; } 40% { opacity: 1; } to { opacity: 0.8; } }
@keyframes mx-crown-shine {
  0%   { opacity: 0; transform: translateX(0) skewX(-20deg); }
  20%  { opacity: 1; }
  80%  { opacity: 1; }
  100% { opacity: 0; transform: translateX(1000px) skewX(-20deg); }
}
@keyframes mx-slam {
  from { transform: scale(1.18); }
  to   { transform: scale(1); }
}
@keyframes mx-edge-draw { from { stroke-dashoffset: var(--mx-edge-len); } to { stroke-dashoffset: 0; } }
@keyframes mx-edge-glow { from { opacity: 0; } to { opacity: 0.8; } }
@keyframes mx-slat { from { transform: scaleY(0); } to { transform: scaleY(1); } }
@keyframes mx-beam {
  from { transform: translateX(0) skewX(-20deg); opacity: 0; }
  15%  { opacity: 1; }
  85%  { opacity: 1; }
  to   { transform: translateX(840px) skewX(-20deg); opacity: 0; }
}
@keyframes mx-fade-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes mx-rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
@keyframes mx-smoke { from { opacity: 0; transform: scale(0.85); } to { opacity: 1; transform: scale(1.15); } }
@keyframes mx-slash {
  0%   { opacity: 0; transform: translateX(-60vw) skewX(-24deg); }
  25%  { opacity: 1; }
  100% { opacity: 0; transform: translateX(110vw) skewX(-24deg); }
}
@keyframes mx-rays {
  0%   { opacity: 0; transform: rotate(0deg) scale(0.5); }
  25%  { opacity: 1; }
  100% { opacity: 0; transform: rotate(25deg) scale(1.1); }
}
@keyframes mx-spark {
  0%   { opacity: 0; transform: translate(0, 0); }
  15%  { opacity: 1; }
  100% { opacity: 0; transform: translate(var(--dx), -70vh); }
}
@keyframes mx-flare {
  0%   { transform: scaleX(0); opacity: 0; }
  35%  { transform: scaleX(1); opacity: 1; }
  100% { transform: scaleX(1.1); opacity: 0; }
}
@keyframes mx-ring { from { transform: scale(0.2); opacity: 0.9; } to { transform: scale(4.5); opacity: 0; } }
@keyframes mx-shake {
  0%, 100% { transform: translate(0, 0); }
  20% { transform: translate(-4px, 2px); }
  40% { transform: translate(4px, -2px); }
  60% { transform: translate(-3px, -1px); }
  80% { transform: translate(2px, 2px); }
}
@keyframes mx-zoom { from { transform: scale(1); } to { transform: scale(1.45); } }
@keyframes mx-exit { from { opacity: 1; visibility: visible; } to { opacity: 0; visibility: hidden; pointer-events: none; } }
@keyframes mx-exit-simple {
  0%, 90% { opacity: 1; visibility: visible; }
  100%    { opacity: 0; visibility: hidden; pointer-events: none; }
}

/* ---------- Accessibilité : réduction des animations ---------- */
@media (prefers-reduced-motion: reduce) {
  .mx-preloader *,
  .mx-preloader *::before {
    animation: none !important;
  }
  .mx-beam, .mx-slash, .mx-spark, .mx-flare, .mx-ring, .mx-rays, .mx-crown-shine {
    display: none;
  }
  .mx-edge { stroke-dashoffset: 0; }
  /* Logo fixe pendant toute la durée (3500 ms), puis fondu court en fin de chargement. */
  .mx-preloader {
    animation: mx-exit-simple var(--mx-d) linear both;
  }
}
`;

export default PRELOADER_CSS;