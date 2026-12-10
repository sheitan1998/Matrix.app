import React, { useState } from "react";
import { Moon, Pause, Play, Sparkles, Square, Timer, Volume2 } from "lucide-react";
import useCalmSound from "@/hooks/useCalmSound";
import { CHILD_CALM_SOUNDS } from "@/lib/childSpaceData";
import ChildPanel from "@/components/parental/child/ChildPanel";

const TIMERS = [
  { value: 3, label: "3 min" },
  { value: 5, label: "5 min" },
  { value: 10, label: "10 min" },
  { value: "infini", label: "∞" },
];

function formatRemaining(value) {
  if (value == null) return "∞";
  const minutes = Math.floor(value / 60);
  const seconds = value % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export default function DouceurDodo() {
  const { playing, volume, remaining, setVolume, start, stop } = useCalmSound();
  const [selectedId, setSelectedId] = useState("berceuse");
  const [timer, setTimer] = useState(5);

  const selected = CHILD_CALM_SOUNDS.find((sound) => sound.id === selectedId) || CHILD_CALM_SOUNDS[0];

  const toggle = (id) => {
    if (playing === id) {
      stop();
      return;
    }
    setSelectedId(id);
    start(id, timer === "infini" ? null : timer);
  };

  const changeTimer = (value) => {
    setTimer(value);
    if (playing) start(playing, value === "infini" ? null : value);
  };

  return (
    <div className="space-y-4">
      <ChildPanel tone="night">
        <div className="flex flex-col items-center text-center">
          <span className="child-float relative grid h-24 w-24 place-items-center rounded-full bg-[#2A2048]">
            <Moon className="h-12 w-12 fill-[#F3E2B8] text-[#F3E2B8]" aria-hidden="true" />
            <Sparkles className="absolute -right-1 -top-1 h-5 w-5 text-[#C4B5FD]" aria-hidden="true" />
          </span>
          <p className="mt-3 text-[9px] font-black uppercase tracking-[0.24em] text-[#C4B5FD]">Douceur & dodo</p>
          <h2 className="mt-1 text-xl font-black text-[#F8F1E5]">Un coin calme pour la sieste et le coucher</h2>
          <p className="mt-1 max-w-md text-[11px] font-semibold leading-relaxed text-[#F8F1E5]/55">
            Baisse la lumière, installe-toi confortablement et choisis un son tout doux.
          </p>

          <div className="mt-5 flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={() => toggle(selected.id)}
              className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#C4B5FD] text-[#241A3D] shadow-[0_0_35px_rgba(196,181,253,0.35)] transition hover:brightness-105"
              aria-label={playing === selected.id ? "Mettre en pause" : "Écouter le son doux"}
            >
              {playing === selected.id ? <Pause className="h-7 w-7" aria-hidden="true" /> : <Play className="h-7 w-7 translate-x-0.5" aria-hidden="true" />}
            </button>
            <p className="text-sm font-black text-[#F8F1E5]">{selected.label}</p>
            <p className="text-[10px] font-semibold text-[#F8F1E5]/45">
              {playing === selected.id ? `Temps restant : ${formatRemaining(remaining)}` : selected.description}
            </p>
          </div>
        </div>

        <div className="mx-auto mt-5 max-w-xl">
          <div className="flex items-center gap-2">
            <Volume2 className="h-4 w-4 shrink-0 text-[#C4B5FD]" aria-hidden="true" />
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(event) => setVolume(Number(event.target.value))}
              aria-label="Volume des sons doux"
              className="h-2 w-full cursor-pointer rounded-full bg-[#3A2D5C] accent-[#C4B5FD]"
            />
            <span className="w-8 text-right text-[10px] font-black text-[#F8F1E5]/60">{volume}</span>
          </div>

          <div className="mt-4">
            <p className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.18em] text-[#F8F1E5]/45">
              <Timer className="h-3.5 w-3.5" aria-hidden="true" />
              Minuterie
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {TIMERS.map((value) => (
                <button
                  key={value.label}
                  type="button"
                  onClick={() => changeTimer(value.value)}
                  aria-pressed={timer === value.value}
                  className={`rounded-full border px-3 py-1.5 text-[10px] font-black transition ${
                    timer === value.value
                      ? "border-[#C4B5FD] bg-[#C4B5FD] text-[#241A3D]"
                      : "border-[#C4B5FD]/25 bg-[#241A3D]/60 text-[#F8F1E5]/65 hover:border-[#C4B5FD]/50"
                  }`}
                >
                  {value.label}
                </button>
              ))}
            </div>
          </div>

          {playing && (
            <button
              type="button"
              onClick={stop}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[#C4B5FD]/25 bg-[#241A3D]/70 px-4 py-2.5 text-xs font-black text-[#F8F1E5]/75 transition hover:border-[#C4B5FD]/50"
            >
              <Square className="h-3.5 w-3.5" aria-hidden="true" />
              Arrêter le son
            </button>
          )}
        </div>
      </ChildPanel>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {CHILD_CALM_SOUNDS.map((sound) => {
          const active = sound.id === selectedId;
          const isPlaying = playing === sound.id;
          return (
            <button
              key={sound.id}
              type="button"
              onClick={() => toggle(sound.id)}
              aria-pressed={active}
              className={`flex min-h-[150px] flex-col items-start rounded-3xl border p-4 text-left transition hover:-translate-y-0.5 ${
                active
                  ? "border-[#C4B5FD]/60 bg-[#2A2048]/90 ring-1 ring-[#C4B5FD]/30"
                  : "border-[#C4B5FD]/15 bg-[#1C1430]/85 hover:border-[#C4B5FD]/35"
              }`}
            >
              <span className="text-3xl" aria-hidden="true">{sound.emoji}</span>
              <span className="mt-2 text-sm font-black text-[#F8F1E5]">{sound.label}</span>
              <span className="mt-1 text-[10px] font-semibold leading-relaxed text-[#F8F1E5]/50">{sound.description}</span>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[10px] font-black uppercase tracking-wider" style={{ color: sound.accent }}>
                {isPlaying ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
                {isPlaying ? "En écoute" : "Écouter"}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}