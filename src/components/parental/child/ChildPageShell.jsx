import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles } from "lucide-react";
import { getParentalControl } from "@/lib/parentalControl";
import { CHILD_AGES } from "@/lib/childSpaceData";
import ChildBackground from "@/components/parental/child/ChildBackground";
import ChildHeader from "@/components/parental/child/ChildHeader";
import ChildScreenTimeLock from "@/components/parental/child/ChildScreenTimeLock";

export default function ChildPageShell({
  profile,
  onQuit,
  ageId = "0-3",
  title,
  subtitle,
  emoji,
  accent = "#F2B880",
  backTo,
  backLabel = "Retour à l'accueil",
  variant = "home",
  children,
}) {
  const age = CHILD_AGES.find((value) => value.id === ageId) || CHILD_AGES[0];
  const settings = getParentalControl();
  const screenTime = settings.screenTimeMinutes || 30;
  const night = variant === "night";

  return (
    <div
      data-theme-modal
      className="relative min-h-screen w-full overflow-x-hidden"
      style={{ backgroundColor: night ? "#0B0818" : "#160F2E", color: "#F8F1E5" }}
    >
      <ChildBackground variant={variant} />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 pb-6 sm:px-6">
        <ChildHeader profile={profile} onQuit={onQuit} />

        {backTo && (
          <div className="mt-4">
            <Link
              to={backTo}
              className="inline-flex items-center gap-2 rounded-2xl border border-[#F2B880]/40 bg-[#FFF6E6] px-4 py-2.5 text-xs font-black text-[#3B2A4A] shadow-[0_10px_30px_rgba(8,4,20,0.3)] transition hover:-translate-y-0.5 hover:border-[#F2B880]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {backLabel}
            </Link>
          </div>
        )}

        {title && (
          <div className="mt-5 flex items-start gap-3">
            <span
              className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-3xl"
              style={{ backgroundColor: `${accent}22`, border: `1px solid ${accent}55` }}
              aria-hidden="true"
            >
              {emoji}
            </span>
            <div className="min-w-0">
              <p className="text-[9px] font-black uppercase tracking-[0.24em]" style={{ color: accent }}>
                Espace enfant · {age.label}
              </p>
              <h1 className="mt-1 text-2xl font-black leading-tight text-[#FFF6E6] sm:text-3xl">{title}</h1>
              {subtitle && <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#F8F1E5]/65 sm:text-sm">{subtitle}</p>}
            </div>
          </div>
        )}

        <main className="mt-6 flex-1">{children}</main>

        <footer className="mt-10 flex flex-col items-center gap-1 border-t border-[#F2B880]/15 pt-4 text-center">
          <p className="flex items-center gap-1.5 text-[10px] font-bold text-[#F8F1E5]/45">
            <Sparkles className="h-3 w-3 text-[#F2B880]/60" aria-hidden="true" />
            {settings.screenTimeEnabled
              ? `Temps d'écran : ${screenTime} min · Espace sécurisé MATRIX`
              : "Temps d'écran désactivé · Espace sécurisé MATRIX"}
          </p>
          <p className="text-[9px] text-[#F8F1E5]/30">Paramètres parents dans Profil → Confidentialité</p>
        </footer>
      </div>

      <ChildScreenTimeLock onQuit={onQuit} />
    </div>
  );
}