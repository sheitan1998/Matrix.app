// Cache « stale-while-revalidate » par instance : réponse immédiate depuis le cache (même périmé),
// rafraîchissement en arrière-plan, requêtes concurrentes coalescées, retry avec backoff
// et cache négatif court pour les identifiants introuvables.
export class EntityNotFoundError extends Error {
  status = 404;
  constructor(message = 'Fiche introuvable.') { super(message); }
}

type Entry = { value?: unknown; error?: Error; freshUntil: number; staleUntil: number };

export function createEntityCache({ maxEntries = 500, now = () => Date.now(), sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms)) } = {}) {
  const entries = new Map<string, Entry>();
  const pending = new Map<string, Promise<unknown>>();

  const remember = (key: string, entry: Entry) => {
    entries.delete(key);
    entries.set(key, entry);
    while (entries.size > maxEntries) entries.delete(entries.keys().next().value as string);
  };

  async function withRetry<T>(load: () => Promise<T>, retries: number, baseDelayMs: number): Promise<T> {
    let attempt = 0;
    for (;;) {
      try {
        return await load();
      } catch (error) {
        const status = Number((error as any)?.status || 0);
        if (error instanceof EntityNotFoundError || status === 404 || status === 400 || attempt >= retries) throw error;
        attempt += 1;
        await sleep(baseDelayMs * 2 ** (attempt - 1));
      }
    }
  }

  function refresh<T>(key: string, load: () => Promise<T>, ttlMs: number, staleMs: number, retries: number, negativeTtlMs: number) {
    const running = pending.get(key);
    if (running) return running as Promise<T>;
    const operation = withRetry(load, retries, 250)
      .then(value => {
        remember(key, { value, freshUntil: now() + ttlMs, staleUntil: now() + ttlMs + staleMs });
        return value;
      })
      .catch(error => {
        if (error instanceof EntityNotFoundError) {
          remember(key, { error, freshUntil: now() + negativeTtlMs, staleUntil: now() + negativeTtlMs });
        }
        throw error;
      })
      .finally(() => pending.delete(key));
    pending.set(key, operation);
    return operation;
  }

  /**
   * Renvoie `{ value, state }` où state vaut HIT, STALE (rafraîchissement lancé) ou MISS.
   * Une source en erreur n'écrase jamais une valeur périmée encore servable.
   */
  async function read<T>(key: string, load: () => Promise<T>, { ttlMs = 3_600_000, staleMs = 86_400_000, retries = 2, negativeTtlMs = 120_000, waitUntil = (promise: Promise<unknown>) => promise.catch(() => {}) } = {}) {
    const entry = entries.get(key);
    const time = now();
    if (entry && time < entry.freshUntil) {
      if (entry.error) throw entry.error;
      return { value: entry.value as T, state: 'HIT' as const };
    }
    if (entry && !entry.error && time < entry.staleUntil) {
      waitUntil(refresh(key, load, ttlMs, staleMs, retries, negativeTtlMs));
      return { value: entry.value as T, state: 'STALE' as const };
    }
    return { value: await refresh(key, load, ttlMs, staleMs, retries, negativeTtlMs), state: 'MISS' as const };
  }

  /** Dernière valeur connue, même périmée (0 appel) ; undefined si absente. */
  const peek = <T>(key: string) => {
    const entry = entries.get(key);
    return entry && !entry.error ? entry.value as T : undefined;
  };

  return { read, peek, clear: () => entries.clear(), size: () => entries.size };
}

/** En-têtes CDN : le edge sert la version périmée pendant la revalidation. */
export function entityResponse(body: unknown, state: string, { maxAge = 300, sMaxAge = 3600, swr = 86_400, status = 200 } = {}) {
  return Response.json(body, {
    status,
    headers: {
      'Cache-Control': status === 200
        ? `public, max-age=${maxAge}, s-maxage=${sMaxAge}, stale-while-revalidate=${swr}`
        : 'public, max-age=60, s-maxage=120',
      'X-Entity-Cache': state,
    },
  });
}

export function entityErrorResponse(error: unknown) {
  const status = error instanceof EntityNotFoundError ? 404 : Number((error as any)?.status) === 429 ? 429 : 502;
  const message = error instanceof Error ? error.message : 'Source temporairement indisponible.';
  return Response.json({ error: message, retryable: status !== 404 }, {
    status,
    headers: { 'Cache-Control': 'no-store', ...(status === 429 ? { 'Retry-After': '30' } : {}) },
  });
}
