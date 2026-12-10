import React from "react";
import { Link } from "react-router-dom";
import { CHILD_AGES } from "@/lib/childSpaceData";

export default function ChildAgeTabs({ activeAge }) {
  return (
    <div className="flex flex-col items-stretch justify-center gap-2 sm:flex-row sm:items-center">
      {CHILD_AGES.map((age) => {
        const active = age.id === activeAge;
        return (
          <Link
            key={age.id}
            to={age.path}
            aria-current={active ? "page" : undefined}
            className={`flex flex-1 items-center gap-3 rounded-2xl border px-4 py-3 transition sm:max-w-[300px] ${
              active
                ? "border-[#F2B880] bg-[#FFF6E6] text-[#3B2A4A] shadow-[0_14px_35px_rgba(8,4,20,0.35)]"
                : "border-[#F2B880]/25 bg-[#2A1A4D]/70 text-[#F8F1E5]/80 hover:border-[#F2B880]/55 hover:bg-[#34205E]/80"
            }`}
          >
            <span className="text-2xl leading-none" aria-hidden="true">{age.emoji}</span>
            <span className="min-w-0">
              <span className="block text-sm font-black tracking-wide">{age.label}</span>
              <span className={`block text-[8px] font-black uppercase tracking-[0.18em] ${active ? "text-[#8A5A2B]" : "text-[#F2B880]/70"}`}>
                {age.stage}
              </span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}