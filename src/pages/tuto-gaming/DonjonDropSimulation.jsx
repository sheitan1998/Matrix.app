import React, { useCallback, useMemo, useState } from "react";
import { dungeonsData, simulateDungeon } from "@/lib/dungeonsData";
import DungeonCatalogue from "@/components/tuto-gaming/donjon-drop/DungeonCatalogue";
import DungeonDetail from "@/components/tuto-gaming/donjon-drop/DungeonDetail";

const DUNGEONS_DATA = dungeonsData.dungeons;
const DEFAULT_SETTINGS = dungeonsData.meta.defaultSettings;

const createMembers = () =>
  Array.from({ length: 8 }, (_, index) => ({
    id: `member-${index + 1}`,
    pp: DEFAULT_SETTINGS.prospecting,
  }));

const normalize = (value) =>
  String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export default function DonjonDropSimulation() {
  const [view, setView] = useState("catalogue");
  const [selectedDungeonId, setSelectedDungeonId] = useState(null);
  const [search, setSearch] = useState("");
  const [bracket, setBracket] = useState("all");
  const [favorites, setFavorites] = useState(() => new Set());
  const [focusResults, setFocusResults] = useState(false);
  const [settings, setSettings] = useState({
    ...DEFAULT_SETTINGS,
    members: createMembers(),
  });

  const selectedDungeon =
    DUNGEONS_DATA.find((dungeon) => dungeon.id === selectedDungeonId) || null;

  const simulation = useMemo(() => {
    if (!selectedDungeon) return null;

    return simulateDungeon({
      dungeon: selectedDungeon,
      playersCount: settings.playersCount,
      prospecting: settings.prospecting,
      perCharacterPpEnabled: settings.perCharacterPpEnabled,
      characterPpList: settings.members.map((member) => member.pp),
      runs: settings.runs,
      anomalyPercent: settings.anomalyPercent,
      challengePercent: settings.challengePercent,
      ankamaShieldBonus: settings.ankamaShieldBonus,
    });
  }, [selectedDungeon, settings]);

  const effectivePp = simulation?.effectivePp ?? settings.prospecting;

  const filteredDungeons = useMemo(() => {
    const query = normalize(search.trim());
    return DUNGEONS_DATA.filter((dungeon) => {
      const bracketMatch = bracket === "all" || dungeon.levelBracket === bracket;
      const searchMatch =
        !query ||
        normalize(dungeon.name).includes(query) ||
        normalize(dungeon.boss).includes(query);
      return bracketMatch && searchMatch;
    }).sort(
      (left, right) =>
        left.level - right.level || left.name.localeCompare(right.name, "fr")
    );
  }, [bracket, search]);

  const openDungeon = useCallback((dungeon, mode = "simulate") => {
    setSelectedDungeonId(dungeon.id);
    setFocusResults(mode === "farm");
    setView("detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const backToCatalogue = useCallback(() => {
    setView("catalogue");
    setSelectedDungeonId(null);
    setFocusResults(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleFocusHandled = useCallback(() => setFocusResults(false), []);

  const toggleFavorite = useCallback((id) => {
    setFavorites((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  return (
    <main
      data-theme-modal
      className="min-h-screen"
      style={{
        background:
          "radial-gradient(ellipse at 20% 0%, #1a1207 0%, #0b0805 45%, #080604 100%)",
        color: "#f3ead8",
      }}
    >
      <div className="mx-auto max-w-5xl px-4 py-6 pb-24 sm:px-6 sm:pb-6 lg:px-8">
        {view === "detail" && selectedDungeon && simulation ? (
          <DungeonDetail
            dungeon={selectedDungeon}
            settings={settings}
            simulation={simulation}
            effectivePp={effectivePp}
            onSettingsChange={setSettings}
            onBack={backToCatalogue}
            focusResults={focusResults}
            onFocusHandled={handleFocusHandled}
          />
        ) : (
          <DungeonCatalogue
            dungeons={filteredDungeons}
            total={DUNGEONS_DATA.length}
            bracket={bracket}
            onBracketChange={setBracket}
            search={search}
            onSearchChange={setSearch}
            onOpen={openDungeon}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        )}
      </div>
    </main>
  );
}