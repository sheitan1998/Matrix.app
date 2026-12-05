import React from "react";
import { Volume2, VolumeX, RotateCw, Maximize2, Minimize2 } from "lucide-react";

/**
 * Contrôles audio discrets du lecteur : coupure du son, volume, rechargement
 * et plein écran. Aucun message d'avertissement n'est affiché.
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
  const level = muted ? 0 : volume;

  return (
    <div className={`flex items-center justify-end gap-1.5 ${className}`}>
      <button
        onClick={onToggleMute}
        title={muted ? "Activer le son" : "Couper le son"}
        aria-label={muted ? "Activer le son" : "Couper le son"}
        aria-pressed={muted}
        className="w-7 h-7 rounded-md flex items-center justify-center transition tap-sm"
        style={{
          background: muted ? "rgba(239,68,68,0.14)" : "rgba(168,85,247,0.12)",
          border: `1px solid ${muted ? "rgba(239,68,68,0.35)" : "rgba(168,85,247,0.3)"}`,
          color: muted ? "#f87171" : "#c084fc",
        }}
      >
        {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
      </button>

      <input
        type="range"
        min="0"
        max="100"
        step="5"
        value={level}
        onChange={(event) => onVolumeChange(Number(event.target.value))}
        aria-label="Volume du jeu"
        className="w-20 sm:w-24 h-1.5 cursor-pointer"
        style={{ accentColor: "#a855f7" }}
      />

      <span className="text-[9px] font-mono font-bold text-white/45 w-7 text-right">{level}%</span>

      <button
        onClick={onReload}
        title="Recharger le jeu avec ce réglage audio"
        aria-label="Recharger le jeu avec ce réglage audio"
        className="w-7 h-7 rounded-md flex items-center justify-center text-white/45 hover:text-white transition tap-sm"
        style={{ background: "rgba(255,255,255,0.04)" }}
      >
        <RotateCw className="w-3.5 h-3.5" />
      </button>
      <button
        onClick={onFullscreen}
        title={fullscreen ? "Quitter le plein écran" : "Plein écran"}
        aria-label={fullscreen ? "Quitter le plein écran" : "Plein écran"}
        className="w-7 h-7 rounded-md flex items-center justify-center text-white/45 hover:text-white transition tap-sm"
        style={{ background: "rgba(255,255,255,0.04)" }}
      >
        {fullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
}