import { CANONICAL_APP_ORIGIN } from "@/lib/canonicalOrigin";

const ALLOWED_ORIGINS = [
  "https://matrix-hub.app",
  "https://www.matrix-hub.app",
  "https://matrix-hub.base44.app",
];

/** Retour OAuth Discord : origine de production sur le domaine officiel, sinon l'origine autorisée courante. */
export function discordRedirectUri() {
  const origin = ALLOWED_ORIGINS.includes(window.location.origin)
    ? window.location.origin
    : CANONICAL_APP_ORIGIN;
  return `${origin}/live-bot`;
}