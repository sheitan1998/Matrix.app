import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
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
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [bracket, setBracket] = useState("all");
  const [settings, setSettings] = useState({
    ...DEFAULT_SETTINGS,
    members: createMembers(),
  });
  const { data: officialDungeons = [], isLoading, isError } = useDofusDungeons();

  const dungeons = useMemo(() => {
    const staticById = new Map(DUNGEONS_DATA.map((dungeon) => [dungeon.id, dungeon]));

    return officialDungeons.map((record) => {
      const base = staticById.get(record.slug);
      const generatedDrops = [...(record.bossDrops || [])].sort(
        (left, right) =>
          Number(Boolean(left.conditional)) - Number(Boolean(right.conditional)) ||
          Number(right.rate) - Number(left.rate)
      );
      const toGeneratedDrop = (drop) => ({
        itemId: String(drop.object_id),
        name: drop.name,
        rarity: drop.rarity || "Commun",
        type: drop.type || "Ressource",
        level: Number(drop.level) || 0,
        quantity: Number(drop.quantity) || 1,
        conditional: Boolean(drop.conditional),
        criterions: drop.criterions || "",
        monsterName: drop.monster_name || "",
        baseRatePercent: Number(drop.rate) || 0,
        avgPerRoom: Math.max(0.01, (Number(drop.rate) || 0) / 100),
        affectedByPp: drop.rarity !== "Rare" && drop.rarity !== "Légendaire",
        img: drop.img || "",
      });
      const bossDrops = generatedDrops.filter((drop) => drop.is_boss);
      const monsterDrops = generatedDrops.filter((drop) => !drop.is_boss);
      const generatedRooms = record.isExpedition
        ? generatedDrops.length
          ? [
              {
                name: "Ressources de l’expédition",
                isBossRoom: false,
                drops: generatedDrops.map(toGeneratedDrop),
              },
            ]
          : []
        : [
            ...(bossDrops.length
              ? [
                  {
                    name: "Salle du boss",
                    isBossRoom: true,
                    drops: bossDrops.map(toGeneratedDrop),
                  },
                ]
              : []),
            ...(monsterDrops.length
              ? [
                  {
                    name: "Monstres du donjon",
                    isBossRoom: false,
                    drops: monsterDrops.map(toGeneratedDrop),
                  },
                ]
              : []),
          ];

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

      const officialByName = new Map(
        (record.bossDrops || []).map((drop) => [normalize(drop.name), drop])
      );
      const enrichedBaseRooms = (base.rooms || []).map((room) => ({
        ...room,
        drops: (room.drops || []).map((drop) => {
          const official = officialByName.get(normalize(drop.name));
          if (!official) return drop;
          return {
            ...drop,
            img: drop.img || official.img || "",
            type: drop.type || official.type || "Ressource",
            level: drop.level || official.level || 0,
            quantity: drop.quantity || official.quantity || 1,
            rarity: drop.rarity || official.rarity || "Commun",
            conditional: drop.conditional ?? official.conditional,
            criterions: drop.criterions || official.criterions || "",
            monsterName: drop.monsterName || official.monster_name || "",
          };
        }),
      }));
      const rooms = generatedRooms.length ? generatedRooms : enrichedBaseRooms;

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
        hasDropData: record.hasDropData || record.isLegacy || rooms.length > 0,
      };
    });
  }, [officialDungeons]);

  useEffect(() => {
    const legacySlug = new URLSearchParams(location.search).get("dungeon");
    if (legacySlug) {
      navigate(`/dofus/donjon-drop/${encodeURIComponent(legacySlug)}`, { replace: true });
    }
  }, [location.search, navigate]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  const selectedDungeon = slug
    ? dungeons.find((dungeon) => dungeon.slug === slug) || null
    : null;

  const simulation = useMemo(() => {
    if (!selectedDungeon) return null;

    const result = simulateDungeon({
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

    const metadataByItem = new Map();
    (selectedDungeon.rooms || []).forEach((room) => {
      (room.drops || []).forEach((drop) => {
        if (!metadataByItem.has(drop.itemId)) metadataByItem.set(drop.itemId, drop);
      });
    });

    return {
      ...result,
      summaryItems: result.summaryItems.map((item) => ({
        ...(metadataByItem.get(item.itemId) || {}),
        ...item,
      })),
    };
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

  const openDungeon = useCallback(
    (dungeon) => {
      navigate(`/dofus/donjon-drop/${encodeURIComponent(dungeon.slug)}`);
    },
    [navigate]
  );

  const backToCatalogue = useCallback(() => {
    navigate("/dofus/donjon-drop");
  }, [navigate]);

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
        {slug ? (
          isLoading ? (
            <p role="status" className="py-16 text-center text-[12px] text-[#a89b86]">
              Chargement de la fiche du donjon…
            </p>
          ) : selectedDungeon && simulation ? (
            <DungeonDetail
              dungeon={selectedDungeon}
              settings={settings}
              simulation={simulation}
              effectivePp={effectivePp}
              onSettingsChange={setSettings}
              onBack={backToCatalogue}
            />
          ) : (
            <div
              className="rounded-xl border px-6 py-12 text-center"
              style={{ backgroundColor: "#14100a", borderColor: "#2a2216" }}
            >
              <h1 className="text-lg font-black text-[#f5efe3]">Donjon introuvable</h1>
              <p className="mt-2 text-[12px] text-[#a89b86]">
                Aucune fiche ne correspond à « {slug} ».
              </p>
              <button
                type="button"
                onClick={backToCatalogue}
                className="mt-4 h-9 rounded-md bg-[#e8a020] px-4 text-[11px] font-black text-[#1a1206]"
              >
                Retour aux donjons
              </button>
            </div>
          )
        ) : (
          <DungeonCatalogue
            dungeons={filteredDungeons}
            total={dungeons.length}
            bracket={bracket}
            onBracketChange={setBracket}
            search={search}
            onSearchChange={setSearch}
            onOpen={openDungeon}
            loading={isLoading}
            error={isError}
          />
        )}
      </div>
    </main>
  );
}