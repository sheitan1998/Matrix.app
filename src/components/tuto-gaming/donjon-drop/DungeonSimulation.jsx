import React from "react";
import DungeonHeader from "@/components/tuto-gaming/donjon-drop/DungeonHeader";
import TeamPanel from "@/components/tuto-gaming/donjon-drop/TeamPanel";
import DropResults from "@/components/tuto-gaming/donjon-drop/DropResults";

export default function DungeonSimulation({
  dungeon,
  settings,
  simulation,
  effectivePp,
  onSettingsChange,
  onBack,
}) {
  const scrollToResults = () => {
    document.getElementById("drop-results")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div>
      <DungeonHeader dungeon={dungeon} onBack={onBack} onSimulate={scrollToResults} />
      <div className="mt-4 grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
        <TeamPanel
          settings={settings}
          effectivePp={effectivePp}
          onChange={onSettingsChange}
        />
        <DropResults simulation={simulation} />
      </div>
    </div>
  );
}