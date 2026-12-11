import React, { useState } from "react";
import { ImageOff } from "lucide-react";
import { DUNGEON_BRACKET_IMAGES } from "@/lib/dungeonVisuals";

function pickBracketImage(dungeon) {
  const pool = DUNGEON_BRACKET_IMAGES[dungeon?.levelBracket];
  const images = Array.isArray(pool) ? pool : pool ? [pool] : [];
  if (!images.length) return null;

  const hash = [...String(dungeon?.id || dungeon?.name || "")].reduce(
    (total, char) => total + char.charCodeAt(0),
    0
  );
  return images[hash % images.length];
}

export default function DungeonAvatar({ dungeon, size = 64 }) {
  const [failed, setFailed] = useState(false);
  const image = dungeon?.image || pickBracketImage(dungeon);

  return (
    <div
      className="relative shrink-0 overflow-hidden rounded-full border"
      style={{
        width: size,
        height: size,
        borderColor: "#7a5a20",
        backgroundColor: "#0f0c07",
      }}
    >
      {image && !failed ? (
        <img
          src={image}
          alt={dungeon.boss}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-[#7f735f]">
          <ImageOff className="h-5 w-5" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}