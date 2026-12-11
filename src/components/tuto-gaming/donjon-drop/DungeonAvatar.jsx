import React, { useState } from "react";
import { ImageOff } from "lucide-react";

export default function DungeonAvatar({ dungeon, size = 64 }) {
  const [failed, setFailed] = useState(false);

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
      {!failed && dungeon?.image ? (
        <img
          src={dungeon.image}
          alt={dungeon.boss}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain p-1"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-[#7f735f]">
          <ImageOff className="h-5 w-5" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}