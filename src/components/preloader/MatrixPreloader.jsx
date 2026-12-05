import React, { useEffect, useRef, useState } from "react";
import MatrixPreloaderLogo from "./MatrixPreloaderLogo";
import PRELOADER_CSS from "./matrixPreloaderStyles";

/** Durée d'affichage garantie, identique à --mx-d dans les styles. */
const PRELOADER_DURATION_MS = 3500;

/** Étincelles du décor (positions, tailles, dérives et départs). */
const SPARKS = [
  { x: "6%", s: 3, dx: 40, t: 0.02 },
  { x: "11%", s: 2, dx: -30, t: 0.3 },
  { x: "16%", s: 4, dx: 60, t: 0.12 },
  { x: "22%", s: 2, dx: -50, t: 0.4 },
  { x: "28%", s: 3, dx: 30, t: 0.06 },
  { x: "34%", s: 2, dx: -40, t: 0.22 },
  { x: "40%", s: 4, dx: 50, t: 0.34 },
  { x: "46%", s: 2, dx: -60, t: 0.1 },
  { x: "52%", s: 3, dx: 40, t: 0.46 },
  { x: "58%", s: 2, dx: -30, t: 0.18 },
  { x: "64%", s: 4, dx: 55, t: 0.28 },
  { x: "70%", s: 2, dx: -45, t: 0.04 },
  { x: "76%", s: 3, dx: 35, t: 0.38 },
  { x: "82%", s: 2, dx: -55, t: 0.14 },
  { x: "88%", s: 4, dx: 45, t: 0.26 },
  { x: "94%", s: 2, dx: -35, t: 0.42 },
];

/**
 * Écran de chargement Matrix Hub : affiché à l'arrivée du visiteur, il se
 * superpose au site puis disparaît seul à la fin de --mx-d (3500 ms) et est
 * retiré du DOM : le site reste visible et cliquable.
 */
export default function MatrixPreloader() {
  const [visible, setVisible] = useState(true);
  const overlayRef = useRef(null);

  useEffect(() => {
    const element = overlayRef.current;
    if (!element) return undefined;

    const startedAt = Date.now();
    let removed = false;
    let exitTimer = null;
    const remove = () => {
      if (removed) return;
      removed = true;
      setVisible(false);
    };
    // Si une animation est raccourcie par un style externe, l'écran reste
    // affiché jusqu'à la fin des 3500 ms avant de disparaître.
    const removeAtEnd = () => {
      const remaining = PRELOADER_DURATION_MS - (Date.now() - startedAt);
      if (remaining <= 0) {
        remove();
        return;
      }
      if (!exitTimer) exitTimer = setTimeout(remove, remaining);
    };
    const onAnimationEnd = (event) => {
      if (
        event.target === element &&
        (event.animationName === "mx-exit" || event.animationName === "mx-exit-simple")
      ) {
        removeAtEnd();
      }
    };

    element.addEventListener("animationend", onAnimationEnd);
    // Filet de sécurité (onglet en arrière-plan, animation interrompue, etc.).
    const timer = setTimeout(remove, PRELOADER_DURATION_MS + 400);

    return () => {
      element.removeEventListener("animationend", onAnimationEnd);
      clearTimeout(timer);
      if (exitTimer) clearTimeout(exitTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: PRELOADER_CSS }} />
      <div ref={overlayRef} className="mx-preloader" aria-hidden="true">
        <span className="mx-smoke mx-smoke--a" />
        <span className="mx-smoke mx-smoke--b" />
        <span className="mx-smoke mx-smoke--c" />
        <span className="mx-rays" />
        <span className="mx-slash mx-slash--a" />
        <span className="mx-slash mx-slash--b" />
        {SPARKS.map((spark, index) => (
          <span
            key={index}
            className="mx-spark"
            style={{ "--x": spark.x, "--s": `${spark.s}px`, "--dx": `${spark.dx}px`, "--t": spark.t }}
          />
        ))}
        <span className="mx-ring" />
        <span className="mx-flare" />
        <span className="mx-scan" />
        <div className="mx-stage">
          <MatrixPreloaderLogo />
        </div>
      </div>
    </>
  );
}