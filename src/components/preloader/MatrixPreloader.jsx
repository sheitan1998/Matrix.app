import React, { useEffect, useRef, useState } from "react";
import MatrixPreloaderLogo from "./MatrixPreloaderLogo";

const PRELOADER_VIDEO_URL =
  "https://media.base44.com/videos/public/69e14a987a927963a9924d5a/cc72895cc_matrix-fond-noir.mp4";
const HOLD_MS = 3500;
const FADE_MS = 250;

/**
 * Écran d'arrivée : la vidéo Matrix reste visible 3,5 s au lancement.
 * Lecture automatique fiable sur mobile (muted + playsInline), puis fondu
 * d'opacité uniquement — aucune animation lourde pour le GPU.
 */
export default function MatrixPreloader() {
  const videoRef = useRef(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      try {
        const playAttempt = video.play();
        if (playAttempt?.catch) {
          // Un refus d'autoplay laisse simplement le logo de secours visible ;
          // onError gère les vrais problèmes de chargement de la vidéo.
          playAttempt.catch(() => {});
        }
      } catch {
        setVideoFailed(true);
      }
    }

    const holdTimer = setTimeout(() => setLeaving(true), HOLD_MS);
    const removeTimer = setTimeout(() => setGone(true), HOLD_MS + FADE_MS);

    return () => {
      clearTimeout(holdTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      className={`mx-video-preloader${leaving ? " is-leaving" : ""}`}
      aria-hidden="true"
    >
      <div className="mx-video-preloader__fallback">
        <MatrixPreloaderLogo />
      </div>

      {!videoFailed && (
        <video
          ref={videoRef}
          className={`mx-video-preloader__media${videoReady ? " is-ready" : ""}`}
          src={PRELOADER_VIDEO_URL}
          autoPlay
          muted
          playsInline
          loop
          preload="auto"
          disablePictureInPicture
          onPlaying={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
        />
      )}
    </div>
  );
}