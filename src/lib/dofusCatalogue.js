// Réhydratation des enregistrements compacts des snapshots + URLs canoniques des fiches Dofus.
import { parseDofusItemId } from "./dofusItemUrl.js";

export const MONSTER_BASE = "/dofus/monstres";
export const SET_BASE = "/dofus/panoplies";
export const HAVENBAG_BASE = "/dofus/havresac";

export const monsterPath = (monster) => (monster?.slug ? `${MONSTER_BASE}/${monster.slug}` : null);
export const monsterPathById = (id, name = "") => {
  const numeric = Number(id);
  if (!Number.isSafeInteger(numeric) || numeric <= 0) return null;
  const slug = String(name || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${MONSTER_BASE}/${slug ? `${slug}-` : ""}${numeric}`;
};
export const setPath = (set) => (set?.slug ? `${SET_BASE}/${set.slug}` : null);
export const havenbagPath = (theme) => (theme?.slug ? `${HAVENBAG_BASE}/${theme.slug}` : null);
export const idFromSlug = parseDofusItemId;

export const ELEMENTS = [
  { key: "neutral", label: "Neutre", color: "text-zinc-300" },
  { key: "earth", label: "Terre", color: "text-amber-500" },
  { key: "fire", label: "Feu", color: "text-red-400" },
  { key: "water", label: "Eau", color: "text-sky-400" },
  { key: "air", label: "Air", color: "text-emerald-400" },
];

export const monsterImage = (gfxId) => (gfxId ? `https://api.dofusdb.fr/img/monsters/${gfxId}.png` : null);
export const itemImage = (iconId) => (iconId ? `https://api.dofusdb.fr/img/items/${iconId}.png` : null);

export function expandMonster(raw, dictionaries = {}) {
  if (!raw) return null;
  const flags = raw.f || 0;
  return {
    id: raw.i,
    name: raw.n,
    slug: raw.s,
    minLevel: raw.l?.[0] || 0,
    maxLevel: raw.l?.[1] || 0,
    raceId: raw.r || 0,
    family: dictionaries.races?.[raw.r] || "",
    zones: (raw.z || []).map((id) => ({ id, name: dictionaries.subareas?.[id] || `Zone ${id}` })),
    isBoss: Boolean(flags & 1),
    isMiniBoss: Boolean(flags & 2),
    isQuestMonster: Boolean(flags & 4),
    achievementCount: raw.a || 0,
    img: monsterImage(raw.im),
    grades: (raw.g || []).map((grade, index) => ({
      grade: index + 1,
      level: grade[0],
      life: grade[1],
      ap: grade[2],
      mp: grade[3],
      resistances: { neutral: grade[4], earth: grade[5], fire: grade[6], water: grade[7], air: grade[8] },
      apDodge: grade[9],
      mpDodge: grade[10],
      xp: grade[11],
    })),
  };
}

export const monsterTypeLabel = (monster) =>
  monster.isBoss ? "Boss" : monster.isMiniBoss ? "Archimonstre" : monster.isQuestMonster ? "Monstre de quête" : "Monstre";

export function expandSet(raw, types = {}) {
  if (!raw) return null;
  const members = (raw.m || []).map(([id, name, level, typeId, iconId, slug]) => ({
    id,
    name,
    level,
    typeId,
    type: types[typeId] || "Équipement",
    img: itemImage(iconId),
    slug,
    path: slug ? `/dofus/items/${slug}-${id}` : null,
  }));
  return {
    id: raw.i,
    name: raw.n,
    slug: raw.s,
    level: raw.l || Math.max(0, ...members.map((member) => member.level)),
    minItemLevel: members.length ? Math.min(...members.map((member) => member.level)) : 0,
    members,
    img: members[0]?.img || null,
    bonuses: (raw.b || []).map((effects) => effects.map(([from, to, effectId, category]) => ({ from, to, effectId, category }))),
  };
}

export const expandHavenbagTheme = (raw) =>
  raw ? { id: raw.i, name: raw.n, slug: raw.s, mapId: raw.m || 0, ...(raw.e || {}) } : null;

export const normalizeText = (value) =>
  String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

/** Retrouve un enregistrement compact par identifiant final du slug (« larve-bleue-31 » ou « 31 »). */
export function findBySlug(list, slug) {
  const id = idFromSlug(slug);
  return id ? (list || []).find((entry) => entry.i === id) || null : null;
}
