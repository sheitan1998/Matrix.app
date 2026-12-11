import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, MapPin, Skull } from "lucide-react";
import DungeonArtwork from "@/components/tuto-gaming/donjon-drop/DungeonArtwork";

export default function DofusDungeonCard({ dungeon }) {
  const boss = dungeon.bossName || dungeon.boss || "Expédition";
  const dropLink = `/dofus/donjon-drop?dungeon=${encodeURIComponent(dungeon.slug)}`;

  return (
    <Link
      to={dropLink}
      className="perf-card group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/40 hover:bg-secondary/40"
    >
      <div className="relative">
        <DungeonArtwork dungeon={dungeon} className="h-40 w-full" />
        <span className="absolute left-3 top-3 rounded-md border border-amber-500/30 bg-background/90 px-2 py-1 text-[10px] font-black text-amber-500">
          Niv. {dungeon.level}
        </span>
        {dungeon.isLegacy && (
          <span className="absolute right-3 top-3 rounded-md border border-purple-500/30 bg-background/90 px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-purple-300">
            Legacy
          </span>
        )}
        {dungeon.isExpedition && (
          <span className="absolute right-3 top-3 rounded-md border border-sky-500/30 bg-background/90 px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-sky-300">
            Expédition
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 text-sm font-bold leading-snug text-foreground">
          {dungeon.name}
        </h3>
        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Skull className="h-3.5 w-3.5 shrink-0 text-amber-500" aria-hidden="true" />
          <span className="line-clamp-1">{boss}</span>
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
          <span className="line-clamp-1">{dungeon.zone || "Zone non renseignée"}</span>
        </p>
        <span className="mt-auto flex items-center gap-1 pt-3 text-xs font-semibold text-primary">
          {dungeon.hasDropData ? "Voir les drops" : "Voir la fiche"}
          <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}