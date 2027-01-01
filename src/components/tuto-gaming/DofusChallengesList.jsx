import React, { useDeferredValue, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import useDofusSnapshot from "@/lib/dofusSnapshot";
import { normalizeText } from "@/lib/dofusCatalogue";
import { CHALLENGE_CATEGORIES, expandChallenge } from "@/lib/dofusProgression";
import CatalogueImage from "@/components/tuto-gaming/CatalogueImage";

const PAGE_SIZE = 24;
const chip = (active) =>
  `whitespace-nowrap rounded-full border px-3 py-1 text-sm transition-all ${active ? "border-primary bg-primary/25 text-foreground shadow-[0_0_14px_rgba(139,92,246,0.45)]" : "border-primary/20 bg-card/70 text-muted-foreground hover:border-primary/60 hover:text-foreground"}`;

export default function DofusChallengesList() {
  const { data } = useDofusSnapshot("challenges");
  const [categoryId, setCategoryId] = useState(0);
  const [input, setInput] = useState("");
  const [page, setPage] = useState(1);
  const search = useDeferredValue(input);

  const byId = useMemo(() => new Map((data?.items || []).map((entry) => [entry.i, entry])), [data]);
  const challenges = useMemo(() => (data?.items || []).map((entry) => expandChallenge(entry, byId)), [data, byId]);
  const counts = useMemo(() => challenges.reduce((acc, entry) => ({ ...acc, [entry.categoryId]: (acc[entry.categoryId] || 0) + 1 }), {}), [challenges]);
  const filtered = useMemo(() => {
    const query = normalizeText(search.trim());
    return challenges.filter((entry) => (!categoryId || entry.categoryId === categoryId) && (!query || normalizeText(`${entry.name} ${entry.description} ${entry.monster || ""}`).includes(query)));
  }, [challenges, categoryId, search]);

  useEffect(() => setPage(1), [categoryId, search]);
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <section aria-labelledby="challenges-title" className="space-y-4">
      <div>
        <h1 id="challenges-title" className="text-xl font-bold">Challenges</h1>
        <p className="text-sm text-muted-foreground">{challenges.length || "…"} challenges de combat : condition d'obtention, contraintes (tours, joueurs, monstre ciblé) et incompatibilités. Les bonus d'XP et de drop ne sont pas fournis par DofusDB : ils dépendent du palier de difficulté du combat et augmentent avec le nombre de challenges actifs.</p>
      </div>

      <nav aria-label="Catégories de challenges" className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setCategoryId(0)} className={chip(!categoryId)} aria-pressed={!categoryId}>Tous ({challenges.length})</button>
        {Object.entries(CHALLENGE_CATEGORIES).map(([id, label]) => counts[id] ? <button key={id} type="button" onClick={() => setCategoryId(Number(id))} className={chip(categoryId === Number(id))} aria-pressed={categoryId === Number(id)}>{label} ({counts[id]})</button> : null)}
      </nav>

      <label className="relative block max-w-sm">
        <span className="sr-only">Rechercher un challenge</span>
        <Search aria-hidden="true" className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
        <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Rechercher un challenge" className="w-full rounded-lg border bg-background py-2 pl-9 pr-3 text-sm" />
      </label>

      {!data && <ul aria-hidden="true" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{Array.from({ length: 6 }, (_, index) => <li key={index} className="h-32 animate-pulse rounded-xl border bg-card/60" />)}</ul>}
      {data && !filtered.length && <p className="py-8 text-center text-muted-foreground">Aucun challenge ne correspond à cette recherche.</p>}

      {visible.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((entry) => (
            <li key={entry.id} className="flex gap-3 rounded-xl border border-primary/20 bg-card/80 p-3 backdrop-blur transition-all hover:border-primary/60 hover:shadow-[0_0_24px_rgba(139,92,246,0.2)]">
              <CatalogueImage src={entry.img} alt="" className="h-14 w-14 shrink-0 rounded-lg" />
              <div className="min-w-0 space-y-1">
                <h2 className="font-semibold leading-tight">{entry.name}</h2>
                <div className="flex flex-wrap gap-1 text-xs">
                  <span className="rounded-full border border-primary/40 px-2 py-0.5 text-primary">{entry.category}</span>
                  {entry.maxPlayers && <span className="rounded-full border px-2 py-0.5">{entry.maxPlayers} joueur(s) max.</span>}
                  {entry.turnLimit && <span className="rounded-full border px-2 py-0.5">Moins de {entry.turnLimit} tours</span>}
                  {entry.monster && <span className="rounded-full border px-2 py-0.5">Cible : {entry.monster}</span>}
                </div>
                <p className="whitespace-pre-line text-sm text-muted-foreground">{entry.description || "Challenge de combat : valider la condition indiquée par son nom pendant le combat."}</p>
                {entry.incompatible.length > 0 && <p className="text-xs text-muted-foreground">Incompatible avec : {entry.incompatible.map((other) => other.name).join(", ")}</p>}
              </div>
            </li>
          ))}
        </ul>
      )}

      {pages > 1 && (
        <div className="flex items-center justify-center gap-3 text-sm">
          <button type="button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={page === 1} className={chip(false)} aria-label="Page précédente"><ChevronLeft className="h-4 w-4" /></button>
          <span>Page {page} / {pages}</span>
          <button type="button" onClick={() => setPage((current) => Math.min(pages, current + 1))} disabled={page === pages} className={chip(false)} aria-label="Page suivante"><ChevronRight className="h-4 w-4" /></button>
        </div>
      )}
    </section>
  );
}
