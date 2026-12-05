import React, { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import AdvancedModal from "@/components/advanced/AdvancedModal";

// Mêmes variables néon que la navigation de la sidebar (Sidebar.jsx).
const NEON_ICON_GLOW = "var(--app-neon-icon-glow)";
const NEON_ICON_IDLE = "var(--app-neon-icon-idle)";
const NEON_ICON_COLOR = "var(--app-neon-icon)";
const NEON_ICON_BRIGHT = "var(--app-neon-bright)";
const NEON_ACTIVE_BG = "var(--app-neon-active-bg)";
const NEON_ACTIVE_BORDER = "var(--app-neon-active-border)";
const NEON_ACTIVE_SHADOW = "var(--app-neon-active-shadow)";
const NEON_ACTIVE_TEXT = "var(--app-neon-active-text)";

export default function AdvancedSidebarItem({ collapsed = false, isLight = false }) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);

  const iconColor = isLight
    ? (hovered ? "var(--app-neon-solid)" : "var(--app-neon-icon)")
    : (hovered ? NEON_ICON_BRIGHT : NEON_ICON_COLOR);

  const style = hovered
    ? isLight
      ? { background: "var(--app-neon-active-bg)", borderLeft: collapsed ? undefined : "var(--app-neon-active-border)", boxShadow: NEON_ACTIVE_SHADOW }
      : { background: NEON_ACTIVE_BG, borderLeft: collapsed ? undefined : NEON_ACTIVE_BORDER, boxShadow: NEON_ACTIVE_SHADOW, textShadow: NEON_ACTIVE_TEXT }
    : isLight
      ? { background: "rgba(0,0,0,0.04)" }
      : undefined;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={cn(
          "flex w-full items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm font-medium transition-all duration-200",
          collapsed && "justify-center px-0",
          isLight ? "text-gray-600 hover:text-gray-900" : "text-muted-foreground hover:text-white"
        )}
        style={style}
        title={collapsed ? "Avancé" : undefined}
        aria-haspopup="dialog"
      >
        <SlidersHorizontal
          className="h-[18px] w-[18px] shrink-0 transition-colors"
          style={{ color: iconColor, filter: hovered ? NEON_ICON_GLOW : NEON_ICON_IDLE }}
        />
        <span className={cn("truncate overflow-hidden transition-all duration-200", collapsed ? "w-0 opacity-0" : "w-auto opacity-100")}>
          Avancé
        </span>
      </button>

      <AdvancedModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}