import React from "react";
import { Lock, ShieldCheck, Sun } from "lucide-react";
import ChildScreenTimeBadge from "@/components/parental/child/ChildScreenTimeBadge";

export default function ChildHeader({ profile, onQuit }) {
  return (
    <header className="flex flex-wrap items-center gap-3 pt-5 sm:pt-6">
      <div className="flex items-center gap-2.5">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#FFD9A0] text-[#5B3A2E] shadow-[0_0_30px_rgba(255,196,120,0.35)]">
          <Sun className="h-6 w-6" aria-hidden="true" />
        </span>
        <div>
          <p className="text-[10px] font-black tracking-[0.32em] text-[#F2B880]">MATRIX</p>
          <p className="text-lg font-black leading-none text-[#FFF6E6]">ENFANT</p>
        </div>
      </div>

      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7DD3A8]/40 bg-[#7DD3A8]/10 px-3 py-1 text-[9px] font-black uppercase tracking-[0.16em] text-[#A7F3C9]">
        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
        Espace enfant actif
      </span>

      <div className="ml-auto flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-2 rounded-2xl border border-[#F2B880]/30 bg-[#FFF6E6] px-3 py-2 text-[11px] font-black text-[#3B2A4A] shadow-sm">
          <span className="text-lg leading-none" aria-hidden="true">{profile?.avatar || "🧒"}</span>
          Profil Enfant
        </span>

        <button
          type="button"
          onClick={onQuit}
          className="inline-flex items-center gap-2 rounded-2xl border border-[#F2B880]/35 bg-[#2A1A4D]/80 px-3 py-2 text-left text-[11px] font-black text-[#FFF6E6] transition hover:border-[#F2B880]/70 hover:bg-[#34205E]"
        >
          <Lock className="h-4 w-4 text-[#F2B880]" aria-hidden="true" />
          <span>
            Quitter l'espace enfant
            <span className="block text-[8px] font-bold uppercase tracking-[0.14em] text-[#F2B880]/80">(Code PIN)</span>
          </span>
        </button>

        <ChildScreenTimeBadge />
      </div>
    </header>
  );
}