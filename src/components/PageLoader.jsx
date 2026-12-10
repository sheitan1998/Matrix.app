import React from "react";

/** Squelette statique très léger : aucune animation, structure visible immédiatement. */
export default function PageLoader() {
  return (
    <div className="min-h-[60vh] p-4 sm:p-6" aria-busy="true" aria-label="Chargement de la page">
      <div className="h-8 w-44 rounded-lg bg-muted/40 mb-3" />
      <div className="h-3 w-64 rounded bg-muted/30 mb-6" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="h-40 rounded-xl bg-muted/30" />
        ))}
      </div>
    </div>
  );
}