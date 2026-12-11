import React, { useCallback, useEffect, useMemo, useState } from "react";
import { dungeonsData, simulateDungeon } from "@/lib/dungeonsData";
import useDofusDungeons from "@/hooks/useDofusDungeons";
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
  const { data: officialDungeons = [], isLoading, isError } = useDofusDungeons();
  const [deepLinkDone, setDeepLinkDone] = useState(false);

  const dungeons = useMemo(() => {
    const staticById = new Map(DUNGEONS_DATA.map((dungeon) => [dungeon.id, dungeon]));

    return officialDungeons.map((record) => {
      const base = staticById.get(record.slug);
      const generatedRooms = (record.bossDrops || []).length
        ? [
            {
              name: "Salle du boss",
              isBossRoom: true,
              drops: record.bossDrops.map((drop) => ({
                itemId: String(drop.object_id),
                name: drop.name,
                rarity: drop.rarity || "Commun",
                baseRatePercent: Number(drop.rate) || 0,
                avgPerRoom: Math.max(0.01, (Number(drop.rate) || 0) / 100),
                affectedByPp: drop.rarity !== "Rare" && drop.rarity !== "Légendaire",
                img: drop.img || "",
              })),
            },
          ]
        : [];

      if (!base) {
        return {
          ...record,
          id: record.slug,
          image: record.bossImageUrl || "",
          rooms: generatedRooms,
          roomsCount: generatedRooms.length,
          hasDropData: generatedRooms.length > 0,
        };
      }

      const rooms = base.rooms?.length ? base.rooms : generatedRooms;

      return {
        ...base,
        ...record,
        id: record.slug,
        name: record.name || base.name,
        boss: record.bossName || base.boss,
        bossName: record.bossName || base.boss,
        image: record.bossImageUrl || base.image,
        level: record.level || base.level,
        levelBracket: record.levelBracket || base.levelBracket,
        zone: record.zone || base.zone,
        rooms,
        roomsCount: rooms.length,
        hasDropData: record.hasDropData || rooms.length > 0,
      };
    });
  }, [officialDungeons]);

  useEffect(() => {
    if (deepLinkDone || isLoading || !dungeons.length) return;

    const slug = new URLSearchParams(window.location.search).get("dungeon");
    if (slug) {
      const target = dungeons.find((dungeon) => dungeon.slug === slug || dungeon.id === slug);
      if (target) {
        setSelectedDungeonId(target.id);
        setView("detail");
      }
    }
    setDeepLinkDone(true);
  }, [dungeons, isLoading, deepLinkDone]);

  const selectedDungeon =
    dungeons.find((dungeon) => dungeon.id === selectedDungeonId) || null;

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
    return dungeons.filter((dungeon) => {
      const bracketMatch = bracket === "all" || dungeon.levelBracket === bracket;
      const searchMatch =
        !query ||
        normalize(dungeon.name).includes(query) ||
        normalize(dungeon.bossName || dungeon.boss).includes(query);
      return bracketMatch && searchMatch;
    }).sort(
      (left, right) =>
        left.level - right.level || left.name.localeCompare(right.name, "fr")
    );
  }, [bracket, search, dungeons]);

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
            total={dungeons.length}
            bracket={bracket}
            onBracketChange={setBracket}
            search={search}
            onSearchChange={setSearch}
            onOpen={openDungeon}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            loading={isLoading}
            error={isError}
          />
        )}
      </div>
    </main>
  );
}