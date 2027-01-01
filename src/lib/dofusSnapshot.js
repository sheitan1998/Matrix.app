// Accès instantané aux snapshots Dofus (public/data/dofus/*.json) avec stale-while-revalidate :
// mémoire → IndexedDB → fichier statique (CDN / bundle Tauri). Rien ne masque le contenu déjà affiché.
import { useEffect, useRef, useState } from "react";

const BASE = `${import.meta.env?.VITE_DOFUS_DATA_URL || "/data/dofus"}`.replace(/\/+$/, "");
const DB_NAME = "matrix-dofus-snapshots";
const STORE = "datasets";
const memory = new Map();
const inflight = new Map();

function openDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") return reject(new Error("IndexedDB indisponible"));
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function idbGet(name) {
  try {
    const db = await openDb();
    return await new Promise((resolve) => {
      const request = db.transaction(STORE).objectStore(STORE).get(name);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

async function idbSet(name, value) {
  try {
    const db = await openDb();
    db.transaction(STORE, "readwrite").objectStore(STORE).put(value, name);
  } catch {
    /* le cache local est facultatif */
  }
}

/** Dernier jeu de données connu, sans attente (mémoire uniquement). */
export const peekDofusSnapshot = (name) => memory.get(name) || null;

/** Charge le snapshot statique (revalidé par ETag) et met à jour les caches. */
export function refreshDofusSnapshot(name) {
  if (inflight.has(name)) return inflight.get(name);
  const request = fetch(`${BASE}/${name}.json`, { cache: "no-cache" })
    .then((response) => {
      if (!response.ok) throw new Error(`Snapshot ${name} (${response.status})`);
      return response.json();
    })
    .then((data) => {
      memory.set(name, data);
      idbSet(name, data);
      return data;
    })
    .finally(() => inflight.delete(name));
  inflight.set(name, request);
  return request;
}

/**
 * @param {string} name  monsters | sets | havenbag | dungeons
 * @returns {{ data: object|null, isRefreshing: boolean, isError: boolean }}
 * `data` est null uniquement tant qu'aucune source locale n'a répondu (premier chargement hors cache).
 */
export default function useDofusSnapshot(name) {
  const [data, setData] = useState(() => peekDofusSnapshot(name));
  const [isRefreshing, setRefreshing] = useState(true);
  const [isError, setError] = useState(false);
  const hasData = useRef(Boolean(data));

  useEffect(() => {
    let active = true;
    const apply = (next) => {
      if (!active || !next) return;
      hasData.current = true;
      setData(next);
    };
    if (!hasData.current) {
      idbGet(name).then((cached) => {
        if (cached && !hasData.current) {
          memory.set(name, cached);
          apply(cached);
        }
      });
    }
    refreshDofusSnapshot(name)
      .then(apply)
      .catch(() => active && !hasData.current && setError(true))
      .finally(() => active && setRefreshing(false));
    return () => {
      active = false;
    };
  }, [name]);

  return { data, isRefreshing, isError };
}
