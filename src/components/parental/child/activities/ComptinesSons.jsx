import React, { useEffect, useRef, useState } from "react";
import { Eye, EyeOff, Headphones, Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import useChildAudio from "@/hooks/useChildAudio";
import { CHILD_COMPTINES, CHILD_SOUND_GROUPS } from "@/lib/childSpaceData";
import ChildPanel from "@/components/parental/child/ChildPanel";

function formatTime(value) {
  const minutes = Math.floor(value / 60);
  const seconds = value % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export default function ComptinesSons() {
  const { speak, stopSpeech, pauseSpeech, resumeSpeech, playInstrument } = useChildAudio();
  const [currentId, setCurrentId] = useState(CHILD_COMPTINES[0].id);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [visual, setVisual] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [group, setGroup] = useState("animaux");
  const playToken = useRef(0);

  const current = CHILD_COMPTINES.find((item) => item.id === currentId) || CHILD_COMPTINES[0];
  const activeGroup = CHILD_SOUND_GROUPS.find((value) => value.id === group) || CHILD_SOUND_GROUPS[0];

  useEffect(() => {
    playToken.current += 1;
    stopSpeech();
    setPlaying(false);
    setPaused(false);
    setElapsed(0);
  }, [currentId, stopSpeech]);

  useEffect(() => {
    if (!playing) return undefined;
    const id = setInterval(() => setElapsed((value) => Math.min(current.duration, value + 1)), 1000);
    return () => clearInterval(id);
  }, [playing, current.duration]);

  useEffect(() => () => stopSpeech(), [stopSpeech]);

  const playComptine = () => {
    playToken.current += 1;
    const token = playToken.current;
    stopSpeech();
    setElapsed(0);
    setPaused(false);
    setPlaying(true);
    const started = speak(current.text, {
      rate: 0.82,
      pitch: 1.05,
      onEnd: () => {
        if (playToken.current !== token) return;
        setPlaying(false);
        setPaused(false);
      },
    });
    if (!started) setPlaying(false);
  };

  const togglePlay = () => {
    if (playing) {
      pauseSpeech();
      setPlaying(false);
      setPaused(true);
    } else if (paused) {
      resumeSpeech();
      setPlaying(true);
      setPaused(false);
    } else {
      playComptine();
    }
  };

  const replay = () => {
    playToken.current += 1;
    stopSpeech();
    setPlaying(false);
    setPaused(false);
    setElapsed(0);
    setTimeout(playComptine, 80);
  };

  const playSound = (item) => {
    if (item.kind === "instrument") playInstrument(item.instrument);
    else speak(item.text);
  };

  const progress = Math.min(100, Math.round((elapsed / current.duration) * 100));

  return (
    <div className="space-y-4">
      <ChildPanel>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div
            className="relative flex min-h-[220px] flex-col items-center justify-center overflow-hidden rounded-2xl p-5 text-center"
            style={{
              background: visual
                ? `radial-gradient(circle at 50% 30%, ${current.toneTo} 0%, ${current.toneFrom} 70%)`
                : "linear-gradient(160deg, #241A3D 0%, #140F24 100%)",
            }}
          >
            {visual ? (
              <>
                <span className="child-float text-7xl" aria-hidden="true">{current.emoji}</span>
                <div className="mt-4 flex items-end gap-1.5" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((index) => (
                    <span
                      key={index}
                      className="w-1.5 rounded-full"
                      style={{
                        height: playing ? `${10 + ((index * 7) % 22)}px` : "8px",
                        backgroundColor: "rgba(255,255,255,0.72)",
                        transition: "height 500ms ease-in-out",
                        animation: playing ? `child-twinkle ${1.4 + index * 0.2}s ease-in-out infinite` : "none",
                      }}
                    />
                  ))}
                </div>
                <p className="mt-3 text-xs font-black uppercase tracking-[0.2em] text-white/70">Un visuel tout calme</p>
              </>
            ) : (
              <div className="text-[#F8F1E5]">
                <Headphones className="mx-auto h-10 w-10 text-[#C4B5FD]" aria-hidden="true" />
                <p className="mt-3 text-sm font-black">Mode audio seul</p>
                <p className="mt-1 text-[11px] text-[#F8F1E5]/60">Ferme les yeux et écoute la comptine.</p>
              </div>
            )}
          </div>

          <div className="flex flex-col">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#C2410C]">Comptine du jour</p>
                <h2 className="mt-1 text-xl font-black leading-tight">{current.title}</h2>
                <p className="mt-1 text-[11px] font-semibold text-[#5B3A2E]/65">Voix douce · {formatTime(current.duration)}</p>
              </div>
              <button
                type="button"
                onClick={() => setVisual((value) => !value)}
                className="tap-sm inline-flex items-center gap-1.5 rounded-full border border-[#C2410C]/20 bg-white/60 px-2.5 py-1 text-[10px] font-black text-[#5B3A2E]"
                aria-pressed={visual}
              >
                {visual ? <Eye className="h-3.5 w-3.5" aria-hidden="true" /> : <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />}
                {visual ? "Avec visuel" : "Audio seul"}
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#C2410C] text-white shadow-[0_10px_25px_rgba(194,65,12,0.35)] transition hover:brightness-110"
                aria-label={playing ? "Mettre la comptine en pause" : "Écouter la comptine"}
              >
                {playing ? <Pause className="h-6 w-6" aria-hidden="true" /> : <Play className="h-6 w-6 translate-x-0.5" aria-hidden="true" />}
              </button>
              <button
                type="button"
                onClick={replay}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-[#C2410C]/25 bg-white/70 px-3 py-2.5 text-xs font-black text-[#5B3A2E] transition hover:border-[#C2410C]/50"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Rejouer
              </button>
            </div>

            <div className="mt-4">
              <div className="h-2 overflow-hidden rounded-full bg-[#C2410C]/15">
                <div className="h-full rounded-full bg-[#C2410C] transition-[width] duration-500" style={{ width: `${progress}%` }} />
              </div>
              <div className="mt-1 flex justify-between text-[10px] font-bold text-[#5B3A2E]/60">
                <span>{formatTime(elapsed)}</span>
                <span>{formatTime(current.duration)}</span>
              </div>
            </div>

            <div className="mt-4 grid gap-1.5">
              {CHILD_COMPTINES.map((item) => {
                const active = item.id === current.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentId(item.id)}
                    aria-pressed={active}
                    className={`flex items-center gap-2.5 rounded-2xl border px-3 py-2 text-left transition ${
                      active ? "border-[#C2410C]/40 bg-[#FFE3D3]" : "border-[#C2410C]/10 bg-white/50 hover:border-[#C2410C]/30"
                    }`}
                  >
                    <span className="text-xl" aria-hidden="true">{item.emoji}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-black">{item.title}</span>
                      <span className="block text-[10px] font-semibold text-[#5B3A2E]/55">{formatTime(item.duration)}</span>
                    </span>
                    {active && <Sparkles className="h-4 w-4 text-[#C2410C]" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </ChildPanel>

      <ChildPanel>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#C2410C]">Les petits sons</p>
            <h2 className="mt-1 text-lg font-black">Touche un son pour l'écouter</h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CHILD_SOUND_GROUPS.map((value) => (
              <button
                key={value.id}
                type="button"
                onClick={() => setGroup(value.id)}
                aria-pressed={group === value.id}
                className={`rounded-full border px-3 py-1.5 text-[10px] font-black transition ${
                  group === value.id ? "border-[#C2410C] bg-[#C2410C] text-white" : "border-[#C2410C]/20 bg-white/60 text-[#5B3A2E]"
                }`}
              >
                <span className="mr-1" aria-hidden="true">{value.emoji}</span>
                {value.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {activeGroup.items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => playSound(item)}
              className="flex min-h-[92px] flex-col items-center justify-center gap-1.5 rounded-2xl border border-[#C2410C]/15 bg-white/65 px-2 py-3 text-center transition hover:-translate-y-0.5 hover:border-[#C2410C]/40 hover:bg-white"
            >
              <span className="text-3xl" aria-hidden="true">{item.emoji}</span>
              <span className="text-[11px] font-black text-[#5B3A2E]">{item.label}</span>
              <span className="text-[9px] font-bold uppercase tracking-wider text-[#C2410C]/70">Écouter</span>
            </button>
          ))}
        </div>
      </ChildPanel>
    </div>
  );
}