import React, { useCallback, useEffect, useState } from "react";
import { BookOpen, Gamepad2, Repeat, Volume2 } from "lucide-react";
import useChildAudio from "@/hooks/useChildAudio";
import { CHILD_ANIMAL_THEMES } from "@/lib/childSpaceData";
import ChildPanel from "@/components/parental/child/ChildPanel";
import ChildFeedback from "@/components/parental/child/ChildFeedback";

const ANIMAL_ITEMS = CHILD_ANIMAL_THEMES.flatMap((theme) => theme.items).filter((item) => item.sound);

export default function AnimauxNature() {
  const { speak, stopSpeech, playNature, chime, softTone } = useChildAudio();
  const [themeId, setThemeId] = useState(CHILD_ANIMAL_THEMES[0].id);
  const [selectedId, setSelectedId] = useState(null);
  const [mode, setMode] = useState("explore");
  const [quiz, setQuiz] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const theme = CHILD_ANIMAL_THEMES.find((value) => value.id === themeId) || CHILD_ANIMAL_THEMES[0];
  const selected = theme.items.find((item) => item.id === selectedId) || null;

  useEffect(() => {
    stopSpeech();
    setSelectedId(null);
    setQuiz(null);
    setFeedback(null);
    setMode("explore");
  }, [themeId, stopSpeech]);

  const startQuiz = useCallback(() => {
    const target = ANIMAL_ITEMS[Math.floor(Math.random() * ANIMAL_ITEMS.length)];
    const others = ANIMAL_ITEMS.filter((item) => item.id !== target.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
    const choices = [target, ...others].sort(() => Math.random() - 0.5);
    setQuiz({ target, choices });
    setFeedback(null);
    setTimeout(() => speak(`${target.sound} ! Quel animal fait ce bruit ?`, { rate: 0.8 }), 140);
  }, [speak]);

  useEffect(() => {
    if (mode === "game") startQuiz();
  }, [mode, startQuiz]);

  const selectItem = (item) => {
    setSelectedId(item.id);
    if (item.sound) speak(`${item.name}. ${item.sound}.`, { rate: 0.8 });
    else playNature(item.nature);
  };

  const choose = (choice) => {
    if (!quiz || feedback === "good") return;
    if (choice.id === quiz.target.id) {
      setFeedback("good");
      speak(`Bravo ! C'est ${quiz.target.name}.`, { rate: 0.82 });
      chime();
      setTimeout(() => startQuiz(), 1900);
    } else {
      setFeedback("soft");
      speak("Essaie encore.", { rate: 0.82 });
      softTone();
    }
  };

  const changeMode = (next) => {
    setMode(next);
    setFeedback(null);
    if (next === "explore") stopSpeech();
  };

  const changeTheme = (id) => {
    setThemeId(id);
    setMode("explore");
    setSelectedId(null);
    setQuiz(null);
    setFeedback(null);
    stopSpeech();
  };

  return (
    <div className="space-y-4">
      <ChildPanel>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {CHILD_ANIMAL_THEMES.map((value) => (
              <button
                key={value.id}
                type="button"
                onClick={() => changeTheme(value.id)}
                aria-pressed={themeId === value.id}
                className={`rounded-full border px-3 py-1.5 text-[10px] font-black transition ${
                  themeId === value.id ? "border-[#0369A1] bg-[#0369A1] text-white" : "border-[#0369A1]/20 bg-white/60 text-[#1E3A5F]"
                }`}
              >
                <span className="mr-1" aria-hidden="true">{value.emoji}</span>
                {value.label}
              </button>
            ))}
          </div>
          <div className="flex rounded-full border border-[#0369A1]/20 bg-white/60 p-1">
            <button
              type="button"
              onClick={() => changeMode("explore")}
              aria-pressed={mode === "explore"}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-black transition ${
                mode === "explore" ? "bg-[#0369A1] text-white" : "text-[#1E3A5F]"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Découvrir
            </button>
            <button
              type="button"
              onClick={() => changeMode("game")}
              aria-pressed={mode === "game"}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-black transition ${
                mode === "game" ? "bg-[#0369A1] text-white" : "text-[#1E3A5F]"
              }`}
            >
              <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
              Jouer
            </button>
          </div>
        </div>
      </ChildPanel>

      {mode === "explore" ? (
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_19rem]">
          <ChildPanel>
            <h2 className="text-lg font-black">Touche une image pour écouter</h2>
            <p className="mt-1 text-[11px] font-semibold text-[#1E3A5F]/60">{theme.label} · {theme.items.length} découvertes</p>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {theme.items.map((item) => {
                const active = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectItem(item)}
                    aria-pressed={active}
                    className={`flex min-h-[128px] flex-col items-center justify-center gap-1 rounded-2xl border bg-white/70 p-2 transition hover:-translate-y-0.5 ${
                      active ? "border-[#0369A1] ring-2 ring-[#0369A1]/30" : "border-[#0369A1]/15 hover:border-[#0369A1]/40"
                    }`}
                  >
                    <span className="text-4xl" aria-hidden="true">{item.emoji}</span>
                    <span className="text-sm font-black text-[#1E3A5F]">{item.name}</span>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-[#0369A1]/70">{item.sound ? "Le cri" : "Le son"}</span>
                  </button>
                );
              })}
            </div>
          </ChildPanel>

          <ChildPanel className="lg:sticky lg:top-4 lg:self-start">
            {selected ? (
              <div className="text-center">
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#0369A1]">La découverte</p>
                <span className="mt-3 block text-6xl" aria-hidden="true">{selected.emoji}</span>
                <h2 className="mt-2 text-2xl font-black leading-tight text-[#1E3A5F]">{selected.name}</h2>
                <p className="mt-2 text-[11px] font-semibold leading-relaxed text-[#1E3A5F]/70">{selected.fact}</p>
                <div className="mt-4 grid gap-2">
                  <button
                    type="button"
                    onClick={() => (selected.sound ? speak(`${selected.sound} !`, { rate: 0.78 }) : playNature(selected.nature))}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0369A1] px-4 py-3 text-xs font-black text-white transition hover:brightness-110"
                  >
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                    {selected.sound ? "Écouter le cri" : "Écouter le son"}
                  </button>
                  <button
                    type="button"
                    onClick={() => speak(selected.name, { rate: 0.7 })}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#0369A1]/25 bg-white/70 px-4 py-3 text-xs font-black text-[#1E3A5F] transition hover:border-[#0369A1]/50"
                  >
                    <Repeat className="h-4 w-4" aria-hidden="true" />
                    Écouter le nom
                  </button>
                </div>
              </div>
            ) : (
              <div className="py-6 text-center">
                <span className="text-5xl" aria-hidden="true">🐾</span>
                <p className="mt-3 text-sm font-black">Choisis une image</p>
                <p className="mt-1 text-[11px] font-semibold text-[#1E3A5F]/60">Le cri ou le son sera joué tout doucement.</p>
              </div>
            )}
          </ChildPanel>
        </div>
      ) : (
        <ChildPanel>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#0369A1]">Le jeu des animaux</p>
            <h2 className="mt-1 text-xl font-black">Quel animal fait ce bruit ?</h2>
            <p className="mt-1 text-[11px] font-semibold text-[#1E3A5F]/60">Écoute bien, puis touche le bon animal.</p>

            <button
              type="button"
              onClick={() => quiz && speak(`${quiz.target.sound} !`, { rate: 0.74 })}
              className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-[#0369A1]/25 bg-white/70 px-4 py-2.5 text-xs font-black text-[#1E3A5F] transition hover:border-[#0369A1]/50"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              Écouter encore
            </button>

            {quiz && (
              <div className="mt-4 grid grid-cols-3 gap-2">
                {quiz.choices.map((choice) => {
                  const correct = feedback === "good" && choice.id === quiz.target.id;
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => choose(choice)}
                      disabled={feedback === "good"}
                      aria-label={choice.name}
                      className={`flex min-h-[118px] flex-col items-center justify-center gap-1 rounded-2xl border p-2 transition hover:-translate-y-0.5 ${
                        correct ? "border-[#0369A1] bg-[#E0F2FE] ring-4 ring-[#7DD3FC]" : "border-[#0369A1]/15 bg-white/70"
                      }`}
                    >
                      <span className="text-4xl" aria-hidden="true">{choice.emoji}</span>
                      <span className="text-[11px] font-black text-[#1E3A5F]">{choice.name}</span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="mt-3 flex min-h-[2.5rem] items-center justify-center">
              {feedback === "good" && <ChildFeedback>Bravo ! C'est bien {quiz?.target.name}.</ChildFeedback>}
              {feedback === "soft" && <ChildFeedback tone="soft">Essaie encore, écoute bien le bruit.</ChildFeedback>}
            </div>

            <button type="button" onClick={startQuiz} className="mt-1 text-[11px] font-black text-[#0369A1] underline underline-offset-4">
              Nouveau bruit
            </button>
          </div>
        </ChildPanel>
      )}
    </div>
  );
}