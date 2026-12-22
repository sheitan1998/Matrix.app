import React, { useEffect, useState } from "react";
import { Palette, RotateCcw, Sparkles } from "lucide-react";
import { Switch } from "@/components/ui/switch";

const PRESETS = [
  { color: "#a855f7", label: "Violet cosmique" },
  { color: "#22d3ee", label: "Cyan" },
  { color: "#3b82f6", label: "Bleu électrique" },
  { color: "#ef4444", label: "Rouge" },
  { color: "#22c55e", label: "Vert" },
  { color: "#ffffff", label: "Blanc" },
];

function toHex(value) {
  const raw = String(value || "").trim();
  if (/^#?[0-9a-f]{6}$/i.test(raw)) return `#${raw.replace("#", "").toLowerCase()}`;
  if (/^#?[0-9a-f]{3}$/i.test(raw)) {
    return `#${raw
      .replace("#", "")
      .split("")
      .map((char) => char + char)
      .join("")}`.toLowerCase();
  }
  const rgb = raw.match(/^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/i);
  if (!rgb) return null;
  return `#${rgb
    .slice(1, 4)
    .map((part) => Math.min(255, Math.max(0, Number(part))).toString(16).padStart(2, "0"))
    .join("")}`;
}

export default function ModuleNeonControl({ prefs, updatePrefs }) {
  const enabled = prefs.moduleNeonEnabled !== false;
  const color = prefs.moduleNeonColor || "#a855f7";
  const intensity = prefs.moduleNeonIntensity ?? 20;
  const rgb = prefs.modules_rgb_enabled === true;
  const [text, setText] = useState(color);

  useEffect(() => {
    setText(color);
  }, [color]);

  return (
    <div className="rounded-2xl p-4 border border-border" style={{ background: "hsl(var(--foreground) / 0.03)" }}>
      <div className="flex items-start justify-between gap-3 mb-1">
        <div className="flex items-center gap-2 flex-wrap">
          <Sparkles className="w-4 h-4" style={{ color }} />
          <h3 className="text-sm font-bold text-foreground">Néons des modules</h3>
          {rgb && (
            <span
              className="text-[9px] font-black px-1.5 py-0.5 rounded-full"
              style={{ background: "rgba(168,85,247,0.15)", color: "#e9d5ff", border: "1px solid rgba(168,85,247,0.35)" }}
            >
              MODE RGB ACTIF
            </span>
          )}
        </div>
        <Switch
          checked={enabled}
          onCheckedChange={(checked) => updatePrefs({ moduleNeonEnabled: checked })}
          aria-label="Activer ou désactiver les néons des modules"
        />
      </div>
      <p className="text-[11px] text-muted-foreground mb-3">
        Bordure et halo des cartes d'accueil. Désactivé, les modules gardent une bordure fine et discrète.
      </p>

      <div className="flex items-center gap-3 flex-wrap">
        {PRESETS.map((preset) => {
          const selected = !rgb && color.toLowerCase() === preset.color;
          return (
            <button
              key={preset.color}
              type="button"
              title={preset.label}
              onClick={() => updatePrefs({ modules_rgb_enabled: false, moduleNeonColor: preset.color })}
              className="w-8 h-8 rounded-full transition-all hover:scale-110"
              style={{
                background: preset.color,
                opacity: rgb ? 0.45 : 1,
                border: selected ? "2px solid #fff" : "2px solid transparent",
                boxShadow: selected ? `0 0 14px ${preset.color}` : `0 0 7px ${preset.color}55`,
              }}
            />
          );
        })}
        <label
          className="relative w-8 h-8 rounded-full cursor-pointer flex items-center justify-center"
          title="Couleur personnalisée"
          style={{
            background: "conic-gradient(red, orange, yellow, green, cyan, blue, purple, red)",
            border: "2px solid rgba(255,255,255,0.2)",
            opacity: rgb ? 0.45 : 1,
          }}
        >
          <input
            type="color"
            value={color}
            onChange={(event) => updatePrefs({ modules_rgb_enabled: false, moduleNeonColor: event.target.value })}
            className="absolute inset-0 opacity-0 cursor-pointer"
            aria-label="Couleur personnalisée des néons"
          />
          <Palette className="w-4 h-4 text-white" style={{ filter: "drop-shadow(0 0 2px rgba(0,0,0,0.8))" }} />
        </label>
        <div className="ml-auto flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => updatePrefs({ modules_rgb_enabled: !rgb })}
            aria-pressed={rgb}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-[11px] font-black transition tap-sm"
            style={rgb
              ? {
                  color: "#fff",
                  border: "1px solid transparent",
                  background: "linear-gradient(90deg, #ff004c, #ff9a00, #fff200, #00ff6a, #00c8ff, #a855f7, #ff004c)",
                  backgroundSize: "200% 100%",
                  boxShadow: "0 0 16px rgba(168,85,247,0.45)",
                }
              : {
                  color: "hsl(var(--muted-foreground))",
                  border: "1px solid hsl(var(--border))",
                  background: "transparent",
                }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            RGB
          </button>
          <button
            type="button"
            onClick={() => updatePrefs({ moduleNeonEnabled: true, moduleNeonColor: "#a855f7", moduleNeonIntensity: 20, modules_rgb_enabled: false })}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[11px] font-bold transition hover:bg-foreground/10 tap-sm text-muted-foreground border border-border"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Réinitialiser
          </button>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 sm:grid-cols-[1fr_180px] gap-3 items-end">
        <div>
          <label className="text-[10px] font-bold text-muted-foreground mb-1 block">
            Intensité du halo : {intensity}%
          </label>
          <input
            type="range"
            min="0"
            max="100"
            step="5"
            value={intensity}
            disabled={!enabled}
            onChange={(event) => updatePrefs({ moduleNeonIntensity: Number(event.target.value) })}
            className="w-full disabled:opacity-40"
            style={{ accentColor: color }}
          />
        </div>
        <div>
          <label className="text-[10px] font-bold text-muted-foreground mb-1 flex items-center gap-2">
            HEX / RGB
            {rgb && <span className="text-[9px] font-black" style={{ color: "#e9d5ff" }}>RGB DYNAMIQUE</span>}
          </label>
          <input
            type="text"
            value={text}
            onChange={(event) => {
              const value = event.target.value;
              setText(value);
              const normalized = toHex(value);
              if (rgb) {
                updatePrefs({ modules_rgb_enabled: false, ...(normalized ? { moduleNeonColor: normalized } : {}) });
              } else if (normalized) {
                updatePrefs({ moduleNeonColor: normalized });
              }
            }}
            onBlur={() => setText(color)}
            placeholder="#a855f7 ou rgb(168,85,247)"
            className="w-full px-2.5 py-2 rounded-lg text-[11px] font-mono bg-background border border-border text-foreground"
            style={rgb ? { color: "#e9d5ff", borderColor: "rgba(168,85,247,0.5)" } : undefined}
          />
        </div>
      </div>
    </div>
  );
}