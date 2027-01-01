import React, { useDeferredValue, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import useDofusSnapshot from "@/lib/dofusSnapshot";
import { normalizeText } from "@/lib/dofusCatalogue";
import { achievementRewardLabels, buildAchievementTree, expandAchievement } from "@/lib/dofusProgression";
import useAchievementProgress from "@/lib/dofusAchievementProgress";
import CatalogueImage from "@/components/tuto-gaming/CatalogueImage";

const PAGE_SIZE = 40;
const STATUS = [["all", "Tous"], ["todo", "À faire"], ["done", "Réalisés"]];

const chip = (active) =>
  `whitespace-nowrap rounded-full border px-3 py-1 text-sm transition-all ${active ? "border-primary bg-primary/25 text-foreground shadow-[0_0_14px_rgba(139,92,246,0.45)]" : "border-primary/20 bg-card/70 text-muted-foreground hover:border-primary/60 hover:text-foreground"}`;

export default function DofusAchievementsPage() {
  const { data } = useDofusSnapshot("achievements");
  const { checked, toggle, setMany, userId, synced } = useAchievementProgress();
  const [rootId, setRootId] = useState(0);
  const [subId, setSubId] = useState(0);
  const [status, setStatus] = useState("all");
  const [input, setInput] = useState("");
  const [page, setPage] = useState(1);
  const search = useDeferredValue(input);

  const tree = useMemo(() => buildAchievementTree(data?.categories), [data]);
  const achievements = useMemo(() => (data?.items || []).map(expandAchievement), [data]);
  const root = tree.roots.find((entry) => entry.i === rootId) || null;
  const allowedIds = useMemo(() => {
    if (subId) return new Set(tree.descendants(subId));
    return root ? new Set(root.ids) : null;
  }, [tree, root, subId]);

  const scoped = useMemo(() => achievements.filter((entry) => !allowedIds || allowedIds.has(entry.categoryId)), [achievements, allowedIds]);
  const filtered = useMemo(() => {
    const query = normalizeText(search.trim());
    return scoped.filter((entry) => {
      if (status === "done" && !checked.has(entry.id)) return false;
      if (status === "todo" && checked.has(entry.id)) return false;
      return !query || normalizeText(`${entry.name} ${entry.description}`).includes(query);
    });
  }, [scoped, search, status, checked]);

  useEffect(() => setPage(1), [rootId, subId, status, search]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const doneCount = scoped.filter((entry) => checked.has(entry.id)).length;
  const percent = scoped.length ? Math.round((doneCount / scoped.length) * 100) : 0;
  const rootCount = (entry) => achievements.filter((item) => entry.ids.includes(item.categoryId)).length;

  return (
    <section aria-labelledby="achievements-title" className="space-y-4">
      <div>
        <h1 id="achievements-title" className="text-xl font-bold">Succès Dofus</h1>
        <p className="text-sm text-muted-foreground">
          {achievements.length || "…"} succès classés par catégorie. Cochez ceux que vous avez réalisés : votre progression est enregistrée sur cet appareil
          {userId ? (synced ? " et synchronisée avec votre compte." : " et en cours de synchronisation avec votre compte.") : ", et synchronisée avec votre compte dès que vous êtes connecté."}
        </p>
      </div>

      <nav aria-label="Catégories de succès" className="flex flex-wrap gap-2">
        <button type="button" onClick={() => { setRootId(0); setSubId(0); }} className={chip(!rootId)} aria-pressed={!rootId}>Tous ({achievements.length})</button>
        {tree.roots.map((entry) => (
          <button key={entry.i} type="button" onClick={() => { setRootId(entry.i); setSubId(0); }} className={chip(rootId === entry.i)} aria-pressed={rootId === entry.i}>{entry.n} ({rootCount(entry)})</button>
        ))}
      </nav>

      {root?.children.length > 0 && (
        <nav aria-label={`Sous-catégories de ${root.n}`} className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setSubId(0)} className={chip(!subId)} aria-pressed={!subId}>Toutes</button>
          {root.children.map((entry) => <button key={entry.i} type="button" onClick={() => setSubId(entry.i)} className={chip(subId === entry.i)} aria-pressed={subId === entry.i}>{entry.n}</button>)}
        </nav>
      )}

      <div className="rounded-xl border border-primary/30 bg-card/70 p-3 backdrop-blur" role="status">
        <div className="mb-1 flex justify-between text-xs text-muted-foreground"><span>Progression{root ? ` · ${root.n}` : ""}</span><span>{doneCount} / {scoped.length} ({percent}%)</span></div>
        <div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full bg-gradient-to-r from-primary to-fuchsia-400 transition-all" style={{ width: `${percent}%` }} /></div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <label className="relative block min-w-[14rem] flex-1 sm:max-w-sm">
          <span className="sr-only">Rechercher un succès</span>
          <Search aria-hidden="true" className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Rechercher un succès" className="w-full rounded-lg border bg-background py-2 pl-9 pr-3 text-sm" />
        </label>
        <div className="flex gap-2" role="group" aria-label="Filtrer par statut">
          {STATUS.map(([value, label]) => <button key={value} type="button" onClick={() => setStatus(value)} className={chip(status === value)} aria-pressed={status === value}>{label}</button>)}
        </div>
        <button type="button" onClick={() => setMany(visible.map((entry) => entry.id), !visible.every((entry) => checked.has(entry.id)))} disabled={!visible.length} className={chip(false)}>
          {visible.length && visible.every((entry) => checked.has(entry.id)) ? "Décocher la page" : "Cocher la page"}
        </button>
      </div>

      {!data && <ul aria-hidden="true" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{Array.from({ length: 9 }, (_, index) => <li key={index} className="h-24 animate-pulse rounded-xl border bg-card/60" />)}</ul>}
      {data && !filtered.length && <p className="py-8 text-center text-muted-foreground">Aucun succès ne correspond à ce filtre.</p>}

      {visible.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((entry) => {
            const done = checked.has(entry.id);
            const rewards = achievementRewardLabels(entry.rewards);
            return (
              <li key={entry.id} className={`flex gap-3 rounded-xl border p-3 backdrop-blur transition-colors ${done ? "border-primary/70 bg-primary/10" : "border-primary/20 bg-card/80"}`}>
                <input type="checkbox" checked={done} onChange={(event) => toggle(entry.id, event.target.checked)} aria-label={`Succès réalisé : ${entry.name}`} className="mt-1 h-5 w-5 shrink-0 accent-violet-500" />
                <CatalogueImage src={entry.img} alt="" className="h-12 w-12 shrink-0 rounded-lg" />
                <div className="min-w-0">
                  <h2 className="font-semibold leading-tight">{entry.name}</h2>
                  <p className="text-xs text-muted-foreground">{entry.points} pts · niveau {entry.level}</p>
                  {entry.description && <p className="mt-1 line-clamp-3 text-sm text-muted-foreground">{entry.description}</p>}
                  {rewards.length > 0 && <p className="mt-1 text-xs text-primary">Récompenses : {rewards.join(" · ")}</p>}
                </div>
              </li>
            );
          })}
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
