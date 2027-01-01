/**
 * Instantané persistant (localStorage) pour l'affichage instantané : les données déjà vues sont
 * rendues immédiatement au retour sur la page, puis revalidées en arrière-plan par react-query.
 */
const PREFIX = 'matrix:snap:v1:';
const DEFAULT_MAX_AGE = 24 * 60 * 60 * 1000;
const MAX_BYTES = 400_000;
const MAX_ENTRIES = 60;

const storage = () => {
  try { return typeof localStorage === 'undefined' ? null : localStorage; } catch { return null; }
};

export function readSnapshot(key, maxAge = DEFAULT_MAX_AGE) {
  const store = storage();
  if (!store) return null;
  try {
    const raw = store.getItem(PREFIX + key);
    if (!raw) return null;
    const { t, d } = JSON.parse(raw);
    if (typeof t !== 'number' || Date.now() - t > maxAge) return null;
    return { data: d, updatedAt: t };
  } catch { return null; }
}

function prune(store) {
  const entries = [];
  for (let i = 0; i < store.length; i += 1) {
    const name = store.key(i);
    if (!name?.startsWith(PREFIX)) continue;
    try { entries.push([name, JSON.parse(store.getItem(name)).t || 0]); } catch { entries.push([name, 0]); }
  }
  entries.sort((a, b) => a[1] - b[1]);
  for (const [name] of entries.slice(0, Math.max(0, entries.length - MAX_ENTRIES + 1))) store.removeItem(name);
}

export function writeSnapshot(key, data) {
  const store = storage();
  if (!store || data == null) return;
  try {
    const raw = JSON.stringify({ t: Date.now(), d: data });
    if (raw.length > MAX_BYTES) return;
    try { store.setItem(PREFIX + key, raw); } catch { prune(store); store.setItem(PREFIX + key, raw); }
  } catch { /* quota ou stockage indisponible : on ignore */ }
}

/** Options react-query : affichage immédiat depuis l'instantané, revalidation silencieuse. */
export function snapshotQueryOptions(key, maxAge) {
  const hit = readSnapshot(key, maxAge);
  return hit ? { initialData: hit.data, initialDataUpdatedAt: hit.updatedAt } : {};
}
