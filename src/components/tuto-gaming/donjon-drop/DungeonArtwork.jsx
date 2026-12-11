import React, { useState } from "react";
import { ImageOff } from "lucide-react";
import { DUNGEON_BRACKET_IMAGES } from "@/lib/dungeonVisuals";

const BRACKET_ART = {
  "1-50": { from: "#3a2a10", to: "#120d06" },
  "51-100": { from: "#1e3322", to: "#0a120c" },
  "101-150": { from: "#132b3a", to: "#071018" },
  "151-199": { from: "#2a1b3d", to: "#0e0818" },
  "200+": { from: "#3a1414", to: "#140606" },
};

function pickBracketImage(dungeon, artIndex) {
  const pool = DUNGEON_BRACKET_IMAGES[dungeon?.levelBracket];
  const images = Array.isArray(pool) ? pool : pool ? [pool] : [];
  if (!images.length) return null;

  if (Number.isInteger(artIndex)) {
    return images[artIndex % images.length];
  }

  const hash = [...String(dungeon?.id || dungeon?.name || "")].reduce(
    (total, char) => total + char.charCodeAt(0),
    0
  );
  return images[hash % images.length];
}

export default function DungeonArtwork({ dungeon, className = "", artIndex }) {
  const [failed, setFailed] = useState(false);
  const art = BRACKET_ART[dungeon?.levelBracket] || BRACKET_ART["1-50"];
  const image = dungeon?.image || pickBracketImage(dungeon, artIndex);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 35%, ${art.from} 0%, ${art.to} 72%)`,
      }}
    >
      {image && !failed ? (
        <img
          src={image}
          alt={`${dungeon.name} — ${dungeon.zone || "donjon Dofus"}`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-[#7f735f]">
          <ImageOff className="h-8 w-8" aria-hidden="true" />
          <span className="text-[9px] font-semibold">Artwork indisponible</span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14100a] via-[#14100a]/20 to-transparent" />
    </div>
  );
}