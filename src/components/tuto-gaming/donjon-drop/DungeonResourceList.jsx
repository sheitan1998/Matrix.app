import React from "react";
import AccordionCard from "@/components/tuto-gaming/donjon-drop/AccordionCard";
import DropIcon from "@/components/tuto-gaming/donjon-drop/DropIcon";
import { formatPercent, formatQuantity } from "@/lib/dungeonFormat";

export default function DungeonResourceList({ rooms = [] }) {
  const hasDrops = rooms.some((room) => (room.drops || []).length > 0);

  return (
    <AccordionCard title="Ressources du donjon">
      {hasDrops ? (
        <div className="space-y-3">
          {rooms.map((room) => (
            <div
              key={room.name}
              className="rounded-lg border p-3"
              style={{
                backgroundColor: room.isBossRoom ? "#1a1409" : "#171208",
                borderColor: room.isBossRoom ? "#4a3a1a" : "#2a2216",
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold text-[#f5efe3]">{room.name}</p>
                {room.isBossRoom && (
                  <span className="rounded border border-[#5a431c] px-1.5 py-0.5 text-[8px] font-black uppercase tracking-wide text-[#f0b44a]">
                    Boss
                  </span>
                )}
              </div>

              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {(room.drops || []).map((drop) => (
                  <div
                    key={`${room.name}-${drop.itemId}`}
                    className="flex min-w-0 items-center gap-2"
                  >
                    <DropIcon drop={drop} size={26} />
                    <div className="min-w-0">
                      <p
                        className="truncate text-[10px] font-semibold text-[#f3ead8]"
                        title={drop.name}
                      >
                        {drop.name}
                      </p>
                      <p className="text-[9px] text-[#a89b86]">
                        {formatPercent(drop.baseRatePercent)} · x
                        {formatQuantity(drop.quantity || 1)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="py-4 text-center text-[11px] text-[#a89b86]">
          Aucune ressource officielle n’est publiée par DofusDB pour ce donjon.
        </p>
      )}
    </AccordionCard>
  );
}