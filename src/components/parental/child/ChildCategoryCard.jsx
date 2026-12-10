import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function ChildCategoryCard({ category }) {
  return (
    <Link
      to={category.path}
      aria-label={`Ouvrir ${category.title}`}
      className="group relative flex min-h-[190px] flex-col overflow-hidden rounded-3xl border border-white/55 p-5 shadow-[0_18px_45px_rgba(8,4,20,0.35)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(8,4,20,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B880]"
      style={{
        background: `linear-gradient(145deg, ${category.toneFrom} 0%, ${category.toneTo} 100%)`,
        color: category.ink,
      }}
    >
      <span className="pointer-events-none absolute -right-3 -top-3 text-5xl opacity-25" aria-hidden="true">{category.decor?.[0]}</span>
      <span className="pointer-events-none absolute bottom-3 right-4 text-3xl opacity-20" aria-hidden="true">{category.decor?.[1]}</span>

      <span
        className="grid h-14 w-14 place-items-center rounded-2xl bg-white/55 text-3xl shadow-sm"
        aria-hidden="true"
      >
        {category.emoji}
      </span>

      <h2 className="mt-4 text-base font-black uppercase leading-tight tracking-wide sm:text-lg">{category.title}</h2>
      <p className="mt-1 text-xs font-semibold leading-relaxed opacity-75">{category.subtitle}</p>

      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[11px] font-black uppercase tracking-wider" style={{ color: category.accent }}>
        Ouvrir
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}