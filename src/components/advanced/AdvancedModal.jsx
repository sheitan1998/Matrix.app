import React from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { SlidersHorizontal, Sparkles, GraduationCap, Palette, Eye, Lock } from "lucide-react";
import AdvancedOption from "./AdvancedOption";

const FUTURE_UNIVERSES = [
  { label: "Enfant / Éducation", icon: GraduationCap },
  { label: "Créateur", icon: Palette },
];

const HOME_SECTIONS = ["Univers jeux", "Univers vidéo", "Univers créateurs"];

export default function AdvancedModal({ open, onClose }) {
  return (
    <Dialog open={open} onOpenChange={(next) => { if (!next) onClose?.(); }}>
      <DialogContent
        className="max-w-md gap-0 overflow-hidden rounded-2xl border bg-card p-0 text-card-foreground shadow-2xl sm:rounded-2xl"
        style={{ borderColor: "rgba(168,85,247,0.35)" }}
      >
        <div className="flex items-start gap-3 border-b p-5" style={{ borderColor: "hsl(var(--border))" }}>
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
            style={{ background: "rgba(168,85,247,0.15)", border: "1px solid rgba(168,85,247,0.35)" }}
          >
            <SlidersHorizontal className="h-5 w-5" style={{ color: "#a855f7" }} />
          </div>
          <div className="min-w-0 pr-6">
            <DialogTitle className="text-lg font-black text-foreground">Avancé</DialogTitle>
            <DialogDescription className="mt-0.5 text-xs text-muted-foreground">
              Options à venir pour adapter MATRIX à vos envies.
            </DialogDescription>
          </div>
        </div>

        <div className="space-y-3 p-5">
          <AdvancedOption
            icon={Sparkles}
            title="Autres univers"
            description="Choisir d'autres univers à venir en plus de ceux déjà disponibles."
          >
            <div className="flex flex-wrap gap-2">
              {FUTURE_UNIVERSES.map(({ label, icon: Icon }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold text-foreground/80"
                  style={{ borderColor: "hsl(var(--border))", background: "hsl(var(--foreground) / 0.04)" }}
                >
                  <Icon className="h-3.5 w-3.5" style={{ color: "#a855f7" }} />
                  {label}
                  <Lock className="h-3 w-3 opacity-50" />
                </span>
              ))}
            </div>
          </AdvancedOption>

          <AdvancedOption
            icon={Eye}
            title="Personnaliser l'accueil"
            description="Masquer ou afficher les univers que vous voulez voir sur votre accueil."
          >
            <ul className="space-y-1.5">
              {HOME_SECTIONS.map((label) => (
                <li
                  key={label}
                  className="flex items-center justify-between gap-3 rounded-lg border px-2.5 py-1.5"
                  style={{ borderColor: "hsl(var(--border))", background: "hsl(var(--foreground) / 0.04)" }}
                >
                  <span className="text-[11px] font-semibold text-foreground/80">{label}</span>
                  <span
                    aria-hidden="true"
                    className="relative inline-flex h-4 w-8 shrink-0 items-center rounded-full border pl-0.5"
                    style={{ borderColor: "hsl(var(--border))", background: "hsl(var(--foreground) / 0.08)" }}
                  >
                    <span className="h-3 w-3 rounded-full bg-muted-foreground/60" />
                  </span>
                </li>
              ))}
            </ul>
          </AdvancedOption>

          <p
            className="flex items-start gap-2 rounded-xl border p-3 text-[11px] leading-relaxed text-muted-foreground"
            style={{ borderColor: "rgba(168,85,247,0.2)", background: "rgba(168,85,247,0.06)" }}
          >
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: "#a855f7" }} />
            Ces options sont en préparation : aucune sélection n'est active pour le moment.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}