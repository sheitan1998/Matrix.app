import React from "react";
import { Dices, MoreHorizontal, Pickaxe, Star } from "lucide-react";
import DungeonArtwork from "@/components/tuto-gaming/donjon-drop/DungeonArtwork";
import { getDungeonResourceCount } from "@/lib/dungeonSimulationView";

export default function DungeonCard({ dungeon, onOpen, favorite, onToggleFavorite }) {
  const resourceCount = getDungeonResourceCount(dungeon);
  const hasDrops = dungeon.hasDropData !== false;

  return (
    <article
      className="perf-card flex h-full flex-col overflow-hidden rounded-xl border transition-colors hover:border-[#5a431c]"
      style={{ backgroundColor: "#14100a", borderColor: "#2a2216" }}
    >
      <div className="relative shrink-0">
        <DungeonArtwork dungeon={dungeon} className="h-[168px] w-full" />
        <span
          className="absolute left-3 top-3 z-20 rounded-md border px-2 py-1 text-[10px] font-black text-[#f0b44a]"
          style={{ backgroundColor: "rgba(11,8,5,0.9)", borderColor: "#5a431c" }}
        >
          Niv. {dungeon.level}
        </span>
        <button
          type="button"
          onClick={() => onToggleFavorite(dungeon.id)}
          aria-label={favorite ? "Retirer des favoris" : "Ajouter aux favoris"}
          aria-pressed={favorite}
          className="absolute right-3 top-3 z-20 grid h-8 w-8 place-items-center rounded-full border border-[#4a3a1a] bg-[#0b0805]/85 text-[#d8b45a] transition-colors hover:bg-[#241b0d]"
        >
          <Star className={`h-4 w-4 ${favorite ? "fill-current" : ""}`} aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h2 className="line-clamp-1 text-[15px] font-black leading-snug text-[#f5efe3]">
          {dungeon.name}
        </h2>
        <p className="mt-1 line-clamp-1 text-[11px] text-[#a89b86]">
          Boss : <span className="text-[#d8c9b0]">{dungeon.bossName || dungeon.boss}</span>
        </p>
        <p className="mt-2 flex items-center gap-1.5 text-[11px] text-[#8d806c]">
          <MoreHorizontal className="h-3.5 w-3.5 text-[#c9a24a]" aria-hidden="true" />
          {hasDrops
            ? `${resourceCount} ressource${resourceCount > 1 ? "s" : ""}`
            : "Fiche officielle DofusDB"}
        </p>

        <div className="mt-auto grid grid-cols-2 gap-2 pt-3">
          <button
            type="button"
            onClick={() => onOpen(dungeon, "simulate")}
            className={`flex h-9 items-center justify-center gap-1.5 rounded-md bg-[#e8a020] px-2 text-[11px] font-black text-[#1a1206] transition-colors hover:bg-[#f0b44a] ${hasDrops ? "" : "col-span-2"}`}
          >
            <Dices className="h-3.5 w-3.5" aria-hidden="true" />
            {hasDrops ? "Simuler" : "Voir la fiche"}
          </button>
          {hasDrops && (
            <button
              type="button"
              onClick={() => onOpen(dungeon, "farm")}
              className="flex h-9 items-center justify-center gap-1.5 rounded-md border border-[#4a3a1a] px-2 text-[11px] font-semibold text-[#d8c9b0] transition-colors hover:border-[#5a431c] hover:bg-[#1b1409]"
            >
              <Pickaxe className="h-3.5 w-3.5" aria-hidden="true" />
              Farmer
            </button>
          )}
        </div>
      </div>
    </article>
  );
}