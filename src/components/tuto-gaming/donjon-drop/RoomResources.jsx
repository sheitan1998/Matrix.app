import React from "react";
import AccordionCard from "@/components/tuto-gaming/donjon-drop/AccordionCard";
import DropIcon from "@/components/tuto-gaming/donjon-drop/DropIcon";
import { formatNumber } from "@/lib/dungeonDropMath";

export default function RoomResources({ rooms }) {
  return (
    <AccordionCard title="Ressources moyennes par salle">
      <div className="grid gap-2 sm:grid-cols-2">
        {(rooms || []).map((currentRoom) => (
          <div
            key={currentRoom.name}
            className="rounded-lg border p-3"
            style={{
              backgroundColor: currentRoom.isBossRoom ? "#1a1409" : "#171208",
              borderColor: currentRoom.isBossRoom ? "#4a3a1a" : "#2a2216",
            }}
          >
            <p className="text-[10px] font-bold text-[#d8c9b0]">{currentRoom.name}</p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {(currentRoom.drops || []).map((currentDrop) => (
                <div key={currentDrop.itemId} className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <DropIcon drop={currentDrop} size={18} />
                    <span className="truncate text-[9px] text-[#a89b86]">
                      {currentDrop.name}
                    </span>
                  </div>
                  <p className="mt-0.5 pl-[24px] text-[10px] font-semibold text-[#f5efe3]">
                    {formatNumber(currentDrop.avgPerRoom, 2)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </AccordionCard>
  );
}