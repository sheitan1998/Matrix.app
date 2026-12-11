export function getBossRarestDrop(simulation) {
  const bossRoom = (simulation?.roomBreakdowns || []).find((room) => room.isBossRoom);
  const items = bossRoom?.items || [];
  if (!items.length) return null;

  const eligible = items.filter((item) => item.affectedByPp !== false);
  const pool = eligible.length ? eligible : items;

  return [...pool].sort(
    (left, right) => Number(left.baseRatePercent) - Number(right.baseRatePercent)
  )[0] || null;
}

export function getDungeonResourceCount(dungeon) {
  return new Set(
    (dungeon?.rooms || []).flatMap((room) =>
      (room.drops || []).map((drop) => drop.itemId)
    )
  ).size;
}