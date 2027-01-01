import React, { useDeferredValue, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import useDofusSnapshot from "@/lib/dofusSnapshot";
import { expandSet, setPath, normalizeText } from "@/lib/dofusCatalogue";
import CatalogueImage from "@/components/tuto-gaming/CatalogueImage";

const PAGE_SIZE = 48;

export default function DofusSetCatalogue() {
  const { data, isRefreshing } = useDofusSnapshot("sets");
  const [input, setInput] = useState("");
  const [page, setPage] = useState(1);
  const search = useDeferredValue(input);

  const filtered = useMemo(() => {
    if (!data) return [];
    const query = normalizeText(search.trim());
    return data.items.filter((set) => !query || normalizeText(set.n).includes(query));
  }, [data, search]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  return (
    <section aria-labelledby="dofus-sets-title" className="space-y-4">
      <div className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card p-5">
        <h2 id="dofus-sets-title" className="text-2xl font-black">Panoplies Dofus</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {data ? `${data.items.length} panoplies` : "Panoplies"} avec équipements inclus et bonus par nombre de pièces. Chaque carte ouvre sa fiche dédiée.
        </p>
        <label className="relative mt-4 block w-full lg:max-w-sm">
          <span className="sr-only">Rechercher une panoplie</span>
          <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={input}
            onChange={(event) => { setInput(event.target.value); setPage(1); }}
            placeholder="Rechercher une panoplie"
            className="h-10 w-full rounded-lg border bg-background pl-9 pr-3 text-sm outline-none focus:border-primary/50"
          />
        </label>
      </div>

      {!data && (
        <div aria-hidden="true" className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {Array.from({ length: 12 }, (_, index) => <div key={index} className="h-36 animate-pulse rounded-xl border bg-card/60" />)}
        </div>
      )}

      {data && !filtered.length && <p className="py-12 text-center text-muted-foreground">Aucune panoplie ne correspond à cette recherche.</p>}

      {visible.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {visible.map((raw) => {
            const set = expandSet(raw, data.types);
            return (
              <li key={set.id}>
                <Link to={setPath(set)} className="flex h-full flex-col items-center gap-1 rounded-xl border border-border bg-card p-3 text-center transition-colors hover:border-primary/50 hover:bg-secondary/40">
                  <CatalogueImage src={set.img} alt="" className="h-16 w-16 rounded-lg" />
                  <span className="line-clamp-2 text-sm font-semibold leading-tight">{set.name}</span>
                  <span className="text-xs text-muted-foreground">Niv. {set.level} · {set.members.length} pièces</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      {data && filtered.length > PAGE_SIZE && (
        <div className="flex items-center justify-center gap-4">
          <button type="button" aria-label="Page précédente" disabled={current <= 1} onClick={() => setPage(current - 1)} className="rounded-lg bg-secondary p-2 disabled:opacity-30"><ChevronLeft className="h-5 w-5" /></button>
          <span className="text-sm text-muted-foreground">Page {current}/{pageCount} · {filtered.length} résultats{isRefreshing ? " · mise à jour…" : ""}</span>
          <button type="button" aria-label="Page suivante" disabled={current >= pageCount} onClick={() => setPage(current + 1)} className="rounded-lg bg-secondary p-2 disabled:opacity-30"><ChevronRight className="h-5 w-5" /></button>
        </div>
      )}
    </section>
  );
}
