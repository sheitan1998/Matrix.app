const clamp = (value, min, max) => Math.min(max, Math.max(min, Number(value) || 0));

export function getEffectiveProspection(settings) {
  if (!settings?.perCharacterPpEnabled) {
    return Math.max(0, Number(settings?.prospecting) || 0);
  }
  const count = clamp(settings?.playersCount, 1, 8);
  return (settings?.members || [])
    .slice(0, count)
    .reduce((total, member) => total + Math.max(0, Number(member?.pp) || 0), 0);
}

export function getDropAggregates(dungeon) {
  const map = new Map();
  for (const currentRoom of dungeon?.rooms || []) {
    for (const currentDrop of currentRoom.drops || []) {
      const key = currentDrop.itemId || currentDrop.name;
      let aggregate = map.get(key);
      if (!aggregate) {
        aggregate = {
          ...currentDrop,
          key,
          rooms: [],
          baseRates: [],
          totalAvg: 0,
        };
        map.set(key, aggregate);
      }
      aggregate.rooms.push({
        ...currentDrop,
        roomName: currentRoom.name,
        isBossRoom: currentRoom.isBossRoom,
      });
      aggregate.baseRates.push(Number(currentDrop.baseRatePercent) || 0);
      aggregate.totalAvg += Number(currentDrop.avgPerRoom) || 0;
      if (currentDrop.rarity === "Légendaire") aggregate.rarity = "Légendaire";
      if (currentDrop.affectedByPp === false) aggregate.affectedByPp = false;
    }
  }
  return [...map.values()];
}

export function getBossRarestDrop(dungeon) {
  const bossRoom = (dungeon?.rooms || []).find((currentRoom) => currentRoom.isBossRoom);
  if (!bossRoom) return null;
  const aggregates = getDropAggregates({ ...dungeon, rooms: [bossRoom] });
  const eligible = aggregates.filter((aggregate) => aggregate.affectedByPp !== false);
  const pool = eligible.length ? eligible : aggregates;
  return (
    [...pool].sort(
      (left, right) => Math.min(...left.baseRates) - Math.min(...right.baseRates)
    )[0] || null
  );
}

export function getAdjustedRate(drop, settings, effectivePp) {
  const base = Number(drop?.baseRatePercent) || 0;
  if (base <= 0) return 0;
  const affected = drop?.affectedByPp !== false;
  let multiplier = affected
    ? Math.min(2.5, Math.max(0, Number(effectivePp) || 0) / 100)
    : 1;
  if (affected && settings?.ankamaShieldBonus) {
    multiplier = Math.min(2.5, multiplier * 1.05);
  }
  const challenge = 1 + Math.max(0, Number(settings?.challengePercent) || 0) / 100;
  const anomaly = 1 + Math.max(0, Number(settings?.anomalyPercent) || 0) / 100;
  return Math.min(100, base * multiplier * challenge * anomaly);
}

export function getDropChance(aggregate, settings, effectivePp) {
  const runs = Math.max(1, Math.floor(Number(settings?.runs) || 1));
  let miss = 1;
  for (const currentDrop of aggregate?.rooms || []) {
    const rate = getAdjustedRate(currentDrop, settings, effectivePp) / 100;
    const rolls = Math.max(1, Number(currentDrop.avgPerRoom) || 0) * runs;
    miss *= Math.pow(1 - rate, rolls);
  }
  return Math.max(0, Math.min(100, (1 - miss) * 100));
}

export function getDropQuantity(aggregate, runs) {
  return (
    (Number(aggregate?.totalAvg) || 0) *
    Math.max(1, Math.floor(Number(runs) || 1))
  );
}

export function getExpectedResources(dungeon, settings) {
  const runs = Math.max(1, Math.floor(Number(settings?.runs) || 1));
  const perRun = (dungeon?.rooms || []).reduce(
    (roomTotal, currentRoom) =>
      roomTotal +
      (currentRoom.drops || []).reduce(
        (dropTotal, currentDrop) => dropTotal + (Number(currentDrop.avgPerRoom) || 0),
        0
      ),
    0
  );
  return perRun * runs;
}

export function formatRateRange(values) {
  const numbers = (values || []).map(Number).filter(Number.isFinite);
  if (!numbers.length) return "0 %";
  const min = Math.floor(Math.min(...numbers));
  const max = Math.ceil(Math.max(...numbers));
  return `${min} - ${max} %`;
}

export function formatPercent(value, digits = 1) {
  const number = Number(value) || 0;
  if (number >= 99.9) return "> 99,9 %";
  if (number > 0 && number < 0.1) return "< 0,1 %";
  if (number <= 0) return "0 %";
  return `${number.toLocaleString("fr-FR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: digits,
  })} %`;
}

export function formatQuantity(value) {
  const number = Number(value) || 0;
  if (number > 0 && number < 0.01) return "< 0,01";
  return number.toLocaleString("fr-FR", { maximumFractionDigits: 2 });
}

export function formatNumber(value, digits = 1) {
  return (Number(value) || 0).toLocaleString("fr-FR", {
    maximumFractionDigits: digits,
  });
}