import React from "react";
import SummaryCards from "@/components/tuto-gaming/donjon-drop/SummaryCards";
import DropTable from "@/components/tuto-gaming/donjon-drop/DropTable";
import RoomResources from "@/components/tuto-gaming/donjon-drop/RoomResources";
import CalculationNote from "@/components/tuto-gaming/donjon-drop/CalculationNote";
import { getBossRarestDrop } from "@/lib/dungeonSimulationView";

export default function DropResults({ simulation }) {
  if (!simulation) return null;

  const rarest = getBossRarestDrop(simulation);

  return (
    <div id="drop-results" className="min-w-0 space-y-4">
      <SummaryCards simulation={simulation} rarest={rarest} />
      <DropTable simulation={simulation} />
      <RoomResources rooms={simulation.roomBreakdowns} />
      <CalculationNote />
    </div>
  );
}