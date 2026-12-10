import React, { useCallback, useEffect, useState } from "react";
import { BookOpen, Gamepad2, Repeat, Volume2 } from "lucide-react";
import useChildAudio from "@/hooks/useChildAudio";
import { CHILD_WORD_THEMES } from "@/lib/childSpaceData";
import ChildPanel from "@/components/parental/child/ChildPanel";
import ChildFeedback from "@/components/parental/child/ChildFeedback";

export default function ImagierMots() {
  const { speak, stopSpeech, chime, softTone } = useChildAudio();
  const [themeId, setThemeId] = useState(CHILD_WORD_THEMES[0].id);
  const [selectedId, setSelectedId] = useState(null);
  const [mode, setMode] = useState("explore");
  const [quiz, setQuiz] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const theme = CHILD_WORD_THEMES.find((value) => value.id === themeId) || CHILD_WORD_THEMES[0];
  const selected = theme.words.find((word) => word.id === selectedId) || null;

  useEffect(() => {
    stopSpeech();
    setSelectedId(null);
    setQuiz(null);
    setFeedback(null);
    setMode("explore");
  }, [themeId, stopSpeech]);

  const startQuiz = useCallback(() => {
    const pool = theme.words;
    const target = pool[Math.floor(Math.random() * pool.length)];
    const others = pool
      .filter((word) => word.id !== target.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
    const choices = [target, ...others].sort(() => Math.random() - 0.5);
    setQuiz({ target, choices });
    setFeedback(null);
    setTimeout(() => speak(target.word, { rate: 0.76, pitch: 1.05 }), 140);
  }, [theme, speak]);

  useEffect(() => {
    if (mode === "game") startQuiz();
  }, [mode, startQuiz]);

  const selectWord = (word) => {
    setSelectedId(word.id);
    speak(word.word, { rate: 0.8, pitch: 1.05 });
  };

  const repeatWord = (slow) => {
    if (!selected) return;
    speak(selected.word, { rate: slow ? 0.6 : 0.8, pitch: 1.05 });
  };

  const choose = (choice) => {
    if (!quiz || feedback === "good") return;
    if (choice.id === quiz.target.id) {
      setFeedback("good");
      speak(`Bravo ! C'est ${quiz.target.word}.`, { rate: 0.82 });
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
            {CHILD_WORD_THEMES.map((value) => (
              <button
                key={value.id}
                type="button"
                onClick={() => changeTheme(value.id)}
                aria-pressed={themeId === value.id}
                className={`rounded-full border px-3 py-1.5 text-[10px] font-black transition ${
                  themeId === value.id ? "border-[#15803D] bg-[#15803D] text-white" : "border-[#15803D]/20 bg-white/60 text-[#1F4D3A]"
                }`}
              >
                <span className="mr-1" aria-hidden="true">{value.emoji}</span>
                {value.label}
              </button>
            ))}
          </div>
          <div className="flex rounded-full border border-[#15803D]/20 bg-white/60 p-1">
            <button
              type="button"
              onClick={() => changeMode("explore")}
              aria-pressed={mode === "explore"}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-black transition ${
                mode === "explore" ? "bg-[#15803D] text-white" : "text-[#1F4D3A]"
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
                mode === "game" ? "bg-[#15803D] text-white" : "text-[#1F4D3A]"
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
            <h2 className="text-lg font-black">Touche une image pour écouter le mot</h2>
            <p className="mt-1 text-[11px] font-semibold text-[#1F4D3A]/60">{theme.label} · {theme.words.length} mots à découvrir</p>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {theme.words.map((word) => {
                const active = word.id === selectedId;
                return (
                  <button
                    key={word.id}
                    type="button"
                    onClick={() => selectWord(word)}
                    aria-pressed={active}
                    className={`flex min-h-[128px] flex-col items-center justify-center gap-1 rounded-2xl border p-2 transition hover:-translate-y-0.5 ${
                      active ? "border-[#15803D] ring-2 ring-[#15803D]/30" : "border-[#15803D]/15 hover:border-[#15803D]/40"
                    }`}
                    style={{ backgroundColor: word.color }}
                  >
                    <span className="text-4xl" aria-hidden="true">{word.emoji}</span>
                    <span className="text-sm font-black text-[#1F4D3A]">{word.word}</span>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-[#1F4D3A]/60">Écouter</span>
                  </button>
                );
              })}
            </div>
          </ChildPanel>

          <ChildPanel className="lg:sticky lg:top-4 lg:self-start">
            {selected ? (
              <div className="text-center">
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#15803D]">Le mot choisi</p>
                <span className="mt-3 block text-6xl" aria-hidden="true">{selected.emoji}</span>
                <h2 className="mt-2 text-3xl font-black leading-tight text-[#1F4D3A]">{selected.word}</h2>
                <div className="mt-4 grid gap-2">
                  <button
                    type="button"
                    onClick={() => repeatWord(false)}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#15803D] px-4 py-3 text-xs font-black text-white transition hover:brightness-110"
                  >
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                    Écouter
                  </button>
                  <button
                    type="button"
                    onClick={() => repeatWord(true)}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#15803D]/25 bg-white/70 px-4 py-3 text-xs font-black text-[#1F4D3A] transition hover:border-[#15803D]/50"
                  >
                    <Repeat className="h-4 w-4" aria-hidden="true" />
                    Répéter doucement
                  </button>
                </div>
                <p className="mt-3 text-[10px] font-semibold leading-relaxed text-[#1F4D3A]/55">
                  Le mot est prononcé à voix haute. Tu peux le réécouter autant de fois que tu veux.
                </p>
              </div>
            ) : (
              <div className="py-6 text-center">
                <span className="text-5xl" aria-hidden="true">📖</span>
                <p className="mt-3 text-sm font-black">Choisis une image</p>
                <p className="mt-1 text-[11px] font-semibold text-[#1F4D3A]/60">Le mot s'affichera en grand et sera prononcé.</p>
              </div>
            )}
          </ChildPanel>
        </div>
      ) : (
        <ChildPanel>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#15803D]">Le jeu des mots</p>
            <h2 className="mt-1 text-xl font-black">Écoute le mot et trouve l'image</h2>
            <p className="mt-1 text-[11px] font-semibold text-[#1F4D3A]/60">Prends ton temps. Il n'y a pas de chronomètre.</p>

            <button
              type="button"
              onClick={() => quiz && speak(quiz.target.word, { rate: 0.72 })}
              className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-[#15803D]/25 bg-white/70 px-4 py-2.5 text-xs font-black text-[#1F4D3A] transition hover:border-[#15803D]/50"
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
                      aria-label={choice.word}
                      className={`flex min-h-[110px] items-center justify-center rounded-2xl border p-2 text-5xl transition hover:-translate-y-0.5 ${
                        correct ? "border-[#15803D] ring-4 ring-[#86EFAC]" : "border-[#15803D]/15 bg-white/70"
                      }`}
                    >
                      <span aria-hidden="true">{choice.emoji}</span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="mt-3 flex min-h-[2.5rem] items-center justify-center">
              {feedback === "good" && <ChildFeedback>Bravo ! C'est bien {quiz?.target.word}.</ChildFeedback>}
              {feedback === "soft" && <ChildFeedback tone="soft">Essaie encore, tu vas y arriver.</ChildFeedback>}
            </div>

            <button
              type="button"
              onClick={startQuiz}
              className="mt-1 text-[11px] font-black text-[#15803D] underline underline-offset-4"
            >
              Nouveau mot
            </button>
          </div>
        </ChildPanel>
      )}
    </div>
  );
}