import React, { useState } from "react";
import { ArrowLeft, Gamepad2, Sparkles } from "lucide-react";
import { CHILD_GAMES } from "@/lib/childSpaceData";
import ChildPanel from "@/components/parental/child/ChildPanel";
import CacheCacheGame from "@/components/parental/child/activities/jeux/CacheCacheGame";
import IntrusGame from "@/components/parental/child/activities/jeux/IntrusGame";
import PairesGame from "@/components/parental/child/activities/jeux/PairesGame";

const GAME_COMPONENTS = {
  "cache-cache": CacheCacheGame,
  intrus: IntrusGame,
  paires: PairesGame,
};

export default function JeuxEveil() {
  const [gameId, setGameId] = useState(null);
  const Game = gameId ? GAME_COMPONENTS[gameId] : null;
  const selected = CHILD_GAMES.find((game) => game.id === gameId);

  if (Game && selected) {
    return (
      <ChildPanel>
        <button
          type="button"
          onClick={() => setGameId(null)}
          className="mb-3 inline-flex items-center gap-1.5 rounded-xl border border-[#B45309]/25 bg-white/70 px-3 py-1.5 text-[10px] font-black text-[#5C4310]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Tous les jeux
        </button>
        <Game />
      </ChildPanel>
    );
  }

  return (
    <div className="space-y-4">
      <ChildPanel>
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-black">Choisis un petit jeu</h2>
            <p className="text-[11px] font-semibold text-[#5C4310]/60">Des jeux courts, sans chronomètre et sans perdre.</p>
          </div>
        </div>
      </ChildPanel>

      <div className="grid gap-3 sm:grid-cols-3">
        {CHILD_GAMES.map((game) => (
          <button
            key={game.id}
            type="button"
            onClick={() => setGameId(game.id)}
            className="flex min-h-[190px] flex-col items-start rounded-3xl border border-white/55 p-4 text-left shadow-[0_18px_45px_rgba(8,4,20,0.35)] transition hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B880]"
            style={{ background: `linear-gradient(145deg, ${game.toneFrom} 0%, ${game.toneTo} 100%)`, color: game.ink }}
          >
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/55 text-3xl" aria-hidden="true">{game.emoji}</span>
            <h3 className="mt-4 text-base font-black uppercase tracking-wide">{game.title}</h3>
            <p className="mt-1 text-xs font-semibold leading-relaxed opacity-75">{game.subtitle}</p>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[11px] font-black uppercase tracking-wider" style={{ color: game.accent }}>
              <Gamepad2 className="h-4 w-4" aria-hidden="true" />
              Jouer
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}