import React from "react";
import { RotateCcw, Sparkles, Star } from "lucide-react";

export default function ChildReward({ message = "Tu as tout réussi !", onReplay }) {
  return (
    <div className="child-pop flex flex-col items-center rounded-3xl border border-[#F2B880]/50 bg-[#FFF6E6] px-5 py-6 text-center text-[#3B2A4A] shadow-[0_20px_50px_rgba(8,4,20,0.4)]">
      <span className="relative grid h-20 w-20 place-items-center rounded-full bg-[#FFF1C2]">
        <Star className="h-10 w-10 fill-[#F2C94C] text-[#B45309]" aria-hidden="true" />
        <Sparkles className="absolute -right-1 -top-1 h-5 w-5 text-[#C2410C]" aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-xl font-black">Bravo !</h3>
      <p className="mt-1 max-w-xs text-xs font-semibold leading-relaxed text-[#5B3A2E]/80">{message}</p>
      <button
        type="button"
        onClick={onReplay}
        className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-[#3B2A4A] px-4 py-2.5 text-xs font-black text-[#FFF6E6] transition hover:bg-[#4A3560]"
      >
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
        Rejouer
      </button>
    </div>
  );
}