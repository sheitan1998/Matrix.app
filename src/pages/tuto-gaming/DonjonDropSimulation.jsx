import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Dices } from "lucide-react";
import {
  DUNGEONS_DROP_DATA,
  LEVEL_BRACKETS,
  getDungeonsForBracket,
  getEffectiveProspection,
} from "@/lib/dungeonsDropData";
import DropSimulationControls from "@/components/tuto-gaming/donjon-drop/DropSimulationControls";
import DungeonList from "@/components/tuto-gaming/donjon-drop/DungeonList";
import DungeonDropPanel from "@/components/tuto-gaming/donjon-drop/DungeonDropPanel";

export default function DonjonDropSimulation() {
  const [bracket, setBracket] = useState("all");
  const [mode, setMode] = useState("solo");
  const [runs, setRuns] = useState(1);
  const [bonus, setBonus] = useState(0);
  const [members, setMembers] = useState([{ id: "member-1", pp: 100 }]);
  const [selectedDungeonId, setSelectedDungeonId] = useState(
    DUNGEONS_DROP_DATA[0]?.id || ""
  );

  const safeRuns = Math.max(1, Math.floor(Number(runs) || 1));
  const safeBonus = Math.max(0, Number(bonus) || 0);
  const effectivePp = getEffectiveProspection(mode, members);
  const filteredDungeons = useMemo(() => getDungeonsForBracket(bracket), [bracket]);
  const activeDungeon =
    filteredDungeons.find((dungeon) => dungeon.id === selectedDungeonId) ||
    filteredDungeons[0] ||
    null;

  return (
    <main className="min-h-screen bg-background text-foreground px-4 py-6">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/dofus"
          className="mb-5 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Retour à Dofus
        </Link>

        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-primary">
              Dofus · Simulateur de drop
            </p>
            <h1 className="mt-1 text-3xl font-black sm:text-4xl">
              Donjon Drop Simulation
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
              Estimez vos chances d'obtenir chaque drop selon la prospection, le
              bonus et le nombre de runs.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-3 py-2 text-xs font-bold text-primary">
            <Dices className="h-4 w-4" />
            {DUNGEONS_DROP_DATA.length} donjons · {LEVEL_BRACKETS.length - 1}{" "}
            tranches
          </div>
        </div>

        <DropSimulationControls
          bracket={bracket}
          onBracketChange={setBracket}
          mode={mode}
          onModeChange={setMode}
          runs={runs}
          onRunsChange={setRuns}
          bonus={bonus}
          onBonusChange={setBonus}
          members={members}
          onMembersChange={setMembers}
          teamProspection={effectivePp}
        />

        <div className="mt-5 grid gap-5 lg:grid-cols-[300px_minmax(0,1fr)]">
          <DungeonList
            dungeons={filteredDungeons}
            activeId={activeDungeon?.id}
            onSelect={setSelectedDungeonId}
          />
          <DungeonDropPanel
            dungeon={activeDungeon}
            pp={effectivePp}
            runs={safeRuns}
            bonus={safeBonus}
            mode={mode}
          />
        </div>
      </div>
    </main>
  );
}