import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { buildGameEmbedUrl, ensureGameDistributionSdk } from "@/lib/gameDistributionSdk";
import GameAudioControls from "./GameAudioControls";
import usePageAudio from "@/hooks/usePageAudio";

const DEFAULT_AUDIO = { muted: false, volume: 80 };

/**
 * Lecteur iframe d'un jeu GameDistribution/GameMonetize avec contrôles audio.
 *
 * L'état audio est la source de vérité : il est appliqué immédiatement au
 * GainNode de la page et transmis au lecteur (postMessage), sans rechargement.
 * « Recharger le jeu » relance uniquement l'iframe en conservant le réglage
 * courant (paramètres d'URL), sans recharger la page du navigateur.
 */
export default function NexusGameStage({ game }) {
  const [audio, setAudio] = useState(DEFAULT_AUDIO);
  const [applied, setApplied] = useState(DEFAULT_AUDIO);
  const [reloadKey, setReloadKey] = useState(0);
  const [loading, setLoading] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const iframeRef = useRef(null);
  const containerRef = useRef(null);
  // Gestionnaire audio de la page (GainNode) : appliqué dès l'interaction.
  const { prime: primePageAudio } = usePageAudio(audio);

  const src = useMemo(() => buildGameEmbedUrl(game?.url, applied), [game?.url, applied]);

  useEffect(() => {
    if (game?.url) ensureGameDistributionSdk(game.url);
  }, [game?.url, reloadKey]);

  // Commandes envoyées au lecteur : les jeux compatibles les appliquent en direct.
  // Une iframe non coopérative les ignore sans provoquer d'erreur.
  const pushAudio = useCallback(() => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    const level = audio.volume / 100;
    [
      { type: "gd-sdk", action: "audio", muted: audio.muted, volume: level },
      { type: "gd-sdk", action: "setVolume", muted: audio.muted, volume: level },
      { type: "setVolume", volume: level, muted: audio.muted },
      { type: "mute", muted: audio.muted },
    ].forEach((payload) => {
      try {
        win.postMessage(payload, "*");
      } catch {
        /* lecteur non coopératif : le rechargement applique le réglage */
      }
    });
  }, [audio.muted, audio.volume]);

  // Application immédiate à chaque changement de réglage.
  useEffect(() => {
    pushAudio();
  }, [pushAudio, reloadKey]);

  const handleLoad = () => {
    setLoading(false);
    // Le lecteur écoute maintenant : on lui transmet l'état courant.
    pushAudio();
    // Certains jeux initialisent leur SDK juste après le chargement.
    setTimeout(pushAudio, 400);
  };

  const reloadWithAudio = () => {
    // Le réglage courant est conservé et appliqué au nouveau lecteur.
    setApplied({ ...audio });
    setReloadKey((key) => key + 1);
  };

  const toggleMute = () => {
    // Le GainNode est prêt avant la mise à jour : le changement est appliqué sans délai.
    primePageAudio();
    setAudio((prev) => ({ ...prev, muted: !prev.muted }));
  };

  const handleVolume = (value) => {
    primePageAudio();
    setAudio((prev) => ({ ...prev, volume: value, muted: value > 0 ? false : prev.muted }));
  };

  const toggleFullscreen = async () => {
    if (!document.fullscreenElement) {
      await containerRef.current?.requestFullscreen?.().catch(() => {});
      setFullscreen(true);
    } else {
      await document.exitFullscreen?.();
      setFullscreen(false);
    }
  };

  if (!game?.url) return null;

  return (
    <div className="space-y-2">
      <div
        ref={containerRef}
        className="relative w-full rounded-2xl overflow-hidden"
        style={{ aspectRatio: "16 / 9", background: "#000", border: "1px solid rgba(168,85,247,0.3)" }}
      >
        {loading && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 pointer-events-none" style={{ background: "#07030c" }}>
            <Loader2 className="w-8 h-8 animate-spin" style={{ color: "#a855f7" }} />
            <p className="text-xs text-white/50">Chargement de {game.title}...</p>
          </div>
        )}
        <iframe
          key={`${game.url}-${reloadKey}`}
          ref={iframeRef}
          src={src}
          title={game.title}
          onLoad={handleLoad}
          allow="autoplay; fullscreen; gamepad; accelerometer; gyroscope; clipboard-write"
          allowFullScreen
          className="w-full h-full border-0"
        />
      </div>

      <GameAudioControls
        muted={audio.muted}
        volume={audio.volume}
        onToggleMute={toggleMute}
        onVolumeChange={handleVolume}
        onReload={reloadWithAudio}
        onFullscreen={toggleFullscreen}
        fullscreen={fullscreen}
      />
    </div>
  );
}