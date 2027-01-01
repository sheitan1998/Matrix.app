// Budget mensuel d'appels sortants Fortnite (Epic / fortnite.fyi) : coupe-circuit à 1 800 crédits,
// très en dessous du plafond de 2 000 crédits/mois alloué à la section Maps.
export const MONTHLY_CREDIT_LIMIT = 1800;

// Fraîcheur des données (lazy refresh) : aucune requête tant qu'une fiche n'est pas ouverte après ce délai.
export const LIVE_TTL_MS = 48 * 3600_000;
export const STATIC_TTL_MS = 30 * 86_400_000;

export class QuotaExceededError extends Error {
  status = 429;
  constructor(message = 'Quota mensuel Fortnite atteint : données en cache uniquement.') { super(message); }
}

export const monthKey = (time: number) => new Date(time).toISOString().slice(0, 7);

type Usage = { month: string; used: number };

export function createCreditMeter({ limit = MONTHLY_CREDIT_LIMIT, now = () => Date.now() } = {}) {
  let usage: Usage = { month: monthKey(now()), used: 0 };
  let onChange: ((usage: Usage) => void) | null = null;

  const roll = () => {
    const month = monthKey(now());
    if (usage.month !== month) usage = { month, used: 0 };
  };

  return {
    /** Réconcilie avec le compteur persisté : on garde toujours la valeur la plus haute du mois courant. */
    hydrate(stored?: Partial<Usage> | null) {
      roll();
      if (stored?.month === usage.month && Number(stored.used) > usage.used) usage.used = Number(stored.used);
    },
    onChange(callback: (usage: Usage) => void) { onChange = callback; },
    isBlocked() { roll(); return usage.used >= limit; },
    /** Consomme des crédits avant un appel sortant ; lève QuotaExceededError une fois le plafond atteint. */
    charge(credits = 1) {
      roll();
      if (usage.used >= limit) throw new QuotaExceededError();
      usage.used += credits;
      onChange?.({ ...usage });
    },
    snapshot() { roll(); return { ...usage, limit }; },
  };
}

export const creditMeter = createCreditMeter();
