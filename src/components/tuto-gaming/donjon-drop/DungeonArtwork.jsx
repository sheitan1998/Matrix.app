import React, { useEffect, useState } from "react";
import { ImageOff } from "lucide-react";

const BRACKET_ART = {
  "1-50": { from: "#3a2a10", to: "#120d06" },
  "51-100": { from: "#1e3322", to: "#0a120c" },
  "101-150": { from: "#132b3a", to: "#071018" },
  "151-199": { from: "#2a1b3d", to: "#0e0818" },
  "200+": { from: "#3a1414", to: "#140606" },
};

export default function DungeonArtwork({ dungeon, className = "" }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [dungeon?.image]);
  const art = BRACKET_ART[dungeon?.levelBracket] || BRACKET_ART["1-50"];
  const image = dungeon?.image || null;
  const bossName = dungeon?.bossName || dungeon?.boss || "Boss";

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 35%, ${art.from} 0%, ${art.to} 72%)`,
      }}
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
        style={{ backgroundColor: "rgba(232,160,32,0.15)" }}
        aria-hidden="true"
      />
      {image && !failed ? (
        <img
          src={image}
          alt={`${bossName} — ${dungeon.name}`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-contain p-3"
          style={{ filter: "drop-shadow(0 0 18px rgba(240,180,74,0.28))" }}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-[#7f735f]">
          <ImageOff className="h-8 w-8" aria-hidden="true" />
          <span className="text-[9px] font-semibold">Visuel officiel indisponible</span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14100a] via-[#14100a]/10 to-transparent" />
    </div>
  );
}