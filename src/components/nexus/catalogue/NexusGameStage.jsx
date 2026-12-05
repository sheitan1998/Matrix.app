import React, { useEffect, useMemo, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { buildGameEmbedUrl, ensureGameDistributionSdk } from "@/lib/gameDistributionSdk";
import GameAudioControls from "./GameAudioControls";
import usePageAudio from "@/hooks/usePageAudio";

/**
 * Lecteur iframe d'un jeu GameDistribution/GameMonetize avec contrôles audio.
 * Le son est piloté par postMessage ; au rechargement, le réglage est aussi
 * transmis dans l'URL pour les jeux qui lisent les paramètres du lecteur.
 */
export default function NexusGameStage({ game }) {
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(80);
  const [applied, setApplied] = useState({ muted: false, volume: 80 });
  const [reloadKey, setReloadKey] = useState(0);
  const [loading, setLoading] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const iframeRef = useRef(null);
  const containerRef = useRef(null);
  // Gestionnaire audio de la page (GainNode) : agit sur les médias lus par la page.
  const { prime: primePageAudio } = usePageAudio({ volume, muted });

  const src = useMemo(() => buildGameEmbedUrl(game?.url, applied), [game?.url, applied]);

  useEffect(() => {
    if (game?.url) ensureGameDistributionSdk(game.url);
  }, [game?.url, reloadKey]);

  // Commandes envoyées au lecteur : les jeux compatibles les appliquent en direct.
  useEffect(() => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    const payloads = [
      { type: "gd-sdk", action: "audio", muted, volume: volume / 100 },
      { type: "setVolume", volume: volume / 100, muted },
      { type: "mute", muted },
    ];
    payloads.forEach((payload) => {
      try {
        win.postMessage(payload, "*");
      } catch {
        /* lecteur non coopératif : le rechargement applique le réglage */
      }
    });
  }, [muted, volume, reloadKey]);

  const reloadWithAudio = () => {
    setApplied({ muted, volume });
    setLoading(true);
    setReloadKey((key) => key + 1);
  };

  const toggleMute = () => {
    primePageAudio();
    setMuted((value) => !value);
  };

  const handleVolume = (value) => {
    primePageAudio();
    setVolume(value);
    if (value > 0) setMuted(false);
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
          onLoad={() => setLoading(false)}
          allow="autoplay; fullscreen; gamepad; accelerometer; gyroscope; clipboard-write"
          allowFullScreen
          className="w-full h-full border-0"
        />
      </div>

      <GameAudioControls
        muted={muted}
        volume={volume}
        onToggleMute={toggleMute}
        onVolumeChange={handleVolume}
        onReload={reloadWithAudio}
        onFullscreen={toggleFullscreen}
        fullscreen={fullscreen}
      />
    </div>
  );
}