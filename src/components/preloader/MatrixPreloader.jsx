import React from "react";
import MatrixPreloaderLogo from "./MatrixPreloaderLogo";

/**
 * Écran d'arrivée allégé : le logo Matrix reste affiché, mais sans décor animé
 * ni filtre SVG lourd. Il ne bloque jamais l'interaction et s'efface très vite.
 */
export default function MatrixPreloader() {
  return (
    <div className="mx-preloader-lite" aria-hidden="true">
      <div className="mx-preloader-lite__stage">
        <MatrixPreloaderLogo />
      </div>
    </div>
  );
}