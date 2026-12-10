import React from "react";
import { ArrowLeft, Pause, Play, Square } from "lucide-react";

export default function ChildPlayerControls({ playing, ready = true, onToggle, onEnd, onBack }) {
  return (
    <div className="mt-3 grid gap-2 sm:grid-cols-[1.4fr_1fr]">
      <button
        type="button"
        onClick={onToggle}
        disabled={!ready}
        className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-[#3B2A4A] px-4 py-3 text-sm font-black text-[#FFF6E6] transition hover:bg-[#4A3560] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B880]"
      >
        {playing ? <Pause className="h-5 w-5" fill="currentColor" aria-hidden="true" /> : <Play className="h-5 w-5" fill="currentColor" aria-hidden="true" />}
        {playing ? "Pause" : "Lecture"}
      </button>
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={onEnd} className="inline-flex min-h-[52px] items-center justify-center gap-1.5 rounded-2xl border border-[#F2B880]/40 bg-[#FFF6E6] px-3 py-3 text-xs font-black text-[#3B2A4A] transition hover:-translate-y-0.5 hover:border-[#F2B880] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B880]">
          <Square className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true" />
          Terminer
        </button>
        <button type="button" onClick={onBack} className="inline-flex min-h-[52px] items-center justify-center gap-1.5 rounded-2xl border border-[#F2B880]/40 bg-[#FFF6E6] px-3 py-3 text-xs font-black text-[#3B2A4A] transition hover:-translate-y-0.5 hover:border-[#F2B880] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B880]">
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Retour
        </button>
      </div>
    </div>
  );
}