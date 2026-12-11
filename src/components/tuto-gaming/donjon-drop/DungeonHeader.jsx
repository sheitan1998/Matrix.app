import React from "react";
import { LayoutGrid, Pickaxe } from "lucide-react";
import DungeonAvatar from "@/components/tuto-gaming/donjon-drop/DungeonAvatar";

export default function DungeonHeader({ dungeon, onBack, onFarm }) {
  return (
    <header
      className="rounded-xl border p-4 sm:p-5"
      style={{ backgroundColor: "#14100a", borderColor: "#2a2216" }}
    >
      <div className="flex flex-wrap items-center gap-4">
        <DungeonAvatar dungeon={dungeon} size={64} />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="rounded-md border px-2 py-0.5 text-[9px] font-black tracking-wider text-[#f0b44a]"
              style={{ borderColor: "#5a431c", backgroundColor: "#1b1409" }}
            >
              Niveau {dungeon.level}
            </span>
            <span
              className="rounded-md border px-2 py-0.5 text-[9px] font-bold tracking-wider text-[#a89b86]"
              style={{ borderColor: "#2a2216" }}
            >
              {dungeon.isExpedition ? "Expédition" : dungeon.isLegacy ? "Legacy" : "Donjon"}
            </span>
          </div>
          <h1 className="mt-1 text-xl font-black leading-tight text-[#f5efe3] sm:text-2xl">
            {dungeon.name}
          </h1>
          <p className="mt-1 max-w-2xl text-[11px] leading-relaxed text-[#a89b86]">
            {dungeon.hasDropData === false
              ? dungeon.isExpedition
                ? "Fiche officielle DofusDB : expédition sans gardien, visuel officiel associé ; la table de drops locale n’est pas encore associée."
                : "Fiche officielle DofusDB : le donjon et son gardien sont référencés, la table de drops locale n’est pas encore associée."
              : "Combien de runs prévoir ? Règle ta team, le simulateur calcule tes chances de drop avant de lancer le donjon."}
          </p>
        </div>

        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <button
            type="button"
            onClick={onBack}
            className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md border px-3 text-[11px] font-semibold text-[#d8c9b0] transition-colors hover:border-[#5a431c] hover:bg-[#1b1409] sm:flex-none"
            style={{ borderColor: "#3a2e1c" }}
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            Changer de donjon
          </button>
          {dungeon.hasDropData !== false && (
            <button
              type="button"
              onClick={onFarm}
              className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md bg-[#e8a020] px-3 text-[11px] font-black text-[#1a1206] transition-colors hover:bg-[#f0b44a] sm:flex-none"
            >
              <Pickaxe className="h-3.5 w-3.5" aria-hidden="true" />
              Farmer ce donjon
            </button>
          )}
        </div>
      </div>
    </header>
  );
}