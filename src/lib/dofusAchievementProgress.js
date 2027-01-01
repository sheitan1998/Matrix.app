// Progression des succès Dofus par utilisateur : stockage local immédiat + synchro compte (entité DofusProgress).
// Chaque compte a sa propre clé locale et ses propres enregistrements (RLS user_id) : aucun impact sur les autres.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const PREFIX = "matrix:dofus:achievements:v1:";
export const ANONYMOUS = "anon";

export const storageKey = (userId) => `${PREFIX}${userId || ANONYMOUS}`;

const cleanIds = (value) => [...new Set((Array.isArray(value) ? value : []).map(Number).filter((id) => Number.isInteger(id) && id > 0))].sort((a, b) => a - b);

export function readLocalProgress(userId, storage = globalThis.localStorage) {
  try {
    return cleanIds(JSON.parse(storage?.getItem(storageKey(userId)) || "[]"));
  } catch {
    return [];
  }
}

export function writeLocalProgress(userId, ids, storage = globalThis.localStorage) {
  try {
    storage?.setItem(storageKey(userId), JSON.stringify(cleanIds(ids)));
  } catch {
    /* quota ou navigation privée : la synchro compte prend le relais */
  }
}

/** Union local + distant : une coche n'est jamais perdue lors de la connexion. */
export const mergeProgress = (local, remote) => cleanIds([...(local || []), ...(remote || [])]);

export const toggleId = (ids, id, checked) => cleanIds(checked ? [...ids, id] : ids.filter((entry) => entry !== id));

async function loadClient() {
  const { base44 } = await import("@/api/base44Client");
  return base44;
}

/**
 * @returns {{ checked: Set<number>, toggle: (id:number, value:boolean)=>void, setMany: (ids:number[], value:boolean)=>void, userId: string|null, synced: boolean }}
 */
export default function useAchievementProgress() {
  const [userId, setUserId] = useState(null);
  const [ids, setIds] = useState(() => readLocalProgress(null));
  const [synced, setSynced] = useState(false);
  const recordId = useRef(null);
  const timer = useRef(null);
  const latest = useRef(ids);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const base44 = await loadClient();
        const me = await base44.auth.me();
        if (!active || !me?.id) return;
        const local = mergeProgress(readLocalProgress(me.id), readLocalProgress(null));
        const rows = await base44.entities.DofusProgress.filter({ user_id: me.id });
        const remote = rows?.[0];
        recordId.current = remote?.id || null;
        const merged = mergeProgress(local, remote?.achievement_ids);
        if (!active) return;
        setUserId(me.id);
        latest.current = merged;
        setIds(merged);
        writeLocalProgress(me.id, merged);
        if (!remote || merged.length !== cleanIds(remote.achievement_ids).length) {
          const payload = { user_id: me.id, achievement_ids: merged };
          if (remote) await base44.entities.DofusProgress.update(remote.id, payload);
          else recordId.current = (await base44.entities.DofusProgress.create(payload))?.id || null;
        }
        setSynced(true);
      } catch {
        /* visiteur non connecté ou hors ligne : le stockage local suffit */
      }
    })();
    return () => {
      active = false;
      clearTimeout(timer.current);
    };
  }, []);

  const persist = useCallback(
    (next) => {
      latest.current = next;
      setIds(next);
      writeLocalProgress(userId, next);
      if (!userId) return;
      clearTimeout(timer.current);
      timer.current = setTimeout(async () => {
        try {
          const base44 = await loadClient();
          const payload = { user_id: userId, achievement_ids: latest.current };
          if (recordId.current) await base44.entities.DofusProgress.update(recordId.current, payload);
          else recordId.current = (await base44.entities.DofusProgress.create(payload))?.id || null;
          setSynced(true);
        } catch {
          setSynced(false);
        }
      }, 600);
    },
    [userId],
  );

  const toggle = useCallback((id, value) => persist(toggleId(latest.current, id, value)), [persist]);
  const setMany = useCallback((list, value) => persist(value ? cleanIds([...latest.current, ...list]) : latest.current.filter((id) => !list.includes(id))), [persist]);
  const checked = useMemo(() => new Set(ids), [ids]);

  return { checked, toggle, setMany, userId, synced };
}
