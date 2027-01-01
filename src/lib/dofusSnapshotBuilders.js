// Constructeurs des enregistrements compacts des snapshots Dofus (scripts/seed-dofus-snapshots.mjs).
// Les clés courtes limitent le poids des JSON servis au navigateur ; src/lib/dofusCatalogue.js les réhydrate.

export function dofusSlug(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const number = (value) => Number(value) || 0;

// Grade : [niveau, PV, PA, PM, résistances neutre/terre/feu/eau/air (%), esquive PA, esquive PM, XP]
const compactGrade = (grade) => [
  number(grade.level),
  number(grade.lifePoints),
  number(grade.actionPoints),
  number(grade.movementPoints),
  number(grade.reductionNeutral),
  number(grade.reductionEarth),
  number(grade.reductionFire),
  number(grade.reductionWater),
  number(grade.reductionAir),
  number(grade.paLostDodge),
  number(grade.mpLostDodge),
  number(grade.xp),
];

export function buildSnapshotMonster(row) {
  const name = row?.name?.fr;
  const grades = (row?.grades || []).map(compactGrade);
  if (!row?.id || !name || !grades.length || row.hideInBestiary) return null;
  const levels = grades.map((grade) => grade[0]).filter(Boolean);
  return {
    i: row.id,
    n: name,
    s: `${dofusSlug(name)}-${row.id}`,
    l: [Math.min(...levels), Math.max(...levels)],
    r: row.race || 0,
    z: row.subareas || [],
    f: (row.isBoss ? 1 : 0) | (row.isMiniBoss ? 2 : 0) | (row.isQuestMonster ? 4 : 0),
    a: (row.achievements || []).length,
    im: row.gfxId || 0,
    g: grades,
  };
}

export function buildSnapshotSet(row) {
  const name = row.name?.fr || `Panoplie ${row.id}`;
  return {
    i: row.id,
    n: name,
    s: `${dofusSlug(name)}-${row.id}`,
    l: number(row.level),
    m: (row.items || [])
      .filter((item) => item && typeof item === "object")
      .map((item) => [item.id, item.name?.fr || `Objet ${item.id}`, number(item.level), number(item.typeId), number(item.iconId), dofusSlug(item.name?.fr)]),
    b: (row.effects || []).map((effects) => effects.map((effect) => [number(effect.from), number(effect.to), number(effect.effectId), number(effect.category)])),
  };
}
