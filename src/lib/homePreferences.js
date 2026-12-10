export const HOME_MODULES = [
  { key: "best_server", label: "Best Serveur" },
  { key: "best_creator", label: "Best Creator" },
  { key: "nexus_game", label: "Nexus Game" },
  { key: "nexus_youtube", label: "YouTube" },
  { key: "twitch", label: "Twitch" },
  { key: "tuto_gaming", label: "Tuto Gaming" },
  { key: "nexus", label: "Nexus" },
];

const CREATOR_MODE_KEY = "matrix_creator_mode";
const HOME_MODULES_KEY = "matrix_home_modules";
export const PREFERENCES_EVENT = "matrix:preferences-change";

function read(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* stockage indisponible : les valeurs par défaut restent actives */
  }
}

function notify() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(PREFERENCES_EVENT));
  }
}

export function getCreatorMode() {
  return read(CREATOR_MODE_KEY) === "true";
}

export function setCreatorMode(enabled) {
  write(CREATOR_MODE_KEY, enabled ? "true" : "false");
  notify();
}

export function getHiddenHomeModules() {
  try {
    const parsed = JSON.parse(read(HOME_MODULES_KEY) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((key) => HOME_MODULES.some((module) => module.key === key));
  } catch {
    return [];
  }
}

export function setHomeModuleVisible(key, visible) {
  const hidden = new Set(getHiddenHomeModules());
  if (visible) hidden.delete(key);
  else hidden.add(key);
  write(HOME_MODULES_KEY, JSON.stringify([...hidden]));
  notify();
}