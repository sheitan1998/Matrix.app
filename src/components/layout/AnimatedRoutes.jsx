import React from "react";

/**
 * Ancien fondu de route supprimé : le contenu de la page cible s'affiche
 * immédiatement, sans attendre la fin d'une animation de sortie.
 */
export default function AnimatedRoutes({ children }) {
  return <div style={{ minHeight: "100%" }}>{children}</div>;
}