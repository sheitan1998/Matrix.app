import React from "react";

const RANK_STYLES = [
  { color: "#fbbf24", background: "rgba(251,191,36,0.15)" },
  { color: "#cbd5e1", background: "rgba(203,213,225,0.15)" },
  { color: "#d97706", background: "rgba(217,119,6,0.15)" },
  { color: "rgba(255,255,255,0.45)", background: "rgba(255,255,255,0.06)" },
];

export default function ServerVoteRankRow({ row, last = false }) {
  const rankStyle = RANK_STYLES[Math.min(Number(row.rank || 99) - 1, 3)] || RANK_STYLES[3];
  const name = row.name || "Anonyme";
  const initial = name.charAt(0).toUpperCase();
  const votesLabel = `${row.votes} ${Number(row.votes) > 1 ? "votes" : "vote"}`;

  return (
    <div
      className="flex items-center gap-2.5 py-1.5"
      style={{ borderBottom: last ? "none" : "1px solid rgba(255,255,255,0.04)" }}
    >
      <span
        className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-black shrink-0"
        style={{ color: rankStyle.color, background: rankStyle.background }}
      >
        {row.rank}
      </span>

      <div
        className="relative w-7 h-7 rounded-full overflow-hidden flex items-center justify-center text-[10px] font-black text-white shrink-0"
        style={{ background: "linear-gradient(135deg, #8a4fff, #5b21b6)" }}
      >
        <span aria-hidden="true">{initial}</span>
        {row.avatar_url && (
          <img
            src={row.avatar_url}
            alt=""
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
            onError={(event) => { event.currentTarget.style.display = "none"; }}
          />
        )}
      </div>

      <span className="flex-1 min-w-0 text-[11px] font-bold text-white/85 truncate" title={name}>
        {name}
      </span>
      <span className="text-[10px] font-black shrink-0" style={{ color: "#c4b5fd" }}>
        {votesLabel}
      </span>
    </div>
  );
}