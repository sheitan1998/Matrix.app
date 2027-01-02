// Logique pure des caisses (raretés, pools, tirage pondéré, règles d'ouverture).
// Copie client alignée : src/lib/caseLogic.js. Garder les deux synchronisées.

export const CASE_RARITIES = ['common', 'rare', 'epic', 'legendary', 'mythic'] as const;
export type CaseRarity = typeof CASE_RARITIES[number];

export const RARITY_LABELS: Record<CaseRarity, string> = {
  common: 'Commun',
  rare: 'Rare',
  epic: 'Épique',
  legendary: 'Légendaire',
  mythic: 'Mythique',
};

export interface CaseRewardLike {
  id?: string;
  name?: string;
  rarity: string;
  weight: number;
  is_active?: boolean;
}

export function rarityIndex(rarity: unknown): number {
  return CASE_RARITIES.indexOf(rarity as CaseRarity);
}

export function isValidRarity(rarity: unknown): rarity is CaseRarity {
  return rarityIndex(rarity) >= 0;
}

/** Récompenses actives tirables par une caisse : rareté <= rareté de la caisse (jamais au-dessus). */
export function getCasePool<T extends CaseRewardLike>(caseRarity: string, rewards: T[]): T[] {
  const max = rarityIndex(caseRarity);
  if (max < 0) return [];
  return rewards.filter((r) => {
    const idx = rarityIndex(r.rarity);
    return r.is_active !== false && idx >= 0 && idx <= max && Number.isFinite(r.weight) && r.weight > 0;
  });
}

/** Taux de drop (%) normalisés sur le pool. */
export function computeRates<T extends CaseRewardLike>(pool: T[]): Array<T & { percent: number }> {
  const total = pool.reduce((s, r) => s + r.weight, 0);
  return pool.map((r) => ({ ...r, percent: total > 0 ? (r.weight / total) * 100 : 0 }));
}

/** Validation des poids saisis en admin (total > 0, aucune valeur négative ou non numérique). */
export function validateWeights(weights: unknown[]): { valid: boolean; total: number; error?: string } {
  let total = 0;
  for (const w of weights) {
    const n = Number(w);
    if (!Number.isFinite(n) || n < 0) return { valid: false, total, error: 'Taux invalide (nombre positif requis).' };
    total += n;
  }
  if (total <= 0) return { valid: false, total, error: 'Le total des taux doit être supérieur à 0.' };
  return { valid: true, total };
}

/** Tirage pondéré ; `random` est injectable pour les tests (valeur dans [0, 1)). */
export function weightedDraw<T extends { weight: number }>(pool: T[], random: () => number = Math.random): T | null {
  const total = pool.reduce((s, r) => s + (r.weight > 0 ? r.weight : 0), 0);
  if (pool.length === 0 || total <= 0) return null;
  let roll = random() * total;
  for (const r of pool) {
    if (r.weight <= 0) continue;
    roll -= r.weight;
    if (roll < 0) return r;
  }
  return pool[pool.length - 1];
}

/** Règle d'ouverture unique (même logique côté UI et serveur). */
export function getOpenBlockReason(count: number, isOpening: boolean): string | null {
  if (isOpening) return 'Ouverture en cours...';
  if (!(count > 0)) return 'Aucune caisse en stock';
  return null;
}
