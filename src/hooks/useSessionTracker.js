import { useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { isBotClient } from '@/lib/botDetection';

const SESSION_KEY_STORAGE = 'matrix_session_key';
const SESSION_TRACKED_STORAGE = 'matrix_session_tracked';

function randomId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/** Route de premier niveau uniquement : jamais de token, d'identifiant ou de query string. */
function entryPath() {
  const segment = window.location.pathname.split('/').filter(Boolean)[0];
  return segment ? `/${segment}` : '/';
}

export function useSessionTracker() {
  useEffect(() => {
    if (isBotClient()) return;

    try {
      if (localStorage.getItem('base44_analytics_denied') === '1') return;
      if (sessionStorage.getItem(SESSION_TRACKED_STORAGE)) return;
    } catch {
      return;
    }

    const hasIdleCallback = typeof window.requestIdleCallback === 'function';
    const schedule = hasIdleCallback
      ? window.requestIdleCallback.bind(window)
      : (callback) => setTimeout(callback, 1);
    const cancel = hasIdleCallback && typeof window.cancelIdleCallback === 'function'
      ? window.cancelIdleCallback.bind(window)
      : clearTimeout;

    const handle = schedule(() => {
      try {
        let sessionKey = sessionStorage.getItem(SESSION_KEY_STORAGE);
        if (!sessionKey) {
          sessionKey = randomId();
          sessionStorage.setItem(SESSION_KEY_STORAGE, sessionKey);
        }
        sessionStorage.setItem(SESSION_TRACKED_STORAGE, '1');
        base44.functions.invoke('trackSession', {
          session_key: sessionKey,
          path: entryPath(),
        }).catch(() => {});
      } catch {
        /* stockage indisponible : aucune session enregistrée */
      }
    });

    return () => cancel(handle);
  }, []);
}