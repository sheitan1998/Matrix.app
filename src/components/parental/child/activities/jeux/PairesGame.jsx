import React, { useState } from "react";
import { RotateCcw, Volume2 } from "lucide-react";
import useChildAudio from "@/hooks/useChildAudio";
import ChildFeedback from "@/components/parental/child/ChildFeedback";
import ChildReward from "@/components/parental/child/ChildReward";

const PAIRS = ["🐻", "🐰", "🦊"];

function makeCards() {
  return [...PAIRS, ...PAIRS]
    .map((emoji, index) => ({ id: `${emoji}-${index}`, emoji, matched: false }))
    .sort(() => Math.random() - 0.5);
}

export default function PairesGame() {
  const { speak, chime } = useChildAudio();
  const [cards, setCards] = useState(makeCards);
  const [flipped, setFlipped] = useState([]);
  const [busy, setBusy] = useState(false);
  const [finished, setFinished] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const reset = () => {
    setCards(makeCards());
    setFlipped([]);
    setBusy(false);
    setFinished(false);
    setFeedback(null);
  };

  const flip = (index) => {
    if (busy || finished) return;
    const card = cards[index];
    if (!card || card.matched || flipped.includes(index)) return;

    const next = [...flipped, index];
    setFlipped(next);

    if (next.length < 2) return;

    const [first, second] = next;
    if (cards[first].emoji === cards[second].emoji) {
      const remaining = cards.filter((value, cardIndex) => !value.matched && cardIndex !== first && cardIndex !== second).length;
      setCards((value) => value.map((item, cardIndex) => (cardIndex === first || cardIndex === second ? { ...item, matched: true } : item)));
      setFlipped([]);
      setFeedback("good");
      speak("Bravo ! Une paire.", { rate: 0.82 });
      chime();
      if (remaining === 0) {
        setFinished(true);
        speak("Bravo ! Toutes les paires sont trouvées.", { rate: 0.82 });
      }
    } else {
      setBusy(true);
      setFeedback("soft");
      speak("Ce ne sont pas les mêmes. Essaie encore.", { rate: 0.82 });
      setTimeout(() => {
        setFlipped([]);
        setBusy(false);
        setFeedback(null);
      }, 900);
    }
  };

  const matchedCount = cards.filter((card) => card.matched).length / 2;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#6D28D9]">Les paires</p>
          <h3 className="mt-1 text-lg font-black">Retrouve les deux amis identiques</h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => speak("Retourne deux cartes et retrouve les paires identiques.", { rate: 0.8 })}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-[#6D28D9]/25 bg-white/70 px-3 py-2 text-[10px] font-black text-[#3B2A6B]"
          >
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            Consigne
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-2xl bg-[#6D28D9] px-3 py-2 text-[10px] font-black text-white"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Rejouer
          </button>
        </div>
      </div>

      <p className="mt-2 text-center text-[10px] font-bold text-[#3B2A6B]/55">{matchedCount} / 3 paires trouvées</p>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {cards.map((card, index) => {
          const faceUp = card.matched || flipped.includes(index);
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => flip(index)}
              disabled={card.matched || finished}
              aria-label={faceUp ? card.emoji : "Carte cachée"}
              className={`flex min-h-[104px] items-center justify-center rounded-2xl border text-5xl transition hover:-translate-y-0.5 ${
                card.matched
                  ? "border-[#6D28D9] bg-[#E9E1FF] ring-2 ring-[#C4B5FD]"
                  : faceUp
                    ? "border-[#6D28D9]/30 bg-white"
                    : "border-[#6D28D9]/15 bg-[#D3C8FF] hover:bg-[#E0D8FF]"
              }`}
            >
              <span aria-hidden="true">{faceUp ? card.emoji : "✨"}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex min-h-[2.5rem] items-center justify-center">
        {feedback === "good" && <ChildFeedback>Bravo ! Une paire de trouvée.</ChildFeedback>}
        {feedback === "soft" && <ChildFeedback tone="soft">Ce ne sont pas les mêmes. Regarde encore.</ChildFeedback>}
      </div>

      {finished && (
        <div className="mx-auto mt-2 max-w-md">
          <ChildReward message="Tu as retrouvé toutes les paires !" onReplay={reset} />
        </div>
      )}
    </div>
  );
}