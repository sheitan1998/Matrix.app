const STORAGE_KEY = "matrix_parental_control";
const CHILD_SCREEN_DEADLINE_KEY = "matrix_child_screen_deadline";
let childScreenDeadlineMemory = null;

export const PARENTAL_EVENT = "matrix:parental-change";

export const PROFILE_AVATARS = ["👑", "🧒", "🦊", "🐼", "🚀", "🎨", "⚽", "🌟"];

export const PROFILE_COLORS = ["#a855f7", "#22c55e", "#3b82f6", "#f59e0b", "#ec4899", "#06b6d4"];

const ACCENT_TEXT_COLORS = {
  "#a855f7": "#7e22ce",
  "#22c55e": "#15803d",
  "#3b82f6": "#1d4ed8",
  "#f59e0b": "#b45309",
  "#ec4899": "#be185d",
  "#06b6d4": "#0e7490",
};

export function getAccentTextColor(color) {
  return ACCENT_TEXT_COLORS[color] || "#7e22ce";
}

const DEFAULT_PROFILES = [
  { id: "main", type: "main", name: "Principal", avatar: "👑", color: "#a855f7" },
  { id: "child", type: "child", name: "Enfant", avatar: "🧒", color: "#22c55e" },
];

function read() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function write(value) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function notify() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(PARENTAL_EVENT));
  }
}

function clampScreenTimeMinutes(value) {
  const minutes = Math.round(Number(value));
  if (!Number.isFinite(minutes)) return 30;
  return Math.min(720, Math.max(1, minutes));
}

function normalizeProfiles(profiles) {
  const list = Array.isArray(profiles) ? profiles : [];

  return DEFAULT_PROFILES.map((fallback) => {
    const stored = list.find((profile) => profile?.id === fallback.id);
    const name = typeof stored?.name === "string" ? stored.name.trim().slice(0, 24) : "";

    return {
      ...fallback,
      name: name || fallback.name,
      avatar: PROFILE_AVATARS.includes(stored?.avatar) ? stored.avatar : fallback.avatar,
      color: PROFILE_COLORS.includes(stored?.color) ? stored.color : fallback.color,
    };
  });
}

export function getParentalControl() {
  let parsed = null;

  try {
    parsed = JSON.parse(read() || "null");
  } catch {
    parsed = null;
  }

  return {
    pinHash: typeof parsed?.pinHash === "string" ? parsed.pinHash : null,
    screenTimeEnabled: parsed?.screenTimeEnabled === true,
    screenTimeMinutes: clampScreenTimeMinutes(parsed?.screenTimeMinutes || 30),
    profiles: normalizeProfiles(parsed?.profiles),
  };
}

async function hashPin(pin) {
  const value = `matrix-parental:${pin}`;

  if (typeof crypto !== "undefined" && crypto.subtle) {
    try {
      const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
      return Array.from(new Uint8Array(digest))
        .map((byte) => byte.toString(16).padStart(2, "0"))
        .join("");
    } catch {
      /* on garde le repli déterministe ci-dessous */
    }
  }

  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) | 0;
  }
  return `fallback-${(hash >>> 0).toString(16)}`;
}

export async function setParentalPin(pin) {
  const current = getParentalControl();
  const pinHash = await hashPin(pin);
  const saved = write({ ...current, pinHash });

  if (saved) notify();
  return saved;
}

export async function verifyParentalPin(pin) {
  const { pinHash } = getParentalControl();
  if (!pinHash) return true;

  try {
    return (await hashPin(pin)) === pinHash;
  } catch {
    return false;
  }
}

export function removeParentalPin() {
  const current = getParentalControl();
  const saved = write({ ...current, pinHash: null });

  if (saved) notify();
  return saved;
}

export function saveProfiles(profiles) {
  const current = getParentalControl();
  const saved = write({ ...current, profiles: normalizeProfiles(profiles) });

  if (saved) notify();
  return saved;
}

export function saveScreenTime({ enabled, minutes }) {
  const current = getParentalControl();
  const saved = write({
    ...current,
    screenTimeEnabled: Boolean(enabled),
    screenTimeMinutes: clampScreenTimeMinutes(minutes),
  });

  if (saved) {
    clearChildScreenDeadline();
    notify();
  }
  return saved;
}

export function readChildScreenDeadline() {
  if (typeof sessionStorage !== "undefined") {
    try {
      const stored = Number(sessionStorage.getItem(CHILD_SCREEN_DEADLINE_KEY));
      if (Number.isFinite(stored) && stored > 0) return stored;
    } catch {
      /* on garde le repli mémoire ci-dessous */
    }
  }

  return childScreenDeadlineMemory;
}

export function ensureChildScreenDeadline(settings = getParentalControl()) {
  if (!settings?.screenTimeEnabled) return null;

  const existing = readChildScreenDeadline();
  if (existing) return existing;

  const deadline = Date.now() + clampScreenTimeMinutes(settings.screenTimeMinutes) * 60000;
  childScreenDeadlineMemory = deadline;

  if (typeof sessionStorage !== "undefined") {
    try {
      sessionStorage.setItem(CHILD_SCREEN_DEADLINE_KEY, String(deadline));
    } catch {
      /* le repli mémoire suffit pour la session en cours */
    }
  }

  return deadline;
}

export function clearChildScreenDeadline() {
  childScreenDeadlineMemory = null;

  if (typeof sessionStorage !== "undefined") {
    try {
      sessionStorage.removeItem(CHILD_SCREEN_DEADLINE_KEY);
    } catch {
      /* rien à nettoyer si le stockage est indisponible */
    }
  }
}