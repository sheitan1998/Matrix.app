import { base44 } from "@/api/base44Client";
import { slugify } from "@/lib/bestServeurDirectory";

export { slugify };

const DISCORD_LINK_RE = /discord\.gg|discord\.com|discordapp\.com/i;

// La même requête peut renvoyer un tableau (appel positionnel) ou une page
// ({ items }) selon la version du SDK : on normalise pour ne jamais afficher
// une liste vide à cause d'un format inattendu.
const toRows = (result) => (Array.isArray(result) ? result : result?.items || []);

// The invite link is the source of truth: a Discord invite = Discord universe, anything else = Nexus
export const detectServerType = (link) => (DISCORD_LINK_RE.test(link || "") ? "discord" : "nexus");

export const serverScore = (s) => s.votes_month || 0;

export const sortByScore = (list) => [...list].sort((a, b) => serverScore(b) - serverScore(a));

// Strictly isolated query: only real server ads (no player ads) of ONE universe
export const fetchUniverseServers = async (serverType, extraQuery = {}) =>
  toRows(
    await base44.entities.ServerAd.filter(
      { type: "server", server_type: serverType, ...extraQuery },
      "-created_date",
      500
    )
  );

const CACHE_TTL_MS = 60_000;
let allServersCache = { at: 0, items: null };

/** Dernier annuaire chargé, réutilisé pendant la navigation (mémoire uniquement). */
export const peekAllServers = () =>
  allServersCache.items && Date.now() - allServersCache.at < CACHE_TTL_MS
    ? allServersCache.items
    : null;

/** Garde le cache aligné avec les modifications locales (vote, édition, suppression). */
export const writeAllServersCache = (items) => {
  allServersCache = { at: Date.now(), items: Array.isArray(items) ? items : [] };
};

export const invalidateAllServersCache = () => {
  allServersCache = { at: 0, items: null };
};

// Unified query: fetches all server ads (Nexus + Discord combined) in one call
export const fetchAllServers = async (extraQuery = {}) => {
  const hasExtra = Object.keys(extraQuery).length > 0;
  if (!hasExtra) {
    const cached = peekAllServers();
    if (cached) return cached;
  }
  const items = toRows(
    await base44.entities.ServerAd.filter({ type: "server", ...extraQuery }, "-created_date", 500)
  );
  if (!hasExtra) writeAllServersCache(items);
  return items;
};