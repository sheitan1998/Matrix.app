// Copie client de base44/shared/caseLogic.ts (raretés, pools, taux). Garder les deux alignés.

export const CASE_RARITIES = ["common", "rare", "epic", "legendary", "mythic"];

export const RARITY_META = {
  common: { label: "Commun", color: "#eef0f8", glow: "rgba(238,240,248,0.35)" },
  rare: { label: "Rare", color: "#1677ff", glow: "rgba(22,119,255,0.5)" },
  epic: { label: "Épique", color: "#b416f5", glow: "rgba(180,22,245,0.5)" },
  legendary: { label: "Légendaire", color: "#ffc400", glow: "rgba(255,196,0,0.5)" },
  mythic: { label: "Mythique", color: "#f5153b", glow: "rgba(245,21,59,0.55)" },
};

export const rarityIndex = (rarity) => CASE_RARITIES.indexOf(rarity);
export const rarityLabel = (rarity) => RARITY_META[rarity]?.label || rarity;

export function getCasePool(caseRarity, rewards) {
  const max = rarityIndex(caseRarity);
  if (max < 0) return [];
  return rewards.filter((r) => {
    const idx = rarityIndex(r.rarity);
    return r.is_active !== false && idx >= 0 && idx <= max && Number.isFinite(r.weight) && r.weight > 0;
  });
}

export function computeRates(pool) {
  const total = pool.reduce((s, r) => s + r.weight, 0);
  return pool.map((r) => ({ ...r, percent: total > 0 ? (r.weight / total) * 100 : 0 }));
}

export function validateWeights(weights) {
  let total = 0;
  for (const w of weights) {
    const n = Number(w);
    if (!Number.isFinite(n) || n < 0) return { valid: false, total, error: "Taux invalide (nombre positif requis)." };
    total += n;
  }
  if (total <= 0) return { valid: false, total, error: "Le total des taux doit être supérieur à 0." };
  return { valid: true, total };
}

export function getOpenBlockReason(count, isOpening) {
  if (isOpening) return "Ouverture en cours...";
  if (!(count > 0)) return "Aucune caisse en stock";
  return null;
}
