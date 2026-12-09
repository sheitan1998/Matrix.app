const MESSAGES = {
  rate_limited: "Trop de requêtes en peu de temps. Réessaie dans quelques secondes.",
  account_link_failed: "L'opération n'a pas pu être finalisée. Réessaie dans quelques secondes.",
  external_account_already_linked: "Ce compte est déjà lié à un autre profil MATRIX.",
  platform_invalid: "Plateforme inconnue.",
  external_id_missing: "L'identifiant du compte est manquant. Relance la connexion.",
  unauthorized: "Reconnecte-toi pour gérer tes comptes liés.",
};

export function accountLinkErrorMessage(code) {
  if (!code) return "La liaison du compte n'a pas pu être finalisée.";
  return MESSAGES[code] || String(code).replace(/_/g, " ");
}