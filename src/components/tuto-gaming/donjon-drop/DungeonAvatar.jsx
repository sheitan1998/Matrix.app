import React, { useEffect, useState } from "react";
import { ImageOff } from "lucide-react";

export default function DungeonAvatar({ dungeon, size = 64 }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [dungeon?.image]);
  const image = dungeon?.image || null;
  const bossName = dungeon?.bossName || dungeon?.boss || "Boss";

  return (
    <div
      className="relative shrink-0 overflow-hidden rounded-xl border"
      style={{
        width: size,
        height: size,
        borderColor: "#7a5a20",
        backgroundColor: "#0f0c07",
        boxShadow: "0 0 18px rgba(232,160,32,0.18)",
      }}
    >
      {image && !failed ? (
        <img
          src={image}
          alt={bossName}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain p-1.5"
          style={{ filter: "drop-shadow(0 0 10px rgba(240,180,74,0.25))" }}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-[#7f735f]">
          <ImageOff className="h-5 w-5" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}