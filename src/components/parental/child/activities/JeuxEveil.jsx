import React, { useState } from "react";
import { Sparkles } from "lucide-react";
import { CHILD_STANDALONE_GAMES } from "@/lib/childGames";
import ChildPanel from "@/components/parental/child/ChildPanel";
import ChildGameCard from "@/components/parental/child/games/ChildGameCard";
import ChildGamePlayer from "@/components/parental/child/games/ChildGamePlayer";

export default function JeuxEveil() {
  const [standalone, setStandalone] = useState(null);

  if (standalone) {
    return <ChildGamePlayer game={standalone} onBack={() => setStandalone(null)} />;
  }

  return (
    <div className="space-y-4">
      <ChildPanel>
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-black">Les jeux d'éveil</h2>
            <p className="text-[11px] font-semibold text-[#5C4310]/60">Touche, écoute et découvre, sans score ni chronomètre.</p>
          </div>
        </div>
      </ChildPanel>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CHILD_STANDALONE_GAMES.map((game) => (
          <ChildGameCard key={game.id} game={game} onPlay={setStandalone} />
        ))}
      </div>
    </div>
  );
}