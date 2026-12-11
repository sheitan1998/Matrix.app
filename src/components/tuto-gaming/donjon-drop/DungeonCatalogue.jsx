import React from "react";
import { AlertTriangle, Loader2, Search } from "lucide-react";
import { LEVEL_BRACKET_OPTIONS } from "@/lib/dungeonVisuals";
import DungeonCard from "@/components/tuto-gaming/donjon-drop/DungeonCard";

export default function DungeonCatalogue({
  dungeons,
  total,
  bracket,
  onBracketChange,
  search,
  onSearchChange,
  onOpen,
  favorites,
  onToggleFavorite,
  loading = false,
  error = false,
}) {
  const reset = () => {
    onBracketChange("all");
    onSearchChange("");
  };

  return (
    <div>
      <p className="text-[11px] font-semibold tracking-[0.06em] text-[#c9a24a]">
        Simulateur de Drops
      </p>
      <h1 className="mt-1 text-[32px] font-black leading-tight text-[#f5efe3] sm:text-[36px]">
        Combien de runs prévoir ?
      </h1>
      <p className="mt-1 text-[12px] text-[#a89b86]">
        {total} fiches référencées. Choisis ta cible.
      </p>

      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center">
        <label className="relative block w-full lg:w-[280px]">
          <span className="sr-only">Rechercher un donjon ou un boss</span>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8d806c]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Rechercher un donjon ou un boss"
            className="h-10 w-full rounded-lg border pl-9 pr-3 text-[12px] outline-none transition-colors placeholder:text-[#7f735f] focus:border-[#5a431c]"
            style={{
              backgroundColor: "#14100a",
              borderColor: "#2a2216",
              color: "#f3ead8",
            }}
          />
        </label>

        <div className="flex flex-wrap items-center gap-2">
          {LEVEL_BRACKET_OPTIONS.map((current) => {
            const active = bracket === current.id;
            return (
              <button
                key={current.id}
                type="button"
                onClick={() => onBracketChange(current.id)}
                aria-pressed={active}
                className={`h-9 rounded-full border px-3.5 text-[11px] font-semibold transition-colors ${
                  active
                    ? "border-[#c9912a] bg-[#1b1409] text-[#f0b44a]"
                    : "border-[#2a2216] text-[#a89b86] hover:border-[#4a3a1a] hover:text-[#d8c9b0]"
                }`}
              >
                {current.label}
              </button>
            );
          })}
        </div>
      </div>

      {loading && (
        <p role="status" className="mt-5 flex items-center gap-2 text-[12px] text-[#a89b86]">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          Chargement des donjons DofusDB…
        </p>
      )}

      {error && (
        <p role="alert" className="mt-5 flex items-center gap-2 text-[12px] text-red-400">
          <AlertTriangle className="h-4 w-4" aria-hidden="true" />
          Impossible de charger le catalogue des donjons.
        </p>
      )}

      {!loading && !error && (dungeons.length ? (
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dungeons.map((current) => (
            <DungeonCard
              key={current.id}
              dungeon={current}
              onOpen={onOpen}
              favorite={favorites.has(current.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div
          className="mt-4 rounded-xl border px-6 py-10 text-center"
          style={{ backgroundColor: "#14100a", borderColor: "#2a2216" }}
        >
          <p className="text-[13px] font-semibold text-[#d8c9b0]">
            Aucun donjon ne correspond à cette recherche.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-3 h-9 rounded-md bg-[#e8a020] px-4 text-[11px] font-black text-[#1a1206]"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ))}
    </div>
  );
}