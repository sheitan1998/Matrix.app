import { createEntityCache, entityErrorResponse, entityResponse } from "../../shared/entityCache.ts";
import { GTA6_SYNC_SOURCES, guardSyncResult, syncGta6Source } from "../../shared/gta6Wiki.ts";

const TTL_MS = 31 * 24 * 60 * 60 * 1000;
const STALE_MS = 31 * 24 * 60 * 60 * 1000;
const cache = createEntityCache({ maxEntries: 32 });
// Dernier jeu valide par rubrique : sert au garde-fou et de secours si le wiki renvoie un résultat suspect.
const lastGood = new Map();

async function loadSource(key) {
  const result = await syncGta6Source(key);
  const verdict = guardSyncResult(lastGood.get(key), result.entries, GTA6_SYNC_SOURCES[key].min);
  if (!verdict.accepted) {
    console.warn("GTA VI sync rejected", { key, reason: verdict.reason, received: result.entries.length });
    const previous = lastGood.get(key);
    if (previous) return { entries: previous, guarded: verdict.reason };
    if (result.entries.length === 0 && GTA6_SYNC_SOURCES[key].min === 0) return { entries: [], guarded: null };
    throw Object.assign(new Error("Source GTA VI vide."), { status: 502 });
  }
  lastGood.set(key, result.entries);
  return { entries: result.entries, guarded: null };
}

// Lecture publique (cache CDN + stale-while-revalidate) ; `warm` sert au workflow planifié.
export default async function (req) {
  try {
    const body = req.method === "POST" ? await req.json().catch(() => ({})) : {};
    const action = body.action || "getDynamic";
    if (action !== "getDynamic" && action !== "warm") return Response.json({ error: "Action inconnue" }, { status: 400 });
    const warm = action === "warm";
    const keys = warm ? Object.keys(GTA6_SYNC_SOURCES) : [String(body.category || "")];
    if (keys.some((key) => !(key in GTA6_SYNC_SOURCES))) return Response.json({ error: "Rubrique inconnue" }, { status: 400 });

    const settled = await Promise.all(keys.map(async (key) => {
      const options = warm ? { ttlMs: 1, staleMs: 0, retries: 1 } : { ttlMs: TTL_MS, staleMs: STALE_MS, retries: 1 };
      const { value, state } = await cache.read(`gta6:${key}`, () => loadSource(key), options);
      return { key, value, state };
    }));
    if (warm) {
      return Response.json({ warmed: settled.map(({ key, value }) => ({ key, count: value.entries.length, guarded: value.guarded })) });
    }
    const [{ value, state }] = settled;
    return entityResponse({ category: keys[0], count: value.entries.length, guarded: value.guarded, entries: value.entries }, state, { sMaxAge: 3600 });
  } catch (error) {
    console.error("GTA VI sync failed", error);
    return entityErrorResponse(error);
  }
}
