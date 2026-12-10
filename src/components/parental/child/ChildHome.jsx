import React from "react";
import { Sparkles } from "lucide-react";
import { CHILD_AGES, CHILD_CATEGORIES, CHILD_FEATURED } from "@/lib/childSpaceData";
import ChildPageShell from "@/components/parental/child/ChildPageShell";
import ChildAgeTabs from "@/components/parental/child/ChildAgeTabs";
import ChildCategoryCard from "@/components/parental/child/ChildCategoryCard";
import ChildFeaturedCard from "@/components/parental/child/ChildFeaturedCard";

export default function ChildHome({ ageId = "0-3", profile, onQuit }) {
  const age = CHILD_AGES.find((value) => value.id === ageId) || CHILD_AGES[0];
  const categories = CHILD_CATEGORIES[age.id] || [];
  const featured = CHILD_FEATURED[age.id] || [];

  return (
    <ChildPageShell profile={profile} onQuit={onQuit} ageId={age.id} variant="home">
      <ChildAgeTabs activeAge={age.id} />

      <section className="mt-7 text-center">
        <p className="text-[10px] font-black uppercase tracking-[0.28em] text-[#F2B880]">
          Coucou {profile?.name || "petit curieux"} !
        </p>
        <h1 className="mt-2 text-2xl font-black leading-tight text-[#FFF6E6] sm:text-3xl">Coucou ! Découvrons ensemble :</h1>
        <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-[#F8F1E5]/65 sm:text-sm">
          Choisis une activité à explorer pour aujourd'hui. Tout se fait à ton rythme.
        </p>
      </section>

      <section className="mt-6" aria-label="Les activités">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {categories.map((category) => (
            <ChildCategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      <section className="mt-8" aria-labelledby="child-featured-title">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#F2B880]" aria-hidden="true" />
          <h2 id="child-featured-title" className="text-sm font-black text-[#FFF6E6]">
            À la une pour toi ({age.label.toLowerCase()})
          </h2>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((item) => (
            <ChildFeaturedCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </ChildPageShell>
  );
}