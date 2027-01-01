// Expansion et décodage des snapshots Succès / Challenges Dofus (voir dofusProgressionBuilders.js).
import { normalizeText } from "./dofusCatalogue.js";

const DOFUSDB_IMG = "https://api.dofusdb.fr/img";

export const CHALLENGE_CATEGORIES = {
  1: "Général",
  3: "Boss et groupes",
  4: "Événements",
  9: "Monstres spéciaux",
  11: "Compagnons",
  12: "Contamination",
  17: "Solo",
};

export const challengeCategoryLabel = (id) => CHALLENGE_CATEGORIES[id] || `Catégorie ${id}`;

/** « GN<4 » dans le critère d'activation : le challenge s'active pour moins de 4 joueurs (donc 3 maximum). */
export function challengeMaxPlayers(activation = "") {
  const match = /GN<(\d+)/.exec(activation);
  return match ? Number(match[1]) - 1 : null;
}

/** « ST<8 » dans le critère de réussite : limite de tours. */
export function challengeTurnLimit(completion = "") {
  const match = /ST<(\d+)/.exec(completion);
  return match ? Number(match[1]) : null;
}

export function expandChallenge(raw, byId = new Map()) {
  if (!raw) return null;
  const turns = challengeTurnLimit(raw.k);
  const monster = raw.mn || "";
  const description = (raw.d || "").replaceAll("{0}", monster || "le monstre ciblé").replaceAll("{1}", turns ? String(turns) : "N");
  return {
    id: raw.i,
    name: raw.n,
    description,
    categoryId: raw.c,
    category: challengeCategoryLabel(raw.c),
    img: `${DOFUSDB_IMG}/challenges/${raw.i}.png`,
    maxPlayers: challengeMaxPlayers(raw.a),
    turnLimit: turns,
    monsterId: raw.m || null,
    monster: monster || null,
    incompatible: (raw.x || []).map((id) => ({ id, name: byId.get(id)?.n || `Challenge n° ${id}` })),
  };
}

export const expandAchievement = (raw) =>
  raw
    ? {
        id: raw.i,
        categoryId: raw.c,
        name: raw.n,
        description: raw.d || "",
        points: raw.p,
        level: raw.l,
        img: `${DOFUSDB_IMG}/achievements/${raw.g}.png`,
        rewards: raw.r || null,
      }
    : null;

/** Résume les récompenses compactes (x, k, g, e, s, t, o, i) en libellés lisibles. */
export function achievementRewardLabels(rewards) {
  if (!rewards) return [];
  const labels = [];
  if (rewards.x) labels.push(`Expérience ×${rewards.x}`);
  if (rewards.k) labels.push(`Kamas ×${rewards.k}`);
  if (rewards.g) labels.push(`${rewards.g} points de guilde`);
  if (rewards.e) labels.push(`${rewards.e} émote(s)`);
  if (rewards.s) labels.push(`${rewards.s} sort(s)`);
  for (const title of rewards.t || []) labels.push(`Titre : ${title}`);
  for (const ornament of rewards.o || []) labels.push(`Ornement : ${ornament}`);
  for (const [name, quantity] of rewards.i || []) labels.push(quantity > 1 ? `${quantity} × ${name}` : name);
  return labels;
}

/** Catégories racines (onglets) + sous-catégories, triées selon l'ordre du jeu. */
export function buildAchievementTree(categories = []) {
  const sorted = [...categories].sort((a, b) => a.o - b.o || a.i - b.i);
  const children = new Map();
  for (const category of sorted) {
    if (!category.p) continue;
    if (!children.has(category.p)) children.set(category.p, []);
    children.get(category.p).push(category);
  }
  const descendants = (id) => {
    const ids = [id];
    for (const child of children.get(id) || []) ids.push(...descendants(child.i));
    return ids;
  };
  const roots = sorted.filter((category) => !category.p).map((root) => ({ ...root, children: children.get(root.i) || [], ids: descendants(root.i) }));
  return { roots, descendants };
}

export const matchesSearch = (haystack, query) => !query || normalizeText(haystack).includes(query);
