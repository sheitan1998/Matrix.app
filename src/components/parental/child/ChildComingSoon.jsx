import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles, Star } from "lucide-react";
import ChildPageShell from "@/components/parental/child/ChildPageShell";

export default function ChildComingSoon({
  profile,
  onQuit,
  ageId = "3-6",
  title,
  subtitle,
  emoji = "🌈",
  accent = "#F2B880",
  backTo = "/enfant/3-6",
  backLabel = "Retour à l'accueil 3-6 ans",
}) {
  return (
    <ChildPageShell
      profile={profile}
      onQuit={onQuit}
      ageId={ageId}
      title={title}
      subtitle={subtitle}
      emoji={emoji}
      accent={accent}
      backTo={backTo}
      backLabel={backLabel}
    >
      <div className="mx-auto max-w-xl rounded-3xl border border-[#F2B880]/30 bg-[#FFF6E6] p-7 text-center text-[#3B2A4A] shadow-[0_18px_45px_rgba(8,4,20,0.35)]">
        <span className="relative mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#FFF1C2]">
          <Star className="h-9 w-9 fill-[#F2C94C] text-[#B45309]" aria-hidden="true" />
          <Sparkles className="absolute -right-1 -top-1 h-5 w-5 text-[#C2410C]" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-xl font-black">Bientôt disponible</h2>
        <p className="mt-2 text-sm font-semibold leading-relaxed text-[#5B3A2E]/80">
          Cette activité se prépare tout doucement. En attendant, tu peux retourner à l'accueil et choisir une autre découverte.
        </p>
        <Link
          to={backTo}
          className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-[#3B2A4A] px-4 py-2.5 text-xs font-black text-[#FFF6E6] transition hover:bg-[#4A3560]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {backLabel}
        </Link>
      </div>
    </ChildPageShell>
  );
}