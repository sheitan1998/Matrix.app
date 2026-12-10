import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Moon, RotateCcw, Sparkles } from "lucide-react";

export default function ChildVideoEndScreen({ title, onReplay, onBack }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#C4B5FD]/30 bg-[linear-gradient(135deg,#2B1B4D_0%,#3B2A6B_55%,#1C1430_100%)] p-6 text-center text-[#F8F1E5] shadow-[0_18px_45px_rgba(8,4,20,0.35)] sm:p-10">
      <span className="pointer-events-none absolute left-6 top-6 text-[#F2B880]/70" aria-hidden="true">
        <Sparkles className="h-5 w-5" />
      </span>
      <span className="pointer-events-none absolute right-8 top-10 text-[#C4B5FD]/60" aria-hidden="true">
        <Sparkles className="h-4 w-4" />
      </span>
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#FFF6E6]/10" aria-hidden="true">
        <Moon className="h-8 w-8 text-[#F2B880]" />
      </span>
      <p className="mt-4 text-[10px] font-black uppercase tracking-[0.24em] text-[#F2B880]/80">C'est la fin</p>
      <h2 className="mt-1 text-2xl font-black text-[#FFF6E6]">Bravo, petite étoile !</h2>
      <p className="mt-1 text-sm text-[#F8F1E5]/60">{title}</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={onReplay}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F2B880] px-4 py-3 text-sm font-black text-[#2A1A4D] transition hover:-translate-y-0.5 hover:bg-[#FFD9A0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF6E6]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Rejouer
        </button>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#FFF6E6]/25 bg-[#FFF6E6]/10 px-4 py-3 text-sm font-black text-[#FFF6E6] transition hover:-translate-y-0.5 hover:bg-[#FFF6E6]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B880]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Retour
        </button>
      </div>
      <Link to="/enfant/0-3" className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#F8F1E5]/60 underline-offset-4 hover:text-[#FFF6E6] hover:underline">
        Accueil 0-3 ans
      </Link>
    </div>
  );
}