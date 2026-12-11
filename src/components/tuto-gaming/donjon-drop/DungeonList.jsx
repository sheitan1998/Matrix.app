import React from "react";
import { ChevronRight } from "lucide-react";
import { getBracketForLevel } from "@/lib/dungeonsDropData";

const ELEMENT_DOT = {
  Terre: "bg-amber-500",
  Feu: "bg-orange-500",
  Eau: "bg-sky-500",
  Air: "bg-emerald-500",
};

export default function DungeonList({ dungeons, activeId, onSelect }) {
  return (
    <aside className="rounded-2xl border border-border bg-card/70 p-3 lg:sticky lg:top-4 lg:self-start">
      <div className="flex items-center justify-between gap-2 px-1 pb-2">
        <h2 className="text-sm font-black">Donjons</h2>
        <span className="rounded-full border border-border bg-secondary/40 px-2 py-0.5 text-[10px] font-bold text-muted-foreground">
          {dungeons.length}
        </span>
      </div>

      <div className="max-h-[52vh] space-y-1.5 overflow-y-auto pr-1 lg:max-h-[calc(100vh-220px)]">
        {dungeons.map((dungeon) => {
          const active = dungeon.id === activeId;
          const bracket = getBracketForLevel(dungeon.level);
          return (
            <button
              key={dungeon.id}
              type="button"
              onClick={() => onSelect(dungeon.id)}
              aria-current={active ? "true" : undefined}
              className={`w-full rounded-xl border p-2.5 text-left transition ${
                active
                  ? "border-primary/60 bg-primary/10 shadow-glow"
                  : "border-border/70 bg-secondary/20 hover:border-primary/30 hover:bg-secondary/40"
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 shrink-0 rounded-full ${
                    ELEMENT_DOT[dungeon.element] || "bg-primary"
                  }`}
                />
                <span
                  className={`min-w-0 flex-1 truncate text-sm font-bold ${
                    active ? "text-primary" : "text-foreground"
                  }`}
                >
                  {dungeon.name}
                </span>
                <ChevronRight
                  className={`h-3.5 w-3.5 shrink-0 ${
                    active ? "text-primary" : "text-muted-foreground"
                  }`}
                />
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 pl-4 text-[10px] text-muted-foreground">
                <span className="font-semibold">Nv. {dungeon.level}</span>
                <span>{dungeon.element}</span>
                <span>{bracket.label}</span>
                <span>
                  {dungeon.monsters.length} monstre
                  {dungeon.monsters.length > 1 ? "s" : ""}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {!dungeons.length && (
        <p className="rounded-xl border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
          Aucun donjon dans cette tranche.
        </p>
      )}
    </aside>
  );
}