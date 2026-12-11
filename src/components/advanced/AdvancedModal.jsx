import React from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { SlidersHorizontal, Sparkles, Palette, Eye } from "lucide-react";
import AdvancedOption from "./AdvancedOption";
import { Switch } from "@/components/ui/switch";
import ParentalControlToggle from "@/components/profile/ParentalControlToggle";
import useHomePreferences from "@/hooks/useHomePreferences";
import { HOME_MODULES } from "@/lib/homePreferences";

export default function AdvancedModal({ open, onClose }) {
  const { creatorMode, isModuleVisible, setCreatorMode, setModuleVisible } = useHomePreferences();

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
              Personnalisez votre navigation et votre accueil.
            </DialogDescription>
          </div>
        </div>

        <div className="max-h-[65vh] space-y-3 overflow-y-auto p-5 scrollbar-thin">
          <AdvancedOption
            icon={Palette}
            title="Mode Créateur"
            description="Affiche Matrix AI et Montage Vidéo dans la navigation."
          >
            <div
              className="flex items-center justify-between gap-3 rounded-lg border px-2.5 py-2"
              style={{ borderColor: "hsl(var(--border))", background: "hsl(var(--foreground) / 0.04)" }}
            >
              <span className="text-[11px] font-semibold text-foreground/80">Activer le mode Créateur</span>
              <Switch
                checked={creatorMode}
                onCheckedChange={setCreatorMode}
                aria-label="Activer le mode Créateur"
              />
            </div>
          </AdvancedOption>

          <ParentalControlToggle />

          <AdvancedOption
            icon={Eye}
            title="Personnaliser l'accueil"
            description="Masquez les modules que vous ne voulez pas voir sur votre accueil."
          >
            <ul className="space-y-1.5">
              {HOME_MODULES.map(({ key, label }) => (
                <li
                  key={key}
                  className="flex items-center justify-between gap-3 rounded-lg border px-2.5 py-1.5"
                  style={{ borderColor: "hsl(var(--border))", background: "hsl(var(--foreground) / 0.04)" }}
                >
                  <span className="text-[11px] font-semibold text-foreground/80">{label}</span>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="text-[10px] text-muted-foreground">Masquer</span>
                    <Switch
                      checked={!isModuleVisible(key)}
                      onCheckedChange={(checked) => setModuleVisible(key, !checked)}
                      aria-label={`Masquer ${label}`}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </AdvancedOption>

          <p
            className="flex items-start gap-2 rounded-xl border p-3 text-[11px] leading-relaxed text-muted-foreground"
            style={{ borderColor: "rgba(168,85,247,0.2)", background: "rgba(168,85,247,0.06)" }}
          >
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: "#a855f7" }} />
            Vos préférences sont enregistrées automatiquement sur cet appareil.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}