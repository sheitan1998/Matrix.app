import React from "react";
import { X } from "lucide-react";

export default function ChildSubjectDialog({ subject, content, ageLabel, onClose }) {
  if (!subject || !content) return null;

  const Icon = subject.icon;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
      style={{ background: "rgba(15,23,42,0.55)" }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="child-subject-title"
        className="w-full max-w-lg rounded-3xl p-6 max-h-[90vh] overflow-y-auto"
        style={{
          background: "#FFFFFF",
          border: `1px solid ${subject.color}33`,
          boxShadow: "0 30px 80px rgba(15,23,42,0.25)",
        }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl grid place-items-center"
              style={{ background: `${subject.color}18`, color: subject.color }}
            >
              <Icon className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.18em]" style={{ color: subject.textColor }}>
                {subject.label} · {ageLabel}
              </p>
              <h2 id="child-subject-title" className="text-xl font-black" style={{ color: "#0f172a" }}>
                {content.title}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="w-9 h-9 rounded-xl grid place-items-center"
            style={{ background: "#f1f5f9", color: "#475569" }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed" style={{ color: "#475569" }}>
          {content.description}
        </p>

        <h3 className="mt-5 text-sm font-black" style={{ color: "#0f172a" }}>
          Activités à faire
        </h3>
        <ul className="mt-2 space-y-2">
          {content.activities.map((activity, index) => (
            <li
              key={index}
              className="flex gap-3 rounded-2xl p-3"
              style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}
            >
              <span
                className="w-6 h-6 rounded-full grid place-items-center text-xs font-black shrink-0"
                style={{ background: `${subject.color}1f`, color: subject.textColor }}
              >
                {index + 1}
              </span>
              <span className="text-sm leading-relaxed" style={{ color: "#334155" }}>
                {activity}
              </span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onClose}
          className="w-full mt-5 py-3 rounded-2xl text-sm font-black"
          style={{ background: "#0f172a", color: "#f8fafc" }}
        >
          C’est parti !
        </button>
      </div>
    </div>
  );
}