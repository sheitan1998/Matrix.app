import React, { useMemo, useState } from "react";
import { Bug, Info, Search, Skull } from "lucide-react";
import { countDungeonDrops, formatNumber } from "@/lib/dungeonsDropData";
import DropRow from "@/components/tuto-gaming/donjon-drop/DropRow";

const MONSTER_FILTERS = [
  { id: "all", label: "Tous les monstres" },
  { id: "boss", label: "Boss uniquement" },
];

const DROP_FILTERS = [
  { id: "all", label: "Tous les drops" },
  { id: "resource", label: "Ressources" },
  { id: "equipment", label: "Équipements" },
];

const ELEMENT_DOT = {
  Terre: "bg-amber-500",
  Feu: "bg-orange-500",
  Eau: "bg-sky-500",
  Air: "bg-emerald-500",
};

const normalizeText = (value) =>
  String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

function FilterChip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-2.5 py-1 text-[11px] font-bold transition ${
        active
          ? "border-primary/50 bg-primary/15 text-primary"
          : "border-border bg-secondary/40 text-muted-foreground hover:text-foreground"
      }`}
    >
      {children}
    </button>
  );
}

export default function DungeonDropPanel({ dungeon, pp, runs, bonus, mode }) {
  const [monsterFilter, setMonsterFilter] = useState("all");
  const [dropFilter, setDropFilter] = useState("all");
  const [search, setSearch] = useState("");

  const normalizedSearch = normalizeText(search.trim());

  const visibleMonsters = useMemo(() => {
    if (!dungeon) return [];
    return dungeon.monsters
      .filter((monster) => monsterFilter === "all" || monster.kind === "boss")
      .map((monster) => {
        const monsterMatches =
          !normalizedSearch ||
          normalizeText(monster.name).includes(normalizedSearch);
        const drops = monster.drops.filter((drop) => {
          const typeMatches = dropFilter === "all" || drop.type === dropFilter;
          const searchMatches =
            !normalizedSearch ||
            monsterMatches ||
            normalizeText(drop.name).includes(normalizedSearch);
          return typeMatches && searchMatches;
        });
        return { ...monster, drops };
      })
      .filter((monster) => monster.drops.length > 0);
  }, [dungeon, monsterFilter, dropFilter, normalizedSearch]);

  const visibleDrops = visibleMonsters.reduce(
    (total, monster) => total + monster.drops.length,
    0
  );

  if (!dungeon) {
    return (
      <section className="rounded-2xl border border-dashed border-border bg-card/40 p-10 text-center">
        <Search className="mx-auto h-8 w-8 text-muted-foreground/50" />
        <p className="mt-3 text-sm font-bold">Aucun donjon sélectionné</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Choisissez une tranche de niveau puis un donjon dans la liste.
        </p>
      </section>
    );
  }

  return (
    <section className="min-w-0 rounded-2xl border border-border bg-card/70 p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-primary">
            <span
              className={`h-2 w-2 rounded-full ${
                ELEMENT_DOT[dungeon.element] || "bg-primary"
              }`}
            />
            Donjon · {dungeon.element}
          </p>
          <h2 className="mt-1 text-2xl font-black sm:text-3xl">{dungeon.name}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Niveau {dungeon.level} · {dungeon.monsters.length} monstre
            {dungeon.monsters.length > 1 ? "s" : ""} ·{" "}
            {countDungeonDrops(dungeon)} drops
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-[11px] font-black text-primary">
            {mode === "team" ? "PP d'équipe" : "PP"} · {formatNumber(pp, 0)}
          </span>
          <span className="rounded-full border border-border bg-secondary/40 px-2.5 py-1 text-[11px] font-bold text-muted-foreground">
            {runs} run{runs > 1 ? "s" : ""}
          </span>
          <span className="rounded-full border border-border bg-secondary/40 px-2.5 py-1 text-[11px] font-bold text-muted-foreground">
            Bonus {formatNumber(bonus, 1)} %
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2.5 rounded-xl border border-border/70 bg-secondary/20 p-2.5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Rechercher un monstre ou un drop…"
            aria-label="Rechercher un monstre ou un drop"
            className="w-full rounded-lg border border-border bg-background/60 py-2 pl-8 pr-3 text-sm outline-none transition focus:border-primary/50"
          />
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[9px] font-black uppercase tracking-wider text-muted-foreground">
              Monstres
            </span>
            {MONSTER_FILTERS.map((filter) => (
              <FilterChip
                key={filter.id}
                active={monsterFilter === filter.id}
                onClick={() => setMonsterFilter(filter.id)}
              >
                {filter.label}
              </FilterChip>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[9px] font-black uppercase tracking-wider text-muted-foreground">
              Drops
            </span>
            {DROP_FILTERS.map((filter) => (
              <FilterChip
                key={filter.id}
                active={dropFilter === filter.id}
                onClick={() => setDropFilter(filter.id)}
              >
                {filter.label}
              </FilterChip>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11px] font-semibold text-muted-foreground">
          {visibleMonsters.length} monstre
          {visibleMonsters.length > 1 ? "s" : ""} · {visibleDrops} drop
          {visibleDrops > 1 ? "s" : ""} affiché{visibleDrops > 1 ? "s" : ""}
        </p>
        {(search || monsterFilter !== "all" || dropFilter !== "all") && (
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setMonsterFilter("all");
              setDropFilter("all");
            }}
            className="text-[11px] font-bold text-primary hover:underline"
          >
            Réinitialiser les filtres
          </button>
        )}
      </div>

      <div className="mt-3 space-y-3">
        {visibleMonsters.map((monster) => (
          <section
            key={monster.id}
            className={`rounded-2xl border p-3 sm:p-4 ${
              monster.kind === "boss"
                ? "border-trix/30 bg-trix/5"
                : "border-border bg-background/30"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border ${
                    monster.kind === "boss"
                      ? "border-trix/30 bg-trix/10 text-trix"
                      : "border-primary/25 bg-primary/10 text-primary"
                  }`}
                >
                  {monster.kind === "boss" ? (
                    <Skull className="h-4 w-4" />
                  ) : (
                    <Bug className="h-4 w-4" />
                  )}
                </span>
                <h3 className="truncate text-sm font-black">{monster.name}</h3>
                {monster.kind === "boss" && (
                  <span className="rounded-full border border-trix/30 bg-trix/10 px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-trix">
                    Boss
                  </span>
                )}
              </div>
              <span className="text-[11px] font-semibold text-muted-foreground">
                {monster.drops.length} drop
                {monster.drops.length > 1 ? "s" : ""}
              </span>
            </div>
            <div className="mt-3 space-y-2">
              {monster.drops.map((drop) => (
                <DropRow
                  key={drop.id}
                  drop={drop}
                  pp={pp}
                  runs={runs}
                  bonus={bonus}
                />
              ))}
            </div>
          </section>
        ))}
      </div>

      {!visibleMonsters.length && (
        <div className="mt-3 rounded-2xl border border-dashed border-border bg-background/30 p-8 text-center">
          <Search className="mx-auto h-7 w-7 text-muted-foreground/50" />
          <p className="mt-2 text-sm font-bold">
            Aucun drop ne correspond à ces filtres
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Essayez un autre monstre, un autre type de drop ou effacez la recherche.
          </p>
        </div>
      )}

      <p className="mt-4 flex items-start gap-2 rounded-xl border border-border/60 bg-secondary/20 p-2.5 text-[11px] leading-relaxed text-muted-foreground">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
        <span>
          Taux ajusté = taux de base × PP / 100 × (1 + bonus), plafonné à 100 %.
          Chance sur N runs = 1 − (1 − p)^(rolls × runs).
        </span>
      </p>
    </section>
  );
}