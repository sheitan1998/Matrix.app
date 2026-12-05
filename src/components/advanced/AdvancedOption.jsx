import React from "react";
import { Lock } from "lucide-react";

/** Carte d'option verrouillée : aucun élément interactif tant que la fonctionnalité n'est pas prête. */
export default function AdvancedOption({ icon: Icon, title, description, children }) {
  return (
    <section
      aria-disabled="true"
      className="rounded-2xl border p-4"
      style={{ background: "hsl(var(--foreground) / 0.03)", borderColor: "hsl(var(--border))" }}
    >
      <div className="flex items-start gap-3">
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
          style={{ background: "rgba(168,85,247,0.15)", border: "1px solid rgba(168,85,247,0.35)" }}
        >
          <Icon className="h-4 w-4" style={{ color: "#a855f7" }} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-bold text-foreground">{title}</h3>
            <span
              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-wide"
              style={{ background: "linear-gradient(135deg, #6d28d9, #7c3aed)", color: "#ffffff" }}
            >
              <Lock className="h-2.5 w-2.5" />
              Bientôt disponible
            </span>
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{description}</p>
          <div className="mt-3 opacity-70">{children}</div>
        </div>
      </div>
    </section>
  );
}