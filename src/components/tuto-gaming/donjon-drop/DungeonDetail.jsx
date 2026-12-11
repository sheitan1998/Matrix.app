import React, { useEffect } from "react";
import DungeonHeader from "@/components/tuto-gaming/donjon-drop/DungeonHeader";
import TeamPanel from "@/components/tuto-gaming/donjon-drop/TeamPanel";
import DropResults from "@/components/tuto-gaming/donjon-drop/DropResults";

export default function DungeonDetail({
  dungeon,
  settings,
  effectivePp,
  onSettingsChange,
  onBack,
  focusResults,
  onFocusHandled,
}) {
  const farm = () => {
    document.getElementById("drop-results")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  useEffect(() => {
    if (!focusResults) return undefined;
    const timeout = window.setTimeout(() => {
      document.getElementById("drop-results")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      onFocusHandled();
    }, 120);
    return () => window.clearTimeout(timeout);
  }, [focusResults, onFocusHandled]);

  return (
    <div>
      <DungeonHeader dungeon={dungeon} onBack={onBack} onFarm={farm} />
      <div className="mt-4 grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
        <TeamPanel
          settings={settings}
          effectivePp={effectivePp}
          onChange={onSettingsChange}
        />
        <DropResults dungeon={dungeon} settings={settings} effectivePp={effectivePp} />
      </div>
    </div>
  );
}