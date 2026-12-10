import React, { useState } from "react";
import { ArrowLeft, ShieldCheck, Sparkles } from "lucide-react";
import { getAccentTextColor } from "@/lib/parentalControl";
import { AGE_GROUPS, SUBJECTS, CURRICULUM } from "@/lib/childEducation";
import ChildSubjectCard from "@/components/parental/ChildSubjectCard";
import ChildSubjectDialog from "@/components/parental/ChildSubjectDialog";

export default function ChildSpace({ profile, onChangeProfile }) {
  const [selectedAge, setSelectedAge] = useState("6-8");
  const [openSubject, setOpenSubject] = useState(null);

  const accent = profile?.color || "#22c55e";
  const accentText = getAccentTextColor(accent);
  const ageGroup = AGE_GROUPS.find((group) => group.id === selectedAge) || AGE_GROUPS[1];
  const openContent = openSubject ? CURRICULUM[openSubject.id]?.[selectedAge] : null;

  return (
    <div
      className="min-h-screen w-full px-4 sm:px-6 py-6 sm:py-10"
      style={{
        background: "linear-gradient(160deg, #f8fafc 0%, #eef2ff 45%, #ecfdf5 100%)",
        color: "#0f172a",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="w-14 h-14 rounded-2xl grid place-items-center text-3xl shrink-0"
              style={{ background: `${accent}1f`, border: `1px solid ${accent}55` }}
              aria-hidden="true"
            >
              {profile?.avatar || "🧒"}
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em]" style={{ color: accentText }}>
                Espace Enfant & Éducation
              </p>
              <h1 className="text-2xl sm:text-3xl font-black" style={{ color: "#0f172a" }}>
                Bonjour {profile?.name || "Enfant"} 👋
              </h1>
              <p className="text-xs mt-1" style={{ color: "#64748b" }}>
                Choisis ton âge puis une matière pour découvrir une activité.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onChangeProfile}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-black self-start sm:self-auto"
            style={{ background: "#FFFFFF", border: "1px solid #e2e8f0", color: "#475569" }}
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Changer de profil
          </button>
        </header>

        <div
          className="mt-6 flex items-center gap-2 rounded-2xl px-4 py-3"
          style={{ background: "#FFFFFF", border: "1px solid #e2e8f0" }}
        >
          <ShieldCheck className="w-4 h-4 shrink-0" style={{ color: accent }} aria-hidden="true" />
          <p className="text-[11px] font-bold" style={{ color: "#475569" }}>
            Espace sécurisé : aucun code PIN n’est demandé pour le profil enfant.
          </p>
        </div>

        <section className="mt-6" aria-labelledby="child-age-title">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" style={{ color: accent }} aria-hidden="true" />
            <h2 id="child-age-title" className="text-sm font-black" style={{ color: "#0f172a" }}>
              Choisis ta tranche d’âge
            </h2>
          </div>

          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {AGE_GROUPS.map((group) => {
              const selected = group.id === selectedAge;

              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setSelectedAge(group.id)}
                  aria-pressed={selected}
                  className="px-4 py-2.5 rounded-2xl text-xs font-black whitespace-nowrap transition"
                  style={
                    selected
                      ? { background: accent, color: "#0f172a", border: `1px solid ${accent}` }
                      : { background: "#FFFFFF", color: "#475569", border: "1px solid #e2e8f0" }
                  }
                >
                  {group.label}
                </button>
              );
            })}
          </div>

          <p className="mt-2 text-[11px]" style={{ color: "#94a3b8" }}>
            {ageGroup.stage} · activités adaptées à {ageGroup.label}.
          </p>
        </section>

        <section className="mt-6" aria-labelledby="child-subjects-title">
          <h2 id="child-subjects-title" className="text-sm font-black" style={{ color: "#0f172a" }}>
            Les matières
          </h2>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {SUBJECTS.map((subject) => (
              <ChildSubjectCard
                key={subject.id}
                subject={subject}
                content={CURRICULUM[subject.id]?.[selectedAge]}
                onClick={() => setOpenSubject(subject)}
              />
            ))}
          </div>
        </section>

        <p className="mt-8 text-center text-[10px]" style={{ color: "#94a3b8" }}>
          Le contrôle parental peut être modifié depuis Profil → Confidentialité sur le profil principal.
        </p>
      </div>

      <ChildSubjectDialog
        subject={openSubject}
        content={openContent}
        ageLabel={ageGroup.label}
        onClose={() => setOpenSubject(null)}
      />
    </div>
  );
}