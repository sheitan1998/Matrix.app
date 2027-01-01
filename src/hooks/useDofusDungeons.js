import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import useDofusSnapshot from "@/lib/dofusSnapshot";
import { base44 } from "@/api/base44Client";

const readItems = (value) => (Array.isArray(value) ? value : value?.items || []);

async function loadDungeons() {
  let page = await base44.entities.DofusDungeon.list({ limit: 50 });
  const records = [...readItems(page)];

  while (!Array.isArray(page) && page?.has_more && page?.next_cursor) {
    page = await base44.entities.DofusDungeon.list({
      limit: 50,
      cursor: page.next_cursor,
    });
    records.push(...readItems(page));
  }

  return sortDungeons(records.map(mapDungeonRecord));
}

export const sortDungeons = (list) =>
  [...list].sort((left, right) => left.level - right.level || left.name.localeCompare(right.name, "fr"));

export function mapDungeonRecord(record) {
  return ({
      id: record.slug,
      slug: record.slug,
      dungeonId: record.dungeon_id,
      name: record.name,
      boss: record.boss_name,
      bossName: record.boss_name,
      image: record.boss_image_url,
      monsterId: record.boss_id,
      level: Number(record.optimal_level) || Number(record.min_level) || 0,
      minLevel: Number(record.min_level) || 0,
      levelBracket: record.level_bracket,
      zone: record.subarea_name,
      monsterIds: record.monster_ids || [],
      bossDrops: record.boss_drops || [],
      isExpedition: Boolean(record.is_expedition),
      isLegacy: Boolean(record.is_legacy),
      hasDropData: Boolean(record.has_drop_data || record.is_legacy || (record.boss_drops || []).length),
      source: record.source,
  });
}

/** Catalogue instantané : snapshot statique d'abord, entité Base44 en arrière-plan. */
export function useDofusDungeonCatalogue() {
  const snapshot = useDofusSnapshot("dungeons");
  const live = useQuery({
    queryKey: ["dofus-dungeons"],
    queryFn: loadDungeons,
    staleTime: 30 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
  const fromSnapshot = useMemo(
    () => (snapshot.data?.items ? sortDungeons(snapshot.data.items.map(mapDungeonRecord)) : null),
    [snapshot.data],
  );
  const data = live.data || fromSnapshot || [];
  return {
    data,
    isPending: !live.data && !fromSnapshot && !snapshot.isError && !live.isError,
    isError: !data.length && snapshot.isError && live.isError,
    isRefreshing: live.isFetching || snapshot.isRefreshing,
  };
}

export default function useDofusDungeons() {
  return useQuery({
    queryKey: ["dofus-dungeons"],
    queryFn: loadDungeons,
    staleTime: 30 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
}