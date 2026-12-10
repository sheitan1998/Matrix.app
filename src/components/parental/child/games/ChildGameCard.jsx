import React from "react";
import { Gamepad2 } from "lucide-react";

export default function ChildGameCard({ game, onPlay }) {
  return (
    <button
      type="button"
      onClick={() => onPlay(game)}
      aria-label={`Jouer à ${game.title}`}
      className="flex min-h-[210px] flex-col items-start rounded-3xl border border-white/55 p-4 text-left shadow-[0_18px_45px_rgba(8,4,20,0.35)] transition hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B880]"
      style={{ background: `linear-gradient(145deg, ${game.toneFrom} 0%, ${game.toneTo} 100%)`, color: game.ink }}
    >
      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white/55 text-4xl" aria-hidden="true">
        {game.emoji}
      </span>
      <h3 className="mt-4 text-base font-black uppercase tracking-wide">{game.title}</h3>
      <p className="mt-1 text-xs font-semibold leading-relaxed opacity-75">{game.subtitle}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[11px] font-black uppercase tracking-wider" style={{ color: game.accent }}>
        <Gamepad2 className="h-4 w-4" aria-hidden="true" />
        Jouer
      </span>
    </button>
  );
}