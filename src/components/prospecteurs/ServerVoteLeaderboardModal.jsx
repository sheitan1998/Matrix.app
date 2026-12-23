import React from "react";
import { X, Trophy } from "lucide-react";
import ServerVoteRankRow from "./ServerVoteRankRow";

export default function ServerVoteLeaderboardModal({
  open,
  onClose,
  rows = [],
  periodLabel,
  total = 0,
  title = "Top votants — Semaine",
  emptyText = "Aucun vote cette semaine",
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      style={{ background: "rgba(10,5,15,0.85)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Classement complet — ${title}`}
    >
      <div
        className="w-full max-w-md max-h-[85vh] rounded-2xl overflow-hidden flex flex-col"
        style={{ background: "#12091c", border: "1px solid rgba(138,79,255,0.3)", boxShadow: "0 0 40px rgba(138,79,255,0.15)" }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: "1px solid rgba(138,79,255,0.2)" }}>
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: "rgba(251,191,36,0.12)", border: "1px solid rgba(251,191,36,0.25)" }}
            >
              <Trophy className="w-4 h-4" style={{ color: "#fbbf24" }} />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-black uppercase tracking-wider text-white">{title}</h2>
              <p className="text-[9px] text-white/35 truncate">
                {periodLabel}
                {total > 0 ? ` · ${total} votant${total > 1 ? "s" : ""}` : ""}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-white transition tap-sm shrink-0"
            aria-label="Fermer le classement"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-2 overflow-y-auto min-h-0">
          {rows.length > 0 ? (
            rows.map((row, index) => (
              <ServerVoteRankRow key={row.rank ?? index} row={row} last={index === rows.length - 1} />
            ))
          ) : (
            <p className="py-8 text-center text-[10px] text-white/30">{emptyText}</p>
          )}
        </div>

        <div className="px-5 py-3 flex items-center justify-center gap-1.5" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-live-pulse" />
          <span className="text-[9px] text-white/30">Mis à jour en direct</span>
        </div>
      </div>
    </div>
  );
}