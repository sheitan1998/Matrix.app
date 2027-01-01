// Constructeurs compacts des snapshots « succès », « challenges » et « havre-sac » Dofus
// (scripts/seed-dofus-snapshots.mjs). Les clés courtes limitent le poids des JSON ;
// src/lib/dofusProgression.js les réhydrate côté navigateur.
import { dofusSlug } from "./dofusSnapshotBuilders.js";

const fr = (value) => value?.fr || value?.en || "";
const number = (value) => Number(value) || 0;

const rewardNames = (list) => (list || []).map((entry) => fr(entry?.name) || fr(entry?.nameMale)).filter(Boolean);

/** Récompenses d'un succès : ratios d'XP/kamas, titres, ornements, objets (nom, quantité). */
export function buildAchievementRewards(rewards) {
  const total = { xp: 0, kamas: 0, guild: 0, emotes: 0, spells: 0, titles: [], ornaments: [], items: [] };
  for (const reward of rewards || []) {
    if (!reward) continue;
    total.xp += number(reward.experienceRatio);
    total.kamas += number(reward.kamasRatio);
    total.guild += number(reward.guildPoints);
    total.emotes += (reward.emotesReward || []).length;
    total.spells += (reward.spellsReward || []).length;
    total.titles.push(...rewardNames(reward.titles));
    total.ornaments.push(...rewardNames(reward.ornaments));
    (reward.items || []).forEach((item, index) => {
      const name = fr(item?.name);
      if (name) total.items.push([name, number(reward.itemsQuantityReward?.[index]) || 1]);
    });
  }
  const compact = {};
  if (total.xp) compact.x = Math.round(total.xp * 1000) / 1000;
  if (total.kamas) compact.k = Math.round(total.kamas * 1000) / 1000;
  if (total.guild) compact.g = total.guild;
  if (total.emotes) compact.e = total.emotes;
  if (total.spells) compact.s = total.spells;
  if (total.titles.length) compact.t = [...new Set(total.titles)];
  if (total.ornaments.length) compact.o = [...new Set(total.ornaments)];
  if (total.items.length) compact.i = total.items;
  return Object.keys(compact).length ? compact : undefined;
}

export function buildSnapshotAchievement(row) {
  const name = fr(row?.name);
  if (!row || !name || !Number.isInteger(Number(row.id))) return null;
  const record = {
    i: Number(row.id),
    c: number(row.categoryId),
    n: name,
    d: fr(row.description),
    p: number(row.points),
    l: number(row.level),
    g: number(row.iconId),
  };
  const rewards = buildAchievementRewards(row.rewards);
  if (rewards) record.r = rewards;
  return record;
}

export const buildSnapshotAchievementCategory = (row) => ({
  i: Number(row.id),
  p: number(row.parentId),
  n: fr(row.name) || `Catégorie ${row.id}`,
  o: number(row.order),
});

export function buildSnapshotChallenge(row, monsterNames = {}) {
  const name = fr(row?.name);
  if (!row || !name || !Number.isInteger(Number(row.id))) return null;
  const target = number(row.targetMonsterId);
  const record = {
    i: Number(row.id),
    n: name,
    d: fr(row.description),
    c: number(row.categoryId),
    g: number(row.iconId) || Number(row.id),
    a: row.activationCriterion || "",
    k: row.completionCriterion || "",
  };
  if (target) {
    record.m = target;
    if (monsterNames[target]) record.mn = monsterNames[target];
  }
  if ((row.incompatibleChallenges || []).length) record.x = row.incompatibleChallenges.map(Number);
  return record;
}

/**
 * Thèmes de Havre-Sac enrichis : la popoche (objet DofusDB de type 218) fournit l'icône, la description
 * et le lien vers la fiche objet ; les meubles (havenbag-furnitures) fournissent les statistiques de décor.
 */
export function buildSnapshotHavenbag(themes, popoches, furnitures) {
  const popocheByName = new Map();
  for (const item of popoches) {
    const name = fr(item.name).replace(/^Popoche de Havre-Sac\s*/i, "").trim();
    if (name) popocheByName.set(dofusSlug(name), item);
  }
  const statsByTheme = new Map();
  for (const furniture of furnitures) {
    const stats = statsByTheme.get(furniture.themeId) || { total: 0, models: new Set(), blocking: 0, stackable: 0, interactive: 0 };
    stats.total += 1;
    stats.models.add(furniture.gfxId);
    if (furniture.blocksMovement) stats.blocking += 1;
    if (furniture.isStackable) stats.stackable += 1;
    if (number(furniture.skillId) > 0) stats.interactive += 1;
    statsByTheme.set(furniture.themeId, stats);
  }

  const base = themes.map((theme) => {
    const name = fr(theme.name) || `Thème ${theme.id}`;
    const popoche = popocheByName.get(dofusSlug(name));
    const stats = statsByTheme.get(theme.id);
    const slug = `${dofusSlug(name)}-${theme.id}`;
    const entry = { i: theme.id, n: name, s: slug, m: theme.mapId || 0 };
    const extra = {};
    if (popoche) {
      const img = popoche.img || `https://api.dofusdb.fr/img/items/${popoche.iconId}.png`;
      extra.description = fr(popoche.description);
      extra.gallery = [img];
      extra.popoche = { id: popoche.id, name: fr(popoche.name), slug: `${dofusSlug(fr(popoche.name))}-${popoche.id}`, level: number(popoche.level), img };
    }
    if (stats) {
      extra.stats = { total: stats.total, models: stats.models.size, blocking: stats.blocking, stackable: stats.stackable, interactive: stats.interactive };
    }
    return { entry, extra, family: dofusSlug(name).split("-")[0] };
  });

  // Variantes : thèmes d'une même famille (« Almanax … », « Stade … »).
  const families = new Map();
  for (const { entry, family } of base) families.set(family, [...(families.get(family) || []), entry]);
  return base.map(({ entry, extra, family }) => {
    const siblings = (families.get(family) || []).filter((other) => other.i !== entry.i);
    if (siblings.length) extra.variants = siblings.map((sibling) => ({ i: sibling.i, n: sibling.n, s: sibling.s }));
    return Object.keys(extra).length ? { ...entry, e: extra } : entry;
  });
}
