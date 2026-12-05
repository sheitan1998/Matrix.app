import React from "react";

/**
 * Logo animé Matrix Hub de l'écran de chargement (couronne + mot MATRIX + HUB).
 * L'animation est entièrement pilotée par les classes CSS .mx-*.
 */
export default function MatrixPreloaderLogo() {
  return (
    <svg
      className="mx-logo"
      viewBox="0 0 640 345"
      xmlns="http://www.w3.org/2000/svg"
      focusable="false"
      role="img"
      aria-label="Matrix Hub"
    >
      <defs>
        <path
          id="mx-wordpath"
          d="M74.7 190.0 L93.6 101.0 L116.7 101.0 L128.3 147.3 L159.5 101.0 L182.6 101.0 L163.7 190.0 L142.3 190.0 L153.7 136.6 L127.5 175.8 L116.9 175.8 L107.4 136.6 L96.0 190.0 Z M172.6 190.0 L220.0 101.0 L243.1 101.0 L252.7 190.0 L229.5 190.0 L228.4 170.4 L205.2 170.4 L195.7 190.0 Z M214.3 152.6 L226.8 152.6 L226.3 125.9 Z M280.5 101.0 L355.3 101.0 L351.1 120.6 L324.4 120.6 L309.6 190.0 L288.3 190.0 L303.0 120.6 L276.3 120.6 Z M364.2 101.0 L417.6 101.0 L436.6 111.7 L436.0 131.3 L425.1 149.1 L407.6 156.2 L423.6 190.0 L398.6 190.0 L387.3 159.7 L373.0 159.7 L366.6 190.0 L345.2 190.0 Z M381.4 120.6 L408.1 120.6 L412.3 125.9 L410.4 134.8 L403.9 140.2 L377.2 140.2 Z M451.4 101.0 L474.5 101.0 L455.6 190.0 L432.5 190.0 Z M483.4 101.0 L508.3 101.0 L517.9 131.3 L540.4 101.0 L565.3 101.0 L527.4 145.5 L546.4 190.0 L521.5 190.0 L511.9 159.7 L489.4 190.0 L464.5 190.0 L502.4 145.5 Z"
          fillRule="evenodd"
          clipRule="evenodd"
        />
        <clipPath id="mx-word">
          <use href="#mx-wordpath" />
        </clipPath>
        <clipPath id="mx-crown-clip">
          <path d="M447 58 L515 188 L487 205 L538 322 L632 238 L662 252 L748 180 L693 290 L668 282 L615 410 Q547 392 480 392 L447 332 L414 392 Q347 392 279 410 L226 282 L201 290 L146 180 L232 252 L262 238 L356 322 L407 205 L379 188 Z" />
        </clipPath>

        <linearGradient id="mx-letter" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="mx-l1" />
          <stop offset="0.55" className="mx-l2" />
          <stop offset="1" className="mx-l3" />
        </linearGradient>
        <linearGradient id="mx-crown-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cf9bff" />
          <stop offset="0.5" stopColor="#9004f5" />
          <stop offset="1" stopColor="#5a14c9" />
        </linearGradient>
        <linearGradient id="mx-band-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b57bff" />
          <stop offset="1" stopColor="#6a1fd6" />
        </linearGradient>
        <linearGradient id="mx-hub" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b57bff" />
          <stop offset="1" stopColor="#8b3dff" />
        </linearGradient>
        <linearGradient id="mx-beam-cyan" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#22e6ff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#22e6ff" stopOpacity="0.8" />
          <stop offset="1" stopColor="#22e6ff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="mx-beam-violet" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#b57bff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#d9b8ff" />
          <stop offset="1" stopColor="#b57bff" stopOpacity="0" />
        </linearGradient>
        <filter id="mx-blur-s" x="-10%" y="-30%" width="120%" height="160%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter id="mx-blur-c" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="30" />
        </filter>
      </defs>

      <g className="mx-wordgrp">
        <g clipPath="url(#mx-word)">
          <rect className="mx-word-base" x="60" y="80" width="520" height="130" />
          <g className="mx-slats">
            <rect className="mx-slat" x="70" y="80" width="63.6" height="130" fill="url(#mx-letter)" />
            <rect className="mx-slat" x="133" y="80" width="63.6" height="130" fill="url(#mx-letter)" />
            <rect className="mx-slat" x="196" y="80" width="63.6" height="130" fill="url(#mx-letter)" />
            <rect className="mx-slat" x="259" y="80" width="63.6" height="130" fill="url(#mx-letter)" />
            <rect className="mx-slat" x="322" y="80" width="63.6" height="130" fill="url(#mx-letter)" />
            <rect className="mx-slat" x="385" y="80" width="63.6" height="130" fill="url(#mx-letter)" />
            <rect className="mx-slat" x="448" y="80" width="63.6" height="130" fill="url(#mx-letter)" />
            <rect className="mx-slat" x="511" y="80" width="63.6" height="130" fill="url(#mx-letter)" />
          </g>
          <rect className="mx-beam mx-beam--cyan" x="-90" y="60" width="20" height="170" fill="url(#mx-beam-cyan)" />
          <rect className="mx-beam mx-beam--violet" x="-90" y="60" width="30" height="170" fill="url(#mx-beam-violet)" />
        </g>
        <use className="mx-edge-glow" href="#mx-wordpath" fill="none" strokeWidth="7" filter="url(#mx-blur-s)" />
        <use
          className="mx-edge"
          href="#mx-wordpath"
          fill="none"
          strokeWidth="3.6"
          strokeLinejoin="miter"
          strokeMiterlimit="4"
        />
      </g>

      <g className="mx-crown">
        <g transform="translate(320 6) scale(0.2) translate(-447 -58)">
          <path
            className="mx-crown-glow"
            d="M447 58 L515 188 L487 205 L538 322 L632 238 L662 252 L748 180 L693 290 L668 282 L615 410 Q547 392 480 392 L447 332 L414 392 Q347 392 279 410 L226 282 L201 290 L146 180 L232 252 L262 238 L356 322 L407 205 L379 188 Z"
            filter="url(#mx-blur-c)"
          />
          <path
            className="mx-crown-fill"
            d="M447 58 L515 188 L487 205 L538 322 L632 238 L662 252 L748 180 L693 290 L668 282 L615 410 Q547 392 480 392 L447 332 L414 392 Q347 392 279 410 L226 282 L201 290 L146 180 L232 252 L262 238 L356 322 L407 205 L379 188 Z"
            fill="url(#mx-crown-grad)"
          />
          <path
            className="mx-crown-fill"
            d="M447 58 L515 188 L487 205 L447 300 L407 205 L379 188 Z"
            fill="#e2c3ff"
            fillOpacity="0.22"
          />
          <path
            className="mx-crown-fill"
            d="M270 422 Q447 398 624 422 Q447 452 270 422 Z"
            fill="url(#mx-band-grad)"
          />
          <g clipPath="url(#mx-crown-clip)">
            <rect className="mx-crown-shine" x="-140" y="30" width="90" height="440" fill="url(#mx-beam-violet)" />
          </g>
          <path
            className="mx-crown-line"
            d="M447 58 L515 188 L487 205 L538 322 L632 238 L662 252 L748 180 L693 290 L668 282 L615 410 Q547 392 480 392 L447 332 L414 392 Q347 392 279 410 L226 282 L201 290 L146 180 L232 252 L262 238 L356 322 L407 205 L379 188 Z"
            pathLength="1"
            fill="none"
            strokeWidth="9"
            strokeLinejoin="round"
          />
        </g>
      </g>

      <text
        className="mx-hubtext"
        x="320"
        y="258"
        textAnchor="middle"
        fontFamily="Orbitron, Eurostile, 'Segoe UI', Arial, sans-serif"
        fontWeight="700"
        fontSize="58"
        textLength="170"
        lengthAdjust="spacing"
        fill="url(#mx-hub)"
      >
        HUB
      </text>
      <path className="mx-swoosh" d="M200 296 L320 285 L440 296 L320 291 Z" fill="url(#mx-hub)" />
      <text
        className="mx-tag"
        x="320"
        y="330"
        textAnchor="middle"
        fontFamily="Orbitron, Eurostile, 'Segoe UI', Arial, sans-serif"
        fontWeight="600"
        fontSize="20"
        textLength="230"
        lengthAdjust="spacing"
        fill="#d8c6f7"
      >
        matrix-hub.app
      </text>
    </svg>
  );
}