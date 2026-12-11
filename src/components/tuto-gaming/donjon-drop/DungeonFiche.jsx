import React from "react";
import DungeonHeader from "@/components/tuto-gaming/donjon-drop/DungeonHeader";
import DungeonResourceList from "@/components/tuto-gaming/donjon-drop/DungeonResourceList";

export default function DungeonFiche({ dungeon, onBack, onSimulate }) {
  return (
    <div className="space-y-4">
      <DungeonHeader dungeon={dungeon} onBack={onBack} onSimulate={onSimulate} />
      <DungeonResourceList rooms={dungeon.rooms} />
    </div>
  );
}