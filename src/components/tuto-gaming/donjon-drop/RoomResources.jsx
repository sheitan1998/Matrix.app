import React from "react";
import AccordionCard from "@/components/tuto-gaming/donjon-drop/AccordionCard";
import DropIcon from "@/components/tuto-gaming/donjon-drop/DropIcon";
import { formatQuantity } from "@/lib/dungeonFormat";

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
              {(currentRoom.items || []).map((item) => (
                <div key={item.itemId} className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <DropIcon drop={item} size={18} />
                    <span className="truncate text-[9px] text-[#a89b86]">
                      {item.name}
                    </span>
                  </div>
                  <p
                    className="mt-0.5 pl-[24px] text-[10px] font-semibold text-[#f5efe3]"
                    title={`${formatQuantity(item.dynamicQtyPerRoom)} par salle`}
                  >
                    {formatQuantity(item.estimatedQty)}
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