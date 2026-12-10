import React, { useState } from "react";
import { RotateCcw, Volume2 } from "lucide-react";
import useChildAudio from "@/hooks/useChildAudio";
import ChildFeedback from "@/components/parental/child/ChildFeedback";
import ChildReward from "@/components/parental/child/ChildReward";

const BASE = ["🐶", "🐱", "🐰", "🐻", "🦊", "🐸", "🐼", "🦁"];
const ODD = ["🐔", "🐢", "🦉", "🐟", "🐨", "🐮", "🐷", "🐵"];

function makeRound() {
  const base = BASE[Math.floor(Math.random() * BASE.length)];
  const odd = ODD[Math.floor(Math.random() * ODD.length)];
  const items = [base, base, base, odd].sort(() => Math.random() - 0.5);
  return { items, answerIndex: items.indexOf(odd) };
}

export default function IntrusGame() {
  const { speak, chime, softTone } = useChildAudio();
  const [round, setRound] = useState(1);
  const [data, setData] = useState(() => makeRound());
  const [feedback, setFeedback] = useState(null);
  const [finished, setFinished] = useState(false);

  const start = () => {
    setRound(1);
    setData(makeRound());
    setFeedback(null);
    setFinished(false);
    speak("Trouve l'intrus.", { rate: 0.82 });
  };

  const next = () => {
    setRound((value) => value + 1);
    setData(makeRound());
    setFeedback(null);
    speak("Trouve l'intrus.", { rate: 0.82 });
  };

  const choose = (index) => {
    if (finished || feedback === "good") return;
    if (index === data.answerIndex) {
      setFeedback("good");
      speak("Bravo !", { rate: 0.82 });
      chime();
      setTimeout(() => {
        if (round >= 3) setFinished(true);
        else next();
      }, 1200);
    } else {
      setFeedback("soft");
      speak("Essaie encore.", { rate: 0.82 });
      softTone();
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#15803D]">L'intrus</p>
          <h3 className="mt-1 text-lg font-black">Montre celui qui est différent</h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => speak("Trouve l'intrus.", { rate: 0.8 })}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-[#15803D]/25 bg-white/70 px-3 py-2 text-[10px] font-black text-[#1F4D3A]"
          >
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            Consigne
          </button>
          <button
            type="button"
            onClick={start}
            className="inline-flex items-center gap-1.5 rounded-2xl bg-[#15803D] px-3 py-2 text-[10px] font-black text-white"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Rejouer
          </button>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-center gap-1.5">
        {[1, 2, 3].map((step) => (
          <span key={step} className={`h-2 w-2 rounded-full ${step <= round ? "bg-[#15803D]" : "bg-[#15803D]/20"}`} aria-hidden="true" />
        ))}
        <span className="ml-1 text-[10px] font-bold text-[#1F4D3A]/55">{round} / 3</span>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-2">
        {data.items.map((emoji, index) => {
          const correct = feedback === "good" && index === data.answerIndex;
          return (
            <button
              key={`${emoji}-${index}`}
              type="button"
              onClick={() => choose(index)}
              disabled={feedback === "good"}
              aria-label={`Image ${index + 1}`}
              className={`flex min-h-[104px] items-center justify-center rounded-2xl border text-5xl transition hover:-translate-y-0.5 ${
                correct ? "border-[#15803D] bg-[#DCFCE7] ring-4 ring-[#86EFAC]" : "border-[#15803D]/15 bg-white/65"
              }`}
            >
              <span aria-hidden="true">{emoji}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex min-h-[2.5rem] items-center justify-center">
        {feedback === "good" && <ChildFeedback>Bravo ! C'est bien l'intrus.</ChildFeedback>}
        {feedback === "soft" && <ChildFeedback tone="soft">Regarde bien, l'un est différent.</ChildFeedback>}
      </div>

      {finished && (
        <div className="mx-auto mt-2 max-w-md">
          <ChildReward message="Tu as trouvé les trois intrus !" onReplay={start} />
        </div>
      )}
    </div>
  );
}