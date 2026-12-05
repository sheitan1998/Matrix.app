import { useCallback, useEffect, useRef } from "react";

const MEDIA_SELECTOR = "audio, video";
const RAMP_SECONDS = 0.015;

const clampLevel = (value) => Math.min(1, Math.max(0, Number.isFinite(value) ? value : 0));

function collectMedia(root, media) {
  if (!root) return;
  try {
    root.querySelectorAll(MEDIA_SELECTOR).forEach((element) => media.add(element));
  } catch {
    /* document inaccessible */
  }
}

/**
 * Médias réellement atteignables : page courante et iframes de même origine.
 * Une iframe cross-origin (jeu tiers) est ignorée sans erreur par le navigateur.
 */
function reachableMedia() {
  const media = new Set();
  collectMedia(document, media);
  document.querySelectorAll("iframe").forEach((frame) => {
    try {
      collectMedia(frame.contentDocument, media);
    } catch {
      /* cross-origin : accès interdit, ignoré */
    }
  });
  return media;
}

/**
 * Gestionnaire audio de la page (Web Audio API).
 *
 * Un GainNode maître applique immédiatement le volume et la coupure du son
 * à tous les médias atteignables. Le contexte est créé à la première
 * interaction (politique des navigateurs) via `prime()`.
 */
export default function usePageAudio({ volume = 100, muted = false } = {}) {
  const contextRef = useRef(null);
  const gainRef = useRef(null);
  const routedRef = useRef(null);
  const stateRef = useRef({ level: 0.8, muted: false });

  const level = muted ? 0 : clampLevel(volume / 100);
  stateRef.current = { level, muted };

  const applyToMedia = useCallback((context, gain) => {
    reachableMedia().forEach((element) => {
      try {
        if (routedRef.current && !routedRef.current.has(element)) {
          context.createMediaElementSource(element).connect(gain);
          routedRef.current.add(element);
        }
        element.muted = stateRef.current.muted;
      } catch {
        try {
          element.muted = stateRef.current.muted;
        } catch {
          /* média protégé : ignoré */
        }
      }
    });
  }, []);

  const applyGain = useCallback(() => {
    const context = contextRef.current;
    const gain = gainRef.current;
    if (!context || !gain) return;
    try {
      gain.gain.setTargetAtTime(stateRef.current.level, context.currentTime, RAMP_SECONDS);
    } catch {
      gain.gain.value = stateRef.current.level;
    }
  }, []);

  const prime = useCallback(() => {
    if (typeof window === "undefined") return null;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    try {
      if (!contextRef.current) {
        const context = new AudioContextClass();
        const gain = context.createGain();
        gain.gain.value = stateRef.current.level;
        gain.connect(context.destination);
        contextRef.current = context;
        gainRef.current = gain;
        routedRef.current = new WeakSet();
      }
      if (contextRef.current.state === "suspended") {
        contextRef.current.resume().catch(() => {});
      }
      applyToMedia(contextRef.current, gainRef.current);
      applyGain();
      return gainRef.current;
    } catch {
      return null;
    }
  }, [applyGain, applyToMedia]);

  // Application immédiate à chaque changement de réglage (dès que le contexte existe).
  useEffect(() => {
    if (!gainRef.current || !contextRef.current) return;
    applyGain();
    applyToMedia(contextRef.current, gainRef.current);
  }, [level, muted, applyGain, applyToMedia]);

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