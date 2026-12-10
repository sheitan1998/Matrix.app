import React from "react";
import { ChevronRight } from "lucide-react";

export default function ChildSubjectCard({ subject, content, onClick }) {
  const Icon = subject.icon;

  return (
    <button
      type="button"
      onClick={onClick}
      className="text-left rounded-3xl p-5 transition-transform duration-200 hover:-translate-y-0.5"
      style={{
        background: "#FFFFFF",
        border: `1px solid ${subject.color}26`,
        boxShadow: "0 10px 30px rgba(15,23,42,0.06)",
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className="w-12 h-12 rounded-2xl grid place-items-center"
          style={{ background: `${subject.color}18`, color: subject.color }}
        >
          <Icon className="w-6 h-6" aria-hidden="true" />
        </div>
        <ChevronRight className="w-5 h-5 mt-1" style={{ color: "#94a3b8" }} aria-hidden="true" />
      </div>

      <h2 className="mt-4 text-lg font-black" style={{ color: "#0f172a" }}>
        {subject.label}
      </h2>
      <p className="mt-1 text-sm font-bold" style={{ color: subject.textColor }}>
        {content?.title}
      </p>
      <p className="mt-1 text-xs leading-relaxed" style={{ color: "#64748b" }}>
        {content?.description}
      </p>
      <span className="mt-4 inline-flex items-center gap-1 text-xs font-black" style={{ color: subject.textColor }}>
        Découvrir l’activité
      </span>
    </button>
  );
}