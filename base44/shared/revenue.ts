// Estimation INDICATIVE et NON OFFICIELLE des revenus d'une île Fortnite (Creator Engagement Payout).
// Epic ne publie ni barème ni revenus par île : ces bornes sont des hypothèses, pas des chiffres Epic.
//
// Formule (USD, par jour) :
//   heuresParJour = minutesJournalières / 60            (base « temps de jeu », si disponible)
//                 = pic CCU × 24 × [0,30 ; 0,60]         (repli « CCU » : CCU moyen ≈ 30–60 % du pic)
//   facteurRétention = clamp(0,8 + D7 / 50, 0,8, 1,3)   (D7 en %, 1 si D7 inconnu)
//   min = heuresParJour/1000 × 4  $ × facteurRétention
//   max = heuresParJour/1000 × 12 $ × facteurRétention
//   moyenne = (min + max) / 2 ; mensuel = journalier × 30
// Les favoris ne modifient pas le calcul (ils ne pilotent pas le paiement à l'engagement).
export const REVENUE_RATE_PER_1000_HOURS = { min: 4, max: 12 } as const;
export const REVENUE_CCU_AVERAGE_RATIO = { min: 0.3, max: 0.6 } as const;
export const REVENUE_DISCLAIMER = 'Estimation indicative non officielle';

export type RevenueMetrics = {
  minutesPerDay?: number | null;
  peakCCU?: number | null;
  retentionD7?: number | null;
  earnsPayout?: boolean | null;
};
export type RevenueRange = { min: number; max: number; average: number };
export type RevenueEstimate = {
  currency: 'USD';
  basis: 'playtime' | 'ccu';
  daily: RevenueRange;
  monthly: RevenueRange;
  retentionFactor: number;
  disclaimer: string;
};

const positive = (value: unknown) => (value != null && value !== '' && Number.isFinite(Number(value)) && Number(value) > 0 ? Number(value) : null);
const money = (value: number) => Math.round(value * 100) / 100;
const range = (min: number, max: number): RevenueRange => ({ min: money(min), max: money(max), average: money((min + max) / 2) });

/** Renvoie null quand les métriques sont insuffisantes ou que l'île n'est pas monétisée : jamais de faux chiffre. */
export function estimateIslandRevenue(metrics: RevenueMetrics | null | undefined): RevenueEstimate | null {
  if (!metrics || metrics.earnsPayout === false) return null;
  const minutes = positive(metrics.minutesPerDay);
  const peak = positive(metrics.peakCCU);
  if (minutes == null && peak == null) return null;

  const retention = Number(metrics.retentionD7);
  const retentionFactor = Number.isFinite(retention) && metrics.retentionD7 != null
    ? Math.min(1.3, Math.max(0.8, 0.8 + retention / 50))
    : 1;
  const hours = minutes != null
    ? { min: minutes / 60, max: minutes / 60 }
    : { min: peak! * 24 * REVENUE_CCU_AVERAGE_RATIO.min, max: peak! * 24 * REVENUE_CCU_AVERAGE_RATIO.max };

  const dailyMin = (hours.min / 1000) * REVENUE_RATE_PER_1000_HOURS.min * retentionFactor;
  const dailyMax = (hours.max / 1000) * REVENUE_RATE_PER_1000_HOURS.max * retentionFactor;
  return {
    currency: 'USD',
    basis: minutes != null ? 'playtime' : 'ccu',
    daily: range(dailyMin, dailyMax),
    monthly: range(dailyMin * 30, dailyMax * 30),
    retentionFactor: Math.round(retentionFactor * 100) / 100,
    disclaimer: REVENUE_DISCLAIMER,
  };
}
