import React, { useState } from "react";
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
  const art = BRACKET_ART[dungeon?.levelBracket] || BRACKET_ART["1-50"];

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 35%, ${art.from} 0%, ${art.to} 72%)`,
      }}
    >
      {!failed && dungeon?.image ? (
        <>
          <img
            src={dungeon.image}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 h-full w-full scale-125 object-cover opacity-20 blur-lg"
          />
          <img
            src={dungeon.image}
            alt={`${dungeon.boss}, boss de ${dungeon.name}`}
            loading="lazy"
            onError={() => setFailed(true)}
            className="relative z-10 mx-auto h-full w-auto max-w-full object-contain p-3 drop-shadow-[0_12px_22px_rgba(0,0,0,0.7)]"
          />
        </>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-[#7f735f]">
          <ImageOff className="h-8 w-8" aria-hidden="true" />
          <span className="text-[9px] font-semibold">Artwork indisponible</span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14100a] via-transparent to-transparent" />
    </div>
  );
}