import React, { useState } from "react";
import { RotateCcw, Volume2 } from "lucide-react";
import useChildAudio from "@/hooks/useChildAudio";
import ChildFeedback from "@/components/parental/child/ChildFeedback";
import ChildReward from "@/components/parental/child/ChildReward";

const TILE_COUNT = 6;

export default function CacheCacheGame() {
  const { speak, chime, softTone } = useChildAudio();
  const [hidden, setHidden] = useState(() => Math.floor(Math.random() * TILE_COUNT));
  const [revealed, setRevealed] = useState([]);
  const [found, setFound] = useState(false);
  const [missed, setMissed] = useState(false);

  const reset = () => {
    setHidden(Math.floor(Math.random() * TILE_COUNT));
    setRevealed([]);
    setFound(false);
    setMissed(false);
  };

  const reveal = (index) => {
    if (found || revealed.includes(index)) return;
    setRevealed((value) => [...value, index]);
    if (index === hidden) {
      setFound(true);
      setMissed(false);
      speak("Bravo ! Tu as trouvé le petit poussin.", { rate: 0.82 });
      chime();
    } else {
      setMissed(true);
      speak("Essaie encore.", { rate: 0.82 });
      softTone();
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#B45309]">Cache-cache</p>
          <h3 className="mt-1 text-lg font-black">Soulève les feuilles pour trouver le poussin</h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => speak("Soulève les feuilles pour trouver le petit poussin.", { rate: 0.8 })}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-[#B45309]/25 bg-white/70 px-3 py-2 text-[10px] font-black text-[#5C4310]"
          >
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            Consigne
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-2xl bg-[#B45309] px-3 py-2 text-[10px] font-black text-white"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Rejouer
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {Array.from({ length: TILE_COUNT }, (_, index) => {
          const isRevealed = revealed.includes(index);
          const isHiddenAnimal = found && index === hidden;
          return (
            <button
              key={index}
              type="button"
              onClick={() => reveal(index)}
              disabled={found && isRevealed}
              aria-label={isRevealed ? (isHiddenAnimal ? "Le poussin" : "Une feuille") : "Soulever la feuille"}
              className={`flex min-h-[104px] items-center justify-center rounded-2xl border text-5xl transition hover:-translate-y-0.5 ${
                isHiddenAnimal
                  ? "border-[#B45309] bg-[#FFF1C2] ring-4 ring-[#F2C94C]/60"
                  : isRevealed
                    ? "border-[#B45309]/15 bg-white/55"
                    : "border-[#B45309]/15 bg-[#F7E7B8] hover:bg-[#FFF1C2]"
              }`}
            >
              <span aria-hidden="true">{isRevealed ? (isHiddenAnimal ? "🐣" : "🍃") : "🍃"}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex min-h-[2.5rem] items-center justify-center">
        {found && <ChildFeedback>Bravo ! Le poussin était là.</ChildFeedback>}
        {!found && missed && <ChildFeedback tone="soft">Cherche encore sous une autre feuille.</ChildFeedback>}
      </div>

      {found && (
        <div className="mx-auto mt-2 max-w-md">
          <ChildReward message="Tu as trouvé le petit poussin caché !" onReplay={reset} />
        </div>
      )}
    </div>
  );
}