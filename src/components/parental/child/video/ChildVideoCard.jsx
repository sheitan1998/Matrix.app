import React, { useState } from "react";
import { Music, Play } from "lucide-react";

export default function ChildVideoCard({ item, onPlay }) {
  const [failed, setFailed] = useState(false);
  const thumbnail = item.thumbnail || (item.youtubeId ? `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg` : null);

  return (
    <button
      type="button"
      onClick={() => onPlay(item)}
      aria-label={`Lire ${item.title}, durée ${item.duration}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#F2B880]/30 bg-[#FFF6E6] text-left text-[#3B2A4A] shadow-[0_18px_45px_rgba(8,4,20,0.35)] transition hover:-translate-y-0.5 hover:border-[#F2B880] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B880]"
    >
      <span className="relative block aspect-video w-full overflow-hidden bg-[#E9E2FF]">
        {thumbnail && !failed ? (
          <img
            src={thumbnail}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            onError={() => setFailed(true)}
          />
        ) : (
          <span className="grid h-full w-full place-items-center bg-[linear-gradient(135deg,#FFE3D3_0%,#E9E2FF_100%)]">
            <Music className="h-12 w-12 text-[#7C3AED]" aria-hidden="true" />
          </span>
        )}
        <span className="absolute inset-0 grid place-items-center bg-black/20">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-[#FFF6E6]/95 text-[#3B2A4A] shadow-lg">
            <Play className="ml-0.5 h-6 w-6" fill="currentColor" aria-hidden="true" />
          </span>
        </span>
        <span className="absolute bottom-2 right-2 rounded-full bg-black/65 px-2 py-0.5 text-[10px] font-black text-white">
          {item.duration}
        </span>
      </span>
      <span className="flex flex-1 flex-col gap-2 p-3">
        <span className="text-sm font-black leading-snug">{item.title}</span>
        <span className="mt-auto inline-flex items-center justify-center gap-1.5 rounded-2xl bg-[#3B2A4A] px-3 py-2 text-xs font-black text-[#FFF6E6]">
          <Play className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true" />
          Regarder
        </span>
      </span>
    </button>
  );
}