import React from "react";
import { Link } from "react-router-dom";
import { Dices, MapPin, Skull } from "lucide-react";
import DungeonArtwork from "@/components/tuto-gaming/donjon-drop/DungeonArtwork";
import { monsterPathById } from "@/lib/dofusCatalogue";

export default function DofusDungeonCard({ dungeon }) {
  const boss = dungeon.bossName || dungeon.boss || "Expédition";
  const detailLink = `/dofus/donjon-drop/${encodeURIComponent(dungeon.slug)}`;
  const simulationLink = `${detailLink}/simuler`;

  return (
    <article className="perf-card group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/40 hover:bg-secondary/40">
      <Link to={detailLink} className="flex flex-1 flex-col">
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
        </div>
      </Link>

      <div className="flex flex-col gap-2 px-4 pb-4">
        {dungeon.monsterId ? (
          <Link
            to={monsterPathById(dungeon.monsterId, boss)}
            className="flex h-8 w-full items-center justify-center gap-1.5 rounded-md border border-primary/30 px-2 text-xs font-semibold text-foreground transition-colors hover:bg-primary/10"
          >
            <Skull className="h-3.5 w-3.5" aria-hidden="true" />
            Fiche du boss
          </Link>
        ) : null}
        <Link
          to={simulationLink}
          className="flex h-9 w-full items-center justify-center gap-1.5 rounded-md bg-primary px-2 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90"
        >
          <Dices className="h-3.5 w-3.5" aria-hidden="true" />
          Simuler
        </Link>
      </div>
    </article>
  );
}