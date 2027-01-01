import React, { useDeferredValue, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import useDofusSnapshot from "@/lib/dofusSnapshot";
import { expandMonster, monsterPath, monsterTypeLabel, normalizeText } from "@/lib/dofusCatalogue";
import CatalogueImage from "@/components/tuto-gaming/CatalogueImage";

const PAGE_SIZE = 48;
const KINDS = [
  { id: "all", label: "Tous" },
  { id: "boss", label: "Boss" },
  { id: "mini", label: "Archimonstres" },
  { id: "quest", label: "Quêtes" },
];

export default function DofusMonsterCatalogue() {
  const { data, isRefreshing } = useDofusSnapshot("monsters");
  const [input, setInput] = useState("");
  const [kind, setKind] = useState("all");
  const [page, setPage] = useState(1);
  const search = useDeferredValue(input);

  const filtered = useMemo(() => {
    if (!data) return [];
    const query = normalizeText(search.trim());
    const flag = { boss: 1, mini: 2, quest: 4 }[kind] || 0;
    return data.items.filter((monster) => (!flag || monster.f & flag) && (!query || normalizeText(monster.n).includes(query)));
  }, [data, search, kind]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  return (
    <section aria-labelledby="dofus-monsters-title" className="space-y-4">
      <div className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card p-5">
        <h2 id="dofus-monsters-title" className="text-2xl font-black">Bestiaire Dofus</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {data ? `${data.items.length} monstres` : "Monstres"} avec PV, PA, PM, résistances, niveaux et zones. Chaque carte ouvre sa fiche dédiée.
        </p>
        <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="relative block w-full lg:max-w-sm">
            <span className="sr-only">Rechercher un monstre</span>
            <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={input}
              onChange={(event) => { setInput(event.target.value); setPage(1); }}
              placeholder="Rechercher un monstre"
              className="h-10 w-full rounded-lg border bg-background pl-9 pr-3 text-sm outline-none focus:border-primary/50"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            {KINDS.map((entry) => (
              <button
                key={entry.id}
                type="button"
                aria-pressed={kind === entry.id}
                onClick={() => { setKind(entry.id); setPage(1); }}
                className={`h-9 rounded-full border px-3.5 text-xs font-semibold transition-colors ${kind === entry.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-muted-foreground hover:border-primary/40"}`}
              >
                {entry.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {!data && (
        <div aria-hidden="true" className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {Array.from({ length: 12 }, (_, index) => <div key={index} className="h-36 animate-pulse rounded-xl border bg-card/60" />)}
        </div>
      )}

      {data && !filtered.length && <p className="py-12 text-center text-muted-foreground">Aucun monstre ne correspond à cette recherche.</p>}

      {visible.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {visible.map((raw) => {
            const monster = expandMonster(raw);
            return (
              <li key={monster.id}>
                <Link to={monsterPath(monster)} className="flex h-full flex-col items-center gap-1 rounded-xl border border-border bg-card p-3 text-center transition-colors hover:border-primary/50 hover:bg-secondary/40">
                  <CatalogueImage src={monster.img} alt="" className="h-16 w-16 rounded-lg" />
                  <span className="line-clamp-2 text-sm font-semibold leading-tight">{monster.name}</span>
                  <span className="text-xs text-muted-foreground">
                    Niv. {monster.minLevel === monster.maxLevel ? monster.maxLevel : `${monster.minLevel}–${monster.maxLevel}`}
                  </span>
                  {monster.isBoss || monster.isMiniBoss ? <span className="rounded-md border border-amber-500/30 px-1.5 text-[10px] font-bold text-amber-400">{monsterTypeLabel(monster)}</span> : null}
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
