import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { dungeonsData, simulateDungeon } from "@/lib/dungeonsData";
import useDofusDungeons from "@/hooks/useDofusDungeons";
import DofusDungeonCatalogue from "@/components/tuto-gaming/DofusDungeonCatalogue";
import DungeonFiche from "@/components/tuto-gaming/donjon-drop/DungeonFiche";
import DungeonSimulation from "@/components/tuto-gaming/donjon-drop/DungeonSimulation";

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
          image: record.image || "",
          rooms: generatedRooms,
          roomsCount: generatedRooms.length,
          hasDropData: generatedRooms.length > 0 || record.isLegacy,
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
        image: record.image || base.image,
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
  }, [location.pathname]);

  const selectedDungeon = slug
    ? dungeons.find((dungeon) => dungeon.slug === slug) || null
    : null;
  const isSimulation = location.pathname.replace(/\/+$/, "").endsWith("/simuler");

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

  const backToCatalogue = useCallback(() => {
    navigate("/dofus/donjon-drop");
  }, [navigate]);

  const openSimulation = useCallback(() => {
    if (!selectedDungeon) return;
    navigate(`/dofus/donjon-drop/${encodeURIComponent(selectedDungeon.slug)}/simuler`);
  }, [navigate, selectedDungeon]);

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
      <div
        className={`mx-auto px-4 py-6 pb-24 sm:px-6 sm:pb-6 lg:px-8 ${
          slug ? "max-w-5xl" : "max-w-7xl"
        }`}
      >
        {!slug ? (
          <div>
            <h1 className="mb-4 text-[32px] font-black leading-tight text-[#f5efe3] sm:text-[36px]">
              Drops de donjon
            </h1>
            <DofusDungeonCatalogue />
          </div>
        ) : isLoading ? (
          <p role="status" className="py-16 text-center text-[12px] text-[#a89b86]">
            Chargement de la fiche du donjon…
          </p>
        ) : isError ? (
          <div
            className="rounded-xl border px-6 py-12 text-center"
            style={{ backgroundColor: "#14100a", borderColor: "#2a2216" }}
          >
            <h1 className="text-lg font-black text-[#f5efe3]">Donjons indisponibles</h1>
            <p className="mt-2 text-[12px] text-[#a89b86]">
              Impossible de charger les données des donjons.
            </p>
            <button
              type="button"
              onClick={backToCatalogue}
              className="mt-4 h-9 rounded-md bg-[#e8a020] px-4 text-[11px] font-black text-[#1a1206]"
            >
              Retour aux donjons
            </button>
          </div>
        ) : selectedDungeon && simulation ? (
          isSimulation ? (
            <DungeonSimulation
              dungeon={selectedDungeon}
              settings={settings}
              simulation={simulation}
              effectivePp={effectivePp}
              onSettingsChange={setSettings}
              onBack={backToCatalogue}
            />
          ) : (
            <DungeonFiche
              dungeon={selectedDungeon}
              onBack={backToCatalogue}
              onSimulate={openSimulation}
            />
          )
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
        )}
      </div>
    </main>
  );
}