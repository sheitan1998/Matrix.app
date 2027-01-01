import React, { useMemo, useState } from "react";
import { AlertTriangle, Search } from "lucide-react";
import { useDofusDungeonCatalogue } from "@/hooks/useDofusDungeons";
import { LEVEL_BRACKET_OPTIONS } from "@/lib/dungeonVisuals";
import DofusDungeonCard from "@/components/tuto-gaming/DofusDungeonCard";
import { normalizeText } from "@/lib/dofusCatalogue";

export default function DofusDungeonCatalogue() {
  const { data, isPending, isError, isRefreshing } = useDofusDungeonCatalogue();
  const [search, setSearch] = useState("");
  const [bracket, setBracket] = useState("all");

  const filteredDungeons = useMemo(() => {
    const query = normalizeText(search.trim());
    return data.filter((dungeon) => {
      const bracketMatch = bracket === "all" || dungeon.levelBracket === bracket;
      const searchMatch =
        !query ||
        normalizeText(dungeon.name).includes(query) ||
        normalizeText(dungeon.bossName).includes(query) ||
        normalizeText(dungeon.zone).includes(query);
      return bracketMatch && searchMatch;
    });
  }, [data, search, bracket]);

  return (
    <section aria-busy={isRefreshing && !data.length}>
      <div className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card p-5">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Catalogue officiel</p>
        <h2 className="mt-1 text-2xl font-black">Tous les donjons Dofus</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {data.length} fiches, dont {data.filter((dungeon) => !dungeon.isLegacy).length} officielles DofusDB et{" "}
          {data.filter((dungeon) => dungeon.isLegacy).length} legacy conservées, avec leur portrait officiel et, quand il
          existe, leur gardien. Chaque carte ouvre sa fiche dédiée ; le bouton Simuler lance le simulateur de ce donjon.
        </p>

        <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="relative block w-full lg:max-w-sm">
            <span className="sr-only">Rechercher un donjon, un boss ou une zone</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Rechercher un donjon, un boss ou une zone"
              className="h-10 w-full rounded-lg border bg-background pl-9 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/50"
            />
          </label>

          <div className="flex flex-wrap items-center gap-2">
            {LEVEL_BRACKET_OPTIONS.map((current) => {
              const active = bracket === current.id;
              return (
                <button
                  key={current.id}
                  type="button"
                  onClick={() => setBracket(current.id)}
                  aria-pressed={active}
                  className={`h-9 rounded-full border px-3.5 text-xs font-semibold transition-colors ${
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {current.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {isPending && (
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-hidden="true">
          {Array.from({ length: 8 }, (_, index) => (
            <div key={index} className="h-56 animate-pulse rounded-2xl border border-primary/10 bg-card/60" />
          ))}
        </div>
      )}

      {isError && (
        <p role="alert" className="mt-5 flex items-center gap-2 text-sm text-destructive">
          <AlertTriangle className="h-4 w-4" aria-hidden="true" />
          Impossible de charger le catalogue des donjons.
        </p>
      )}

      {!isPending && !isError && filteredDungeons.length === 0 && (
        <p className="mt-5 rounded-xl border border-border bg-card p-6 text-center text-sm text-muted-foreground">
          Aucun donjon ne correspond à cette recherche.
        </p>
      )}

      {filteredDungeons.length > 0 && (
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredDungeons.map((dungeon) => (
            <DofusDungeonCard key={dungeon.slug} dungeon={dungeon} />
          ))}
        </div>
      )}
    </section>
  );
}
