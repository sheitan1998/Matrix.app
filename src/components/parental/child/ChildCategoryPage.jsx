import React from "react";
import { Sparkles } from "lucide-react";
import { CHILD_CATEGORIES } from "@/lib/childSpaceData";
import ChildPageShell from "@/components/parental/child/ChildPageShell";
import ComptinesSons from "@/components/parental/child/activities/ComptinesSons";
import ImagierMots from "@/components/parental/child/activities/ImagierMots";
import FormesCouleurs from "@/components/parental/child/activities/FormesCouleurs";
import JeuxEveil from "@/components/parental/child/activities/JeuxEveil";
import AnimauxNature from "@/components/parental/child/activities/AnimauxNature";
import DouceurDodo from "@/components/parental/child/activities/DouceurDodo";
import ChildVideoCatalog from "@/components/parental/child/video/ChildVideoCatalog";

const ACTIVITIES = {
  comptines: ChildVideoCatalog,
  chansons: ChildVideoCatalog,
  berceuses: ChildVideoCatalog,
  "comptines-sons": ComptinesSons,
  "imagier-mots": ImagierMots,
  "formes-couleurs": FormesCouleurs,
  "jeux-eveil": JeuxEveil,
  "animaux-nature": AnimauxNature,
  "douceur-dodo": DouceurDodo,
};

export default function ChildCategoryPage({ categoryId, profile, onQuit }) {
  const category = (CHILD_CATEGORIES["0-3"] || []).find((value) => value.id === categoryId);
  const Activity = category ? ACTIVITIES[category.id] : null;

  if (!category) {
    return (
      <ChildPageShell
        profile={profile}
        onQuit={onQuit}
        ageId="0-3"
        title="Cette activité n'existe pas"
        subtitle="Retourne à l'accueil pour choisir une autre activité."
        emoji="🌙"
        backTo="/enfant/0-3"
        backLabel="Retour à l'accueil 0-3 ans"
      >
        <div className="rounded-3xl border border-[#F2B880]/30 bg-[#FFF6E6] p-6 text-center text-[#3B2A4A]">
          <Sparkles className="mx-auto h-8 w-8 text-[#C2410C]" aria-hidden="true" />
          <p className="mt-2 text-sm font-bold">Choisis une carte sur l'accueil 0-3 ans.</p>
        </div>
      </ChildPageShell>
    );
  }

  return (
    <ChildPageShell
      profile={profile}
      onQuit={onQuit}
      ageId="0-3"
      title={category.title}
      subtitle={category.description}
      emoji={category.emoji}
      accent={category.accent}
      backTo="/enfant/0-3"
      backLabel="Retour à l'accueil 0-3 ans"
      variant={category.id === "douceur-dodo" || category.id === "berceuses" ? "night" : "category"}
    >
      {Activity ? (
        <Activity categoryId={category.id} />
      ) : (
        <div className="rounded-3xl border border-[#F2B880]/30 bg-[#FFF6E6] p-6 text-center text-[#3B2A4A]">
          <p className="text-sm font-bold">Cette activité arrive très bientôt.</p>
        </div>
      )}
    </ChildPageShell>
  );
}