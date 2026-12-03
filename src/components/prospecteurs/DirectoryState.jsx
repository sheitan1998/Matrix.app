import React from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

/** Erreur de chargement réseau/API — distincte d'un annuaire réellement vide. */
export function DirectoryError({ message = "Impossible de charger l'annuaire pour le moment.", onRetry }) {
  return (
    <div
      role="alert"
      className="rounded-xl p-8 text-center"
      style={{ background: "rgba(18,9,28,0.5)", border: "1px solid rgba(239,68,68,0.35)" }}
    >
      <AlertTriangle className="w-8 h-8 mx-auto mb-2" style={{ color: "#f87171" }} />
      <p className="text-xs font-bold text-white">{message}</p>
      <p className="text-[10px] text-white/50 mt-1">Vérifie ta connexion, puis réessaie.</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 h-8 px-3 rounded-lg text-[10px] font-bold text-white inline-flex items-center gap-1.5 tap-sm"
          style={{ background: "rgba(168,85,247,0.2)", border: "1px solid rgba(168,85,247,0.45)" }}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Réessayer
        </button>
      )}
    </div>
  );
}

/** État vide réel : aucun serveur ne correspond. */
export function DirectoryEmpty({ title, hint, action }) {
  return (
    <div
      className="rounded-xl p-8 text-center"
      style={{ background: "rgba(18,9,28,0.4)", border: "1px dashed rgba(138,79,255,0.15)" }}
    >
      <p className="text-xs font-bold text-white/70">{title}</p>
      {hint && <p className="text-[10px] text-white/40 mt-1">{hint}</p>}
      {action}
    </div>
  );
}