import React, { useState } from "react";
import { Gamepad2, Sparkles, Volume2 } from "lucide-react";
import useChildAudio from "@/hooks/useChildAudio";
import { CHILD_COLORS, CHILD_SHAPES } from "@/lib/childSpaceData";
import ChildPanel from "@/components/parental/child/ChildPanel";
import ChildFeedback from "@/components/parental/child/ChildFeedback";
import ChildReward from "@/components/parental/child/ChildReward";
import ChildShape from "@/components/parental/child/ChildShape";

export default function FormesCouleurs() {
  const { speak, chime, softTone } = useChildAudio();
  const [tab, setTab] = useState("couleurs");
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedShape, setSelectedShape] = useState(null);
  const [game, setGame] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [round, setRound] = useState(1);

  const pool = tab === "couleurs" ? CHILD_COLORS : CHILD_SHAPES;

  const announce = (kind, target) => {
    speak(
      kind === "couleurs" ? `Touche la couleur ${target.label.toLowerCase()}.` : `Trouve ${target.article}.`,
      { rate: 0.78, pitch: 1.05 }
    );
  };

  const startGame = (kind) => {
    const nextPool = kind === "couleurs" ? CHILD_COLORS : CHILD_SHAPES;
    const target = nextPool[Math.floor(Math.random() * nextPool.length)];
    setGame({ kind, target, finished: false });
    setFeedback(null);
    setRound(1);
    announce(kind, target);
  };

  const nextRound = (kind) => {
    const nextPool = kind === "couleurs" ? CHILD_COLORS : CHILD_SHAPES;
    const target = nextPool[Math.floor(Math.random() * nextPool.length)];
    setGame({ kind, target, finished: false });
    setFeedback(null);
    setRound((value) => value + 1);
    announce(kind, target);
  };

  const choose = (choice) => {
    if (!game || game.finished || feedback === "good") return;
    if (choice.id === game.target.id) {
      setFeedback("good");
      speak("Bravo !", { rate: 0.82 });
      chime();
      if (round >= 3) {
        setTimeout(() => setGame((value) => (value ? { ...value, finished: true } : value)), 900);
      } else {
        setTimeout(() => nextRound(game.kind), 1500);
      }
    } else {
      setFeedback("soft");
      speak("Essaie encore.", { rate: 0.82 });
      softTone();
    }
  };

  const changeTab = (next) => {
    setTab(next);
    setGame(null);
    setFeedback(null);
  };

  const selected = tab === "couleurs" ? selectedColor : selectedShape;

  return (
    <div className="space-y-4">
      <ChildPanel>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex rounded-full border border-[#6D28D9]/20 bg-white/60 p-1">
            <button
              type="button"
              onClick={() => changeTab("couleurs")}
              aria-pressed={tab === "couleurs"}
              className={`rounded-full px-3 py-1.5 text-[10px] font-black transition ${tab === "couleurs" ? "bg-[#6D28D9] text-white" : "text-[#3B2A6B]"}`}
            >
              Les couleurs
            </button>
            <button
              type="button"
              onClick={() => changeTab("formes")}
              aria-pressed={tab === "formes"}
              className={`rounded-full px-3 py-1.5 text-[10px] font-black transition ${tab === "formes" ? "bg-[#6D28D9] text-white" : "text-[#3B2A6B]"}`}
            >
              Les formes
            </button>
          </div>
          <button
            type="button"
            onClick={() => startGame(tab)}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#6D28D9] px-4 py-2.5 text-xs font-black text-white transition hover:brightness-110"
          >
            <Gamepad2 className="h-4 w-4" aria-hidden="true" />
            Jouer avec les {tab}
          </button>
        </div>

        {tab === "couleurs" ? (
          <>
            <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {CHILD_COLORS.map((color) => {
                const active = selectedColor?.id === color.id;
                return (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => {
                      setSelectedColor(color);
                      speak(color.label, { rate: 0.78 });
                    }}
                    aria-pressed={active}
                    className={`flex flex-col items-center gap-1.5 rounded-2xl border p-2 transition hover:-translate-y-0.5 ${
                      active ? "border-[#6D28D9] ring-2 ring-[#6D28D9]/30" : "border-[#6D28D9]/10"
                    }`}
                    style={{ backgroundColor: color.tint }}
                  >
                    <span className="h-14 w-14 rounded-full border-4 border-white shadow-sm" style={{ backgroundColor: color.hex }} aria-hidden="true" />
                    <span className="text-[11px] font-black" style={{ color: color.ink }}>{color.label}</span>
                  </button>
                );
              })}
            </div>
            {selectedColor && (
              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#6D28D9]/15 bg-white/60 p-3">
                <span className="h-12 w-12 shrink-0 rounded-full border-4 border-white shadow" style={{ backgroundColor: selectedColor.hex }} aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#6D28D9]">La couleur choisie</p>
                  <p className="text-xl font-black" style={{ color: selectedColor.ink }}>{selectedColor.label}</p>
                </div>
                <button
                  type="button"
                  onClick={() => speak(selectedColor.label, { rate: 0.72 })}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#6D28D9]/25 bg-white px-3 py-2 text-[10px] font-black text-[#3B2A6B]"
                >
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                  Écouter
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
              {CHILD_SHAPES.map((shape) => {
                const active = selectedShape?.id === shape.id;
                return (
                  <button
                    key={shape.id}
                    type="button"
                    onClick={() => {
                      setSelectedShape(shape);
                      speak(shape.label, { rate: 0.78 });
                    }}
                    aria-pressed={active}
                    className={`flex flex-col items-center gap-1.5 rounded-2xl border bg-white/65 p-3 transition hover:-translate-y-0.5 ${
                      active ? "border-[#6D28D9] ring-2 ring-[#6D28D9]/30" : "border-[#6D28D9]/10"
                    }`}
                  >
                    <ChildShape id={shape.id} color={shape.color} className="h-14 w-14" />
                    <span className="text-[11px] font-black text-[#3B2A6B]">{shape.label}</span>
                  </button>
                );
              })}
            </div>
            {selectedShape && (
              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#6D28D9]/15 bg-white/60 p-3">
                <ChildShape id={selectedShape.id} color={selectedShape.color} className="h-12 w-12 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#6D28D9]">La forme choisie</p>
                  <p className="text-xl font-black text-[#3B2A6B]">{selectedShape.label}</p>
                </div>
                <button
                  type="button"
                  onClick={() => speak(selectedShape.label, { rate: 0.72 })}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#6D28D9]/25 bg-white px-3 py-2 text-[10px] font-black text-[#3B2A6B]"
                >
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                  Écouter
                </button>
              </div>
            )}
          </>
        )}
      </ChildPanel>

      <ChildPanel>
        {!game ? (
          <div className="flex flex-col items-center py-5 text-center">
            <Sparkles className="h-8 w-8 text-[#6D28D9]" aria-hidden="true" />
            <h2 className="mt-2 text-lg font-black">Un petit jeu, sans se presser</h2>
            <p className="mt-1 max-w-md text-[11px] font-semibold leading-relaxed text-[#3B2A6B]/60">
              Touche la bonne couleur ou la forme demandée. Il n'y a ni chronomètre ni pénalité, et on peut recommencer autant de fois que l'on veut.
            </p>
            <button
              type="button"
              onClick={() => startGame(tab)}
              className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-[#3B2A6B] px-4 py-2.5 text-xs font-black text-white transition hover:bg-[#4A3560]"
            >
              <Gamepad2 className="h-4 w-4" aria-hidden="true" />
              Commencer
            </button>
          </div>
        ) : game.finished ? (
          <div className="mx-auto max-w-md">
            <ChildReward message="Tu as trouvé les trois couleurs et les trois formes !" onReplay={() => startGame(game.kind)} />
          </div>
        ) : (
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#6D28D9]">Trouve et touche</p>
            <h2 className="mt-1 text-xl font-black">
              {game.kind === "couleurs" ? `Touche la couleur ${game.target.label.toLowerCase()}` : `Trouve ${game.target.article}`}
            </h2>
            <div className="mt-2 flex items-center justify-center gap-1.5">
              {[1, 2, 3].map((step) => (
                <span
                  key={step}
                  className={`h-2 w-2 rounded-full ${step <= round ? "bg-[#6D28D9]" : "bg-[#6D28D9]/20"}`}
                  aria-hidden="true"
                />
              ))}
              <span className="ml-1 text-[10px] font-bold text-[#3B2A6B]/55">{round} / 3</span>
            </div>

            <button
              type="button"
              onClick={() => announce(game.kind, game.target)}
              className="mt-3 inline-flex items-center gap-1.5 rounded-2xl border border-[#6D28D9]/25 bg-white/70 px-3 py-2 text-[10px] font-black text-[#3B2A6B]"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              Écouter encore
            </button>

            <div className={`mt-4 grid gap-2 ${game.kind === "couleurs" ? "grid-cols-3 sm:grid-cols-6" : "grid-cols-3 sm:grid-cols-5"}`}>
              {pool.map((choice) => {
                const correct = feedback === "good" && choice.id === game.target.id;
                return (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => choose(choice)}
                    disabled={feedback === "good"}
                    aria-label={choice.label}
                    className={`flex min-h-[92px] flex-col items-center justify-center gap-1 rounded-2xl border p-2 transition hover:-translate-y-0.5 ${
                      correct ? "border-[#6D28D9] ring-4 ring-[#C4B5FD]" : "border-[#6D28D9]/10 bg-white/65"
                    }`}
                  >
                    {game.kind === "couleurs" ? (
                      <span className="h-12 w-12 rounded-full border-4 border-white shadow-sm" style={{ backgroundColor: choice.hex }} aria-hidden="true" />
                    ) : (
                      <ChildShape id={choice.id} color={choice.color} className="h-12 w-12" />
                    )}
                    <span className="text-[10px] font-black text-[#3B2A6B]">{choice.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex min-h-[2.5rem] items-center justify-center">
              {feedback === "good" && <ChildFeedback>Bravo ! C'est bien {game.target.label}.</ChildFeedback>}
              {feedback === "soft" && <ChildFeedback tone="soft">Essaie encore, tu vas y arriver.</ChildFeedback>}
            </div>
          </div>
        )}
      </ChildPanel>
    </div>
  );
}