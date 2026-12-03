import { useEffect } from "react";

/**
 * Marque la page courante comme 404 pour les moteurs et les crawlers.
 * À activer uniquement une fois le chargement terminé (jamais pendant).
 */
export default function useNotFoundMeta(active) {
  useEffect(() => {
    if (!active) return;
    const meta = document.createElement("meta");
    meta.name = "prerender-status-code";
    meta.content = "404";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, [active]);
}