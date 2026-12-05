// Cache borné par instance : seules les générations réussies sont conservées.
// Les requêtes simultanées pour une même page partagent la même lecture.
export function createResponseCache({ now = Date.now, ttlMs = 3600000, staleMs = 86400000, maxEntries = 16 } = {}) {
  const entries = new Map();
  const pending = new Map();

  return async function readCached(key, load) {
    const previous = entries.get(key);
    if (previous && now() - previous.generatedAt < ttlMs) {
      return { ...previous, cache: "HIT" };
    }
    if (pending.has(key)) return pending.get(key);

    const operation = (async () => {
      try {
        const body = await load();
        const entry = { body, generatedAt: now() };
        entries.delete(key);
        entries.set(key, entry);
        while (entries.size > maxEntries) entries.delete(entries.keys().next().value);
        return { ...entry, cache: "MISS" };
      } catch (error) {
        const status = Number(error?.status || error?.response?.status || 500);
        if (previous && (status === 429 || status >= 500) && now() - previous.generatedAt < staleMs) {
          return { ...previous, cache: "STALE", error };
        }
        throw error;
      }
    })();

    pending.set(key, operation);
    try {
      return await operation;
    } finally {
      pending.delete(key);
    }
  };
}