import React from "react";
import SummaryCards from "@/components/tuto-gaming/donjon-drop/SummaryCards";
import DropTable from "@/components/tuto-gaming/donjon-drop/DropTable";
import RoomResources from "@/components/tuto-gaming/donjon-drop/RoomResources";
import CalculationNote from "@/components/tuto-gaming/donjon-drop/CalculationNote";
import {
  getBossRarestDrop,
  getDropAggregates,
  getExpectedResources,
} from "@/lib/dungeonDropMath";

export default function DropResults({ dungeon, settings, effectivePp }) {
  const aggregates = getDropAggregates(dungeon);
  const rarest = getBossRarestDrop(dungeon);
  const expected = getExpectedResources(dungeon, settings);

  return (
    <div id="drop-results" className="min-w-0 space-y-4">
      <SummaryCards
        rarest={rarest}
        settings={settings}
        effectivePp={effectivePp}
        expected={expected}
      />
      <DropTable aggregates={aggregates} settings={settings} effectivePp={effectivePp} />
      <RoomResources rooms={dungeon.rooms} />
      <CalculationNote />
    </div>
  );
}