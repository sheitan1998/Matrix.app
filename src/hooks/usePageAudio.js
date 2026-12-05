import { useCallback, useEffect, useRef } from "react";

const MEDIA_SELECTOR = "audio, video";

/**
 * Gestionnaire audio de la page.
 *
 * Un GainNode maître (Web Audio API) applique le volume et la coupure du son
 * aux médias lus par la page. Le contexte n'est créé qu'à la première
 * interaction (politique des navigateurs) via `prime()`.
 *
 * Un jeu chargé dans une iframe externe n'est pas routable depuis la page :
 * il reste piloté séparément (postMessage / paramètres d'URL) et son échec
 * n'interrompt jamais ce gestionnaire.
 */
export default function usePageAudio({ volume = 100, muted = false } = {}) {
  const contextRef = useRef(null);
  const gainRef = useRef(null);
  const routedRef = useRef(null);
  const level = muted ? 0 : Math.min(1, Math.max(0, volume / 100));
  // Niveau courant appliqué dès la création du contexte (première interaction).
  const levelRef = useRef(level);
  levelRef.current = level;

  const routePageMedia = useCallback(() => {
    const context = contextRef.current;
    const gain = gainRef.current;
    if (!context || !gain || !routedRef.current) return;
    document.querySelectorAll(MEDIA_SELECTOR).forEach((element) => {
      if (routedRef.current.has(element)) return;
      try {
        const source = context.createMediaElementSource(element);
        source.connect(gain);
        routedRef.current.set(element, source);
      } catch {
        /* média protégé ou cross-origin : ignoré sans interrompre la page */
      }
    });
  }, []);

  const prime = useCallback(() => {
    if (typeof window === "undefined") return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    try {
      if (!contextRef.current) {
        contextRef.current = new AudioContextClass();
        gainRef.current = contextRef.current.createGain();
        gainRef.current.connect(contextRef.current.destination);
        routedRef.current = new WeakMap();
        gainRef.current.gain.value = levelRef.current;
      }
      if (contextRef.current.state === "suspended") {
        contextRef.current.resume().catch(() => {});
      }
      routePageMedia();
    } catch {
      /* Web Audio indisponible : les médias restent pilotés par leur volume */
    }
  }, [routePageMedia]);

  useEffect(() => {
    const context = contextRef.current;
    const gain = gainRef.current;
    if (gain && context) {
      try {
        gain.gain.setTargetAtTime(level, context.currentTime, 0.02);
      } catch {
        gain.gain.value = level;
      }
    }
    document.querySelectorAll(MEDIA_SELECTOR).forEach((element) => {
      try {
        element.muted = muted;
        // Un média routé est déjà atténué par le GainNode : pas de double réduction.
        if (!routedRef.current?.has(element)) element.volume = level;
      } catch {
        /* volume non modifiable sur ce média */
      }
    });
  }, [level, muted]);

  useEffect(
    () => () => {
      try {
        contextRef.current?.close?.();
      } catch {
        /* contexte déjà fermé */
      }
    },
    []
  );

  return { prime };
}