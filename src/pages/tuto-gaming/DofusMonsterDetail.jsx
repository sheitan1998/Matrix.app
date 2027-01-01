import React, { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Swords } from "lucide-react";
import { base44 } from "@/api/base44Client";
import usePageSEO from "@/hooks/usePageSEO";
import DofusTopNav from "@/components/tuto-gaming/DofusTopNav";
import CatalogueImage from "@/components/tuto-gaming/CatalogueImage";
import useDofusSnapshot from "@/lib/dofusSnapshot";
import { ELEMENTS, expandMonster, findBySlug, idFromSlug, monsterTypeLabel } from "@/lib/dofusCatalogue";
import { deriveMonsterTips, monsterFactsFor } from "@/components/tuto-gaming/dofusMonsterFacts";

const MISSING = "Non renseigné";
const fmt = (value) => (Number(value) ? Number(value).toLocaleString("fr-FR") : MISSING);

function Stat({ label, value }) {
  return (
    <div className="rounded-lg border border-primary/20 bg-card/60 p-3 text-center backdrop-blur">
      <div className="text-xs uppercase tracking-wide text-muted-foreground">{label}</div>
      <div className="mt-1 text-lg font-black">{value}</div>
    </div>
  );
}

export default function DofusMonsterDetail() {
  const { slug } = useParams();
  const id = idFromSlug(slug);
  const monsters = useDofusSnapshot("monsters");
  const dungeons = useDofusSnapshot("dungeons");

  const monster = useMemo(() => {
    const raw = monsters.data ? findBySlug(monsters.data.items, slug) : null;
    return raw ? expandMonster(raw, { races: monsters.data.races, subareas: monsters.data.subareas }) : null;
  }, [monsters.data, slug]);

  const live = useQuery({
    queryKey: ["dofus-monster", id],
    enabled: id > 0,
    retry: 1,
    staleTime: 60 * 60 * 1000,
    queryFn: async () => {
      const response = await base44.functions.invoke("dofusApi", { action: "getMonster", id, lang: "fr" });
      if (response.data?.error) throw new Error(response.data.error);
      return response.data;
    },
  });

  const linkedDungeons = useMemo(
    () => (dungeons.data?.items || []).filter((dungeon) => Number(dungeon.boss_id) === id || (dungeon.monster_ids || []).includes(id)),
    [dungeons.data, id],
  );

  const notFound = monsters.data && !monster;
  const title = monster ? `${monster.name} : stats, résistances et drops Dofus` : notFound ? "Monstre introuvable" : "Fiche monstre Dofus";
  usePageSEO({
    title,
    description: monster
      ? `${monster.name} (${monsterTypeLabel(monster)}, niveau ${monster.maxLevel}) : PV, PA, PM, résistances élémentaires, zones et drops sur Dofus.`
      : "Fiche monstre Dofus : statistiques, résistances, zones et drops.",
    path: `/dofus/monstres/${slug}`,
    image: monster?.img || undefined,
    noindex: Boolean(notFound),
  });

  const zones = live.data?.zones?.length ? live.data.zones : monster?.zones || [];
  const family = live.data?.family || monster?.family || MISSING;
  const facts = monsterFactsFor(id);
  const tips = [...(facts?.tips || []), ...(monster ? deriveMonsterTips(monster) : [])];
  const drops = live.data?.drops || [];

  return (
    <main className="min-h-screen bg-background px-4 pb-10 text-foreground">
      <DofusTopNav />
      <div className="mx-auto max-w-5xl pt-6">
        <Link to="/dofus?tab=catalogue&category=monsters" className="mb-5 inline-flex items-center gap-2 text-sm text-muted-foreground">
          <ArrowLeft className="h-4 w-4" />Retour au bestiaire
        </Link>

        {!monsters.data && !monsters.isError && <div aria-hidden="true" className="h-64 animate-pulse rounded-2xl border bg-card/60" />}
        {(monsters.isError || notFound) && (
          <p role="alert" className="rounded-xl border border-destructive/40 p-6 text-center">
            Ce monstre est introuvable. <Link to="/dofus?tab=catalogue&category=monsters" className="underline">Consulter le bestiaire</Link>
          </p>
        )}

        {monster && (
          <article className="space-y-6">
            <header className="flex flex-col gap-4 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/15 via-card to-card p-5 shadow-[0_0_24px_rgba(139,92,246,0.15)] sm:flex-row sm:items-center">
              <CatalogueImage src={monster.img} alt={monster.name} className="h-32 w-32 shrink-0 rounded-xl" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">{monsterTypeLabel(monster)}</p>
                <h1 className="text-3xl font-black">{monster.name}</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Famille : {family} · Niveau {monster.minLevel === monster.maxLevel ? monster.maxLevel : `${monster.minLevel} à ${monster.maxLevel}`}
                </p>
              </div>
            </header>

            <section aria-labelledby="stats-title" className="space-y-3">
              <h2 id="stats-title" className="text-xl font-bold">Statistiques par rang</h2>
              {monster.grades.map((grade) => (
                <div key={grade.grade} className="space-y-3 rounded-2xl border border-border bg-card/60 p-4">
                  <h3 className="text-sm font-bold text-primary">Rang {grade.grade} · niveau {grade.level || MISSING}</h3>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    <Stat label="PV" value={fmt(grade.life)} />
                    <Stat label="PA" value={grade.ap || MISSING} />
                    <Stat label="PM" value={grade.mp ?? MISSING} />
                    <Stat label="XP" value={fmt(grade.xp)} />
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                    {ELEMENTS.map((element) => (
                      <Stat key={element.key} label={`Rés. ${element.label}`} value={<span className={element.color}>{grade.resistances[element.key]} %</span>} />
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">Esquive PA : {grade.apDodge} % · Esquive PM : {grade.mpDodge} %</p>
                </div>
              ))}
            </section>

            <section aria-labelledby="zones-title" className="space-y-2">
              <h2 id="zones-title" className="text-xl font-bold">Zones</h2>
              {zones.length ? (
                <ul className="flex flex-wrap gap-2">{zones.map((zone) => <li key={zone.id} className="rounded-full border border-primary/30 px-3 py-1 text-sm">{zone.name}</li>)}</ul>
              ) : <p className="text-sm text-muted-foreground">Zones {MISSING.toLowerCase()}.</p>}
            </section>

            <section aria-labelledby="facts-title" className="space-y-3 rounded-2xl border border-primary/20 bg-card/60 p-5">
              <h2 id="facts-title" className="text-xl font-bold">Faits, lore et astuces</h2>
              {facts?.lore && <p className="text-sm leading-relaxed">{facts.lore}</p>}
              {facts?.behavior && <p className="text-sm leading-relaxed"><strong>Comportement : </strong>{facts.behavior}</p>}
              {facts?.invulnerabilities?.length > 0 && <p className="text-sm"><strong>Invulnérabilités : </strong>{facts.invulnerabilities.join(", ")}</p>}
              {tips.length ? (
                <ul className="list-disc space-y-1 pl-5 text-sm">{tips.map((tip) => <li key={tip}>{tip}</li>)}</ul>
              ) : <p className="text-sm text-muted-foreground">Aucune astuce n'est encore renseignée pour ce monstre.</p>}
              <div className="flex flex-wrap gap-2 pt-1">
                <Link to="/dofus?tab=simulation" className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm hover:bg-muted"><Swords className="h-4 w-4" />Simulateur Poutch Combat</Link>
                <Link to="/dofus/donjon-drop" className="rounded-lg border px-3 py-1.5 text-sm hover:bg-muted">Simulateur Dungeon Drop</Link>
              </div>
            </section>

            {linkedDungeons.length > 0 && (
              <section aria-labelledby="dungeons-title" className="space-y-2">
                <h2 id="dungeons-title" className="text-xl font-bold">Donjons liés</h2>
                <ul className="flex flex-wrap gap-2">
                  {linkedDungeons.map((dungeon) => (
                    <li key={dungeon.slug}><Link to={`/dofus/donjon-drop/${encodeURIComponent(dungeon.slug)}`} className="rounded-lg border px-3 py-1.5 text-sm hover:bg-muted">{dungeon.name}</Link></li>
                  ))}
                </ul>
              </section>
            )}

            <section aria-labelledby="drops-title" className="space-y-2">
              <h2 id="drops-title" className="text-xl font-bold">Drops</h2>
              {drops.length > 0 ? (
                <ul className="grid gap-2 sm:grid-cols-2">
                  {drops.map((drop) => {
                    const rate = drop.rates?.filter(Boolean).at(-1);
                    const body = (
                      <>
                        <CatalogueImage src={drop.img} alt="" className="h-10 w-10 shrink-0 rounded-md" />
                        <span className="min-w-0 flex-1 truncate text-sm">{drop.name}</span>
                        {rate ? <span className="text-xs text-muted-foreground">{rate} %</span> : null}
                      </>
                    );
                    return (
                      <li key={drop.id}>
                        {drop.slug ? <Link to={`/dofus/items/${drop.slug}-${drop.id}`} className="flex items-center gap-2 rounded-lg border bg-card/60 p-2 hover:border-primary/50">{body}</Link> : <div className="flex items-center gap-2 rounded-lg border bg-card/60 p-2">{body}</div>}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">
                  {live.isError ? "Drops momentanément indisponibles." : live.isFetching ? "Drops en cours de synchronisation en arrière-plan…" : "Aucun drop renseigné."}
                </p>
              )}
            </section>
          </article>
        )}
      </div>
    </main>
  );
}
