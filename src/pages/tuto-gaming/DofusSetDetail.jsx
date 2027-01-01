import React, { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import usePageSEO from "@/hooks/usePageSEO";
import DofusTopNav from "@/components/tuto-gaming/DofusTopNav";
import CatalogueImage from "@/components/tuto-gaming/CatalogueImage";
import { formatDofusEffect } from "@/components/tuto-gaming/dofusEffects";
import useDofusSnapshot from "@/lib/dofusSnapshot";
import { expandSet, findBySlug } from "@/lib/dofusCatalogue";

export default function DofusSetDetail() {
  const { slug } = useParams();
  const { data, isError } = useDofusSnapshot("sets");
  const set = useMemo(() => {
    const raw = data ? findBySlug(data.items, slug) : null;
    return raw ? expandSet(raw, data.types) : null;
  }, [data, slug]);
  const [pieces, setPieces] = useState(0);

  const notFound = data && !set;
  usePageSEO({
    title: set ? `${set.name} : panoplie, équipements et bonus Dofus` : notFound ? "Panoplie introuvable" : "Panoplie Dofus",
    description: set
      ? `${set.name} (niveau ${set.level}) : ${set.members.length} équipements et bonus de panoplie pièce par pièce sur Dofus.`
      : "Fiche panoplie Dofus : équipements inclus et bonus par nombre de pièces.",
    path: `/dofus/panoplies/${slug}`,
    image: set?.img || undefined,
    noindex: Boolean(notFound),
  });

  const selected = set ? Math.min(pieces || set.members.length, set.members.length) : 0;

  return (
    <main className="min-h-screen bg-background px-4 pb-10 text-foreground">
      <DofusTopNav />
      <div className="mx-auto max-w-5xl pt-6">
        <Link to="/dofus?tab=catalogue&category=sets" className="mb-5 inline-flex items-center gap-2 text-sm text-muted-foreground">
          <ArrowLeft className="h-4 w-4" />Retour aux panoplies
        </Link>

        {!data && !isError && <div aria-hidden="true" className="h-64 animate-pulse rounded-2xl border bg-card/60" />}
        {(isError || notFound) && (
          <p role="alert" className="rounded-xl border border-destructive/40 p-6 text-center">
            Cette panoplie est introuvable. <Link to="/dofus?tab=catalogue&category=sets" className="underline">Consulter les panoplies</Link>
          </p>
        )}

        {set && (
          <article className="space-y-6">
            <header className="rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/15 via-card to-card p-5 shadow-[0_0_24px_rgba(139,92,246,0.15)]">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Panoplie</p>
              <h1 className="text-3xl font-black">{set.name}</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Niveau {set.level || "non renseigné"} · {set.members.length} équipements
                {set.minItemLevel && set.minItemLevel !== set.level ? ` · niveaux ${set.minItemLevel} à ${set.level}` : ""}
              </p>
            </header>

            <section aria-labelledby="members-title" className="space-y-3">
              <h2 id="members-title" className="text-xl font-bold">Équipements inclus</h2>
              {set.members.length ? (
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {set.members.map((member) => {
                    const body = (
                      <>
                        <CatalogueImage src={member.img} alt={member.name} className="h-24 w-full rounded-lg" />
                        <p className="mt-2 text-sm font-semibold leading-tight">{member.name}</p>
                        <p className="text-xs text-muted-foreground">{member.type} · niv. {member.level || "?"}</p>
                      </>
                    );
                    return (
                      <li key={member.id}>
                        {member.path
                          ? <Link to={member.path} className="block h-full rounded-xl border bg-card/60 p-2 transition-colors hover:border-primary/50">{body}</Link>
                          : <div className="h-full rounded-xl border bg-card/60 p-2">{body}</div>}
                      </li>
                    );
                  })}
                </ul>
              ) : <p className="text-sm text-muted-foreground">La liste des équipements n'est pas renseignée.</p>}
            </section>

            <section aria-labelledby="bonus-title" className="space-y-3">
              <h2 id="bonus-title" className="text-xl font-bold">Bonus de panoplie</h2>
              {set.members.length > 1 && (
                <div role="group" aria-label="Nombre de pièces équipées" className="flex flex-wrap gap-2">
                  {set.members.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      aria-pressed={selected === index + 1}
                      onClick={() => setPieces(index + 1)}
                      className={`h-9 rounded-full border px-3.5 text-xs font-semibold ${selected === index + 1 ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-muted-foreground hover:border-primary/40"}`}
                    >
                      {index + 1} pièce{index ? "s" : ""}
                    </button>
                  ))}
                </div>
              )}
              <div className="rounded-xl border border-primary/20 bg-card/60 p-4">
                {set.bonuses[selected - 1]?.length ? (
                  <ul className="space-y-1 text-sm">{set.bonuses[selected - 1].map((effect, index) => <li key={index}>{formatDofusEffect(effect)}</li>)}</ul>
                ) : <p className="text-sm text-muted-foreground">Aucun bonus pour {selected || 0} pièce(s).</p>}
              </div>
            </section>
          </article>
        )}
      </div>
    </main>
  );
}
