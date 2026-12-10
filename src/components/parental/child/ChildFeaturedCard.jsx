import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function ChildFeaturedCard({ item }) {
  return (
    <Link
      to={item.path}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#F2B880]/25 bg-[#FFF6E6] text-[#3B2A4A] shadow-[0_14px_35px_rgba(8,4,20,0.35)] transition duration-200 hover:-translate-y-1 hover:border-[#F2B880]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B880]"
    >
      <div
        className="relative flex h-24 items-center justify-center overflow-hidden"
        style={{ background: `linear-gradient(145deg, ${item.toneFrom} 0%, ${item.toneTo} 100%)` }}
      >
        <span className="pointer-events-none absolute -left-2 -top-2 text-3xl opacity-30" aria-hidden="true">{item.decor?.[0]}</span>
        <span className="pointer-events-none absolute -bottom-3 right-2 text-4xl opacity-25" aria-hidden="true">{item.decor?.[1]}</span>
        <span className="text-5xl drop-shadow-sm" aria-hidden="true">{item.emoji}</span>
      </div>
      <div className="flex flex-1 flex-col p-3">
        <h3 className="text-sm font-black leading-tight">{item.title}</h3>
        <p className="mt-1 text-[10px] font-semibold opacity-65">{item.subtitle}</p>
        <span className="mt-auto inline-flex items-center gap-1 pt-3 text-[10px] font-black uppercase tracking-wider" style={{ color: item.ink }}>
          Découvrir
          <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}