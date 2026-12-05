import React from "react";
import { Volume2, VolumeX, RotateCw, Maximize2, Minimize2 } from "lucide-react";

/**
 * Barre audio du lecteur de jeu : coupure du son, volume et rechargement.
 * Les commandes sont envoyées au lecteur (postMessage) et reprises dans
 * l'URL au rechargement pour les jeux qui lisent les paramètres.
 */
export default function GameAudioControls({
  muted,
  volume,
  onToggleMute,
  onVolumeChange,
  onReload,
  onFullscreen,
  fullscreen,
  className = "",
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-2 px-3 py-2 rounded-xl ${className}`}
      style={{ background: "rgba(15,8,24,0.92)", border: "1px solid rgba(168,85,247,0.28)" }}
    >
      <button
        onClick={onToggleMute}
        title={muted ? "Réactiver le son" : "Couper le son"}
        aria-pressed={muted}
        className="flex items-center gap-1.5 h-8 px-2.5 rounded-lg text-[10px] font-black uppercase tracking-wider text-white transition tap-sm"
        style={{
          background: muted ? "rgba(239,68,68,0.18)" : "rgba(168,85,247,0.18)",
          border: `1px solid ${muted ? "rgba(239,68,68,0.45)" : "rgba(168,85,247,0.45)"}`,
        }}
      >
        {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
        {muted ? "Son coupé" : "Son actif"}
      </button>

      <label className="flex items-center gap-2 flex-1 min-w-[140px]">
        <span className="text-[9px] font-black uppercase tracking-wider text-white/40">Volume</span>
        <input
          type="range"
          min="0"
          max="100"
          step="5"
          value={muted ? 0 : volume}
          onChange={(event) => onVolumeChange(Number(event.target.value))}
          aria-label="Volume du jeu"
          className="flex-1 h-1.5 cursor-pointer accent-purple-500"
          style={{ accentColor: "#a855f7" }}
        />
        <span className="text-[10px] font-mono font-bold text-white/60 w-8 text-right">
          {muted ? 0 : volume}%
        </span>
      </label>

      <button
        onClick={onReload}
        title="Recharger le jeu avec ce réglage audio"
        className="w-8 h-8 rounded-lg flex items-center justify-center text-white/60 hover:text-white transition tap-sm"
        style={{ background: "rgba(255,255,255,0.05)" }}
      >
        <RotateCw className="w-3.5 h-3.5" />
      </button>
      <button
        onClick={onFullscreen}
        title={fullscreen ? "Quitter le plein écran" : "Plein écran"}
        className="w-8 h-8 rounded-lg flex items-center justify-center text-white/60 hover:text-white transition tap-sm"
        style={{ background: "rgba(255,255,255,0.05)" }}
      >
        {fullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
}