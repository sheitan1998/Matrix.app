import React, {
  createContext, useContext, useState, useEffect, useCallback, useMemo, useRef,
} from "react";
import { base44 } from "@/api/base44Client";

const STORAGE_KEY = "matrix_theme_prefs";

const DARK_VARS = {
  "--background": "0 0% 4%",
  "--foreground": "0 0% 100%",
  "--card": "0 0% 7%",
  "--card-foreground": "0 0% 100%",
  "--popover": "0 0% 6%",
  "--popover-foreground": "0 0% 100%",
  "--primary": "135 100% 50%",
  "--primary-foreground": "0 0% 5%",
  "--secondary": "0 0% 12%",
  "--secondary-foreground": "0 0% 98%",
  "--muted": "0 0% 10%",
  "--muted-foreground": "213 27% 84%",
  "--accent": "135 100% 50%",
  "--accent-foreground": "0 0% 5%",
  "--destructive": "0 84% 60%",
  "--destructive-foreground": "0 0% 98%",
  "--border": "0 0% 14%",
  "--input": "0 0% 12%",
  "--ring": "135 100% 50%",
};

const LIGHT_VARS = {
  "--background": "216 33% 97%",
  "--foreground": "222 47% 11%",
  "--card": "0 0% 100%",
  "--card-foreground": "222 47% 11%",
  "--popover": "0 0% 100%",
  "--popover-foreground": "222 47% 11%",
  "--primary": "135 80% 38%",
  "--primary-foreground": "0 0% 100%",
  "--secondary": "0 0% 92%",
  "--secondary-foreground": "222 47% 11%",
  "--muted": "0 0% 90%",
  "--muted-foreground": "215 25% 27%",
  "--accent": "135 80% 38%",
  "--accent-foreground": "0 0% 100%",
  "--destructive": "0 84% 50%",
  "--destructive-foreground": "0 0% 100%",
  "--border": "214 32% 91%",
  "--input": "0 0% 88%",
  "--ring": "135 80% 38%",
};

const SOLID_DARK_VARS = {
  ...DARK_VARS,
  "--background": "0 0% 0%",
  "--card": "0 0% 5%",
  "--popover": "0 0% 4%",
};

const DEFAULT_PREFS = {
  mode: "original",
  customColor: "#1a0a2e",
  neonColor: "#a855f7",
  bgImageUrl: "",
  bgOpacity: 0.5,
  bgSlots: ["", "", ""],
  bgSlotIndex: -1,
  bgBlur: 0,
  panelOpacity: 0.8,
  moduleNeonEnabled: true,
  moduleNeonColor: "#a855f7",
  moduleNeonIntensity: 20,
  sidebar_rgb_enabled: false,
  modules_rgb_enabled: false,
};

function hexToRgb(hex) {
  const value = /^#?[0-9a-f]{6}$/i.test(hex || "") ? hex.replace("#", "") : "a855f7";
  const n = parseInt(value, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

/** Neon palette for the app sidebar, derived from the chosen color. */
function neonVars(hex) {
  const safeHex = /^#?[0-9a-f]{6}$/i.test(hex || "") ? `#${hex.replace("#", "")}` : "#a855f7";
  const { r, g, b } = hexToRgb(safeHex);
  const { h, s, l } = hexToHsl(safeHex);
  const a = (alpha) => `rgba(${r}, ${g}, ${b}, ${alpha})`;
  const bright = `hsl(${h} ${Math.min(100, Math.max(60, s))}% ${Math.min(92, l + 26)}%)`;
  return {
    "--app-neon-solid": safeHex,
    "--app-neon-bright": bright,
    "--app-neon-icon": a(0.7),
    "--app-neon-section": a(0.85),
    "--app-neon-text-shadow": `0 0 8px ${a(1)}, 0 0 16px ${a(0.8)}, 0 0 32px ${a(0.6)}`,
    "--app-neon-subtitle-shadow": `0 0 6px ${a(1)}, 0 0 12px ${a(0.7)}`,
    "--app-neon-icon-glow": `drop-shadow(0 0 4px ${a(1)}) drop-shadow(0 0 8px ${a(0.6)})`,
    "--app-neon-icon-idle": `drop-shadow(0 0 3px ${a(0.8)}) drop-shadow(0 0 6px ${a(0.4)})`,
    "--app-neon-active-bg": `linear-gradient(90deg, ${a(0.35)} 0%, ${a(0.12)} 100%)`,
    "--app-neon-active-border": `2px solid ${a(1)}`,
    "--app-neon-active-shadow": `0 0 16px ${a(0.4)}, inset 0 0 12px ${a(0.08)}`,
    "--app-neon-active-text": `0 0 6px ${a(0.9)}, 0 0 12px ${a(0.5)}`,
    "--app-neon-separator": `linear-gradient(90deg, transparent, ${a(0.4)}, transparent)`,
  };
}

const SIDEBAR_NEON_RGB_KEYS = [
  "--sidebar-neon-foreground",
  "--sidebar-neon-text-foreground",
  "--sidebar-neon-text-shadow",
  "--sidebar-neon-icon-filter",
  "--sidebar-neon-indicator-background",
  "--sidebar-neon-indicator-border",
  "--sidebar-neon-indicator-shadow",
];

/** Neon palette driven by the animated CSS hue (no JS loop). */
function neonRgbVars() {
  const hue = "var(--sidebar-rgb-hue)";
  const a = (alpha) => `hsl(${hue} 100% 60% / ${alpha})`;
  return {
    "--app-neon-solid": `hsl(${hue} 100% 60%)`,
    "--app-neon-bright": `hsl(${hue} 100% 75%)`,
    "--app-neon-icon": a(0.7),
    "--app-neon-section": a(0.85),
    "--app-neon-text-shadow": `0 0 8px ${a(1)}, 0 0 16px ${a(0.8)}, 0 0 32px ${a(0.6)}`,
    "--app-neon-subtitle-shadow": `0 0 6px ${a(1)}, 0 0 12px ${a(0.7)}`,
    "--app-neon-icon-glow": `drop-shadow(0 0 4px ${a(1)}) drop-shadow(0 0 8px ${a(0.6)})`,
    "--app-neon-icon-idle": `drop-shadow(0 0 3px ${a(0.8)}) drop-shadow(0 0 6px ${a(0.4)})`,
    "--app-neon-active-bg": `linear-gradient(90deg, ${a(0.35)} 0%, ${a(0.12)} 100%)`,
    "--app-neon-active-border": `2px solid ${a(1)}`,
    "--app-neon-active-shadow": `0 0 16px ${a(0.4)}, inset 0 0 12px ${a(0.08)}`,
    "--app-neon-active-text": `0 0 6px ${a(0.9)}, 0 0 12px ${a(0.5)}`,
    "--app-neon-separator": `linear-gradient(90deg, transparent, ${a(0.4)}, transparent)`,
    "--sidebar-neon-foreground": `${hue} 100% 75%`,
    "--sidebar-neon-text-foreground": `${hue} 100% 92%`,
    "--sidebar-neon-text-shadow": `0 0 10px ${a(0.8)}, 0 0 20px ${a(0.5)}`,
    "--sidebar-neon-icon-filter": `drop-shadow(0 0 8px ${a(0.7)})`,
    "--sidebar-neon-indicator-background": `linear-gradient(90deg, ${a(0.35)} 0%, ${a(0.15)} 100%)`,
    "--sidebar-neon-indicator-border": a(0.85),
    "--sidebar-neon-indicator-shadow": `0 0 15px ${a(0.4)}`,
  };
}

function removeVars(keys) {
  const root = document.documentElement;
  keys.forEach((key) => root.style.removeProperty(key));
}

export function loadPrefs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw);
    if (parsed.customAccent && !parsed.customColor) {
      parsed.customColor = parsed.customAccent;
    }
    return { ...DEFAULT_PREFS, ...parsed };
  } catch {
    return DEFAULT_PREFS;
  }
}

function applyVars(vars) {
  const root = document.documentElement;
  Object.entries(vars).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
}

function hexToHsl(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) * 60; break;
      case g: h = ((b - r) / d + 2) * 60; break;
      case b: h = ((r - g) / d + 4) * 60; break;
    }
  }
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}

const ORIGINAL_BG_IMAGE = "/media/tuto-gaming/891f5968b_Gemini_Generated_Image_vsevw4vsevw4vsev.png";

export function applyTheme(prefs) {
  const mode = prefs.mode;
  const color = prefs.customColor || DEFAULT_PREFS.customColor;
  const { h, s, l } = hexToHsl(color);
  const channels = color.slice(1).match(/.{2}/g).map((channel) => {
    const value = parseInt(channel, 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  const lightCustom = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2] > 0.179;
  const vars = mode === "light" ? LIGHT_VARS : mode === "dark" ? SOLID_DARK_VARS : mode === "custom" && lightCustom ? LIGHT_VARS : DARK_VARS;
  applyVars(vars);
  const sidebarRgb = prefs.sidebar_rgb_enabled === true;
  if (sidebarRgb) {
    applyVars(neonRgbVars());
  } else {
    removeVars(SIDEBAR_NEON_RGB_KEYS);
    applyVars(neonVars(prefs.neonColor));
  }

  if (mode === "custom") {
    const customHsl = `${h} ${s}% ${l}%`;
    applyVars({
      "--background": customHsl,
      "--primary": customHsl,
      "--accent": customHsl,
      "--ring": customHsl,
      "--primary-foreground": lightCustom ? DARK_VARS["--primary-foreground"] : DARK_VARS["--foreground"],
      "--accent-foreground": lightCustom ? DARK_VARS["--accent-foreground"] : DARK_VARS["--foreground"],
    });
  }

  const pageColor = mode === "dark" ? "#000000" : mode === "light" ? "#F5F7FA" : mode === "custom" ? color : "#0a050f";
  let image = "none";
  if (mode === "original") {
    image = `linear-gradient(rgba(10,5,15,0.55), rgba(10,5,15,0.55)), url(${JSON.stringify(ORIGINAL_BG_IMAGE)})`;
  } else if (mode === "custom" && prefs.bgImageUrl) {
    const shade = 1 - (prefs.bgOpacity ?? 0.5);
    const tint = lightCustom ? "255,255,255" : "0,0,0";
    image = `linear-gradient(rgba(${tint},${shade}), rgba(${tint},${shade})), url(${JSON.stringify(prefs.bgImageUrl)})`;
  }

  document.getElementById("matrix-theme-bg")?.remove();
  const root = document.documentElement;
  const body = document.body;
  const app = document.getElementById("root");
  root.style.setProperty("--matrix-page-background", pageColor);
  root.style.setProperty("background-color", pageColor, "important");
  root.style.setProperty("background-image", "none", "important");
  const scheme = mode === "light" || (mode === "custom" && lightCustom) ? "light" : "dark";
  const moduleColor = /^#?[0-9a-f]{6}$/i.test(prefs.moduleNeonColor || "")
    ? `#${(prefs.moduleNeonColor || "").replace("#", "")}`
    : DEFAULT_PREFS.moduleNeonColor;
  const { r: moduleR, g: moduleG, b: moduleB } = hexToRgb(moduleColor);
  const moduleEnabled = prefs.moduleNeonEnabled !== false;
  const modulesRgb = prefs.modules_rgb_enabled === true && moduleEnabled;
  const parsedIntensity = Number(prefs.moduleNeonIntensity ?? 20);
  const moduleIntensity = Number.isFinite(parsedIntensity)
    ? Math.min(100, Math.max(0, parsedIntensity))
    : 20;
  const moduleStrength = moduleEnabled ? moduleIntensity / 100 : 0;
  const moduleAlpha = (alpha) => modulesRgb
    ? `hsl(var(--module-rgb-hue) 100% 60% / ${alpha})`
    : `rgba(${moduleR}, ${moduleG}, ${moduleB}, ${alpha})`;
  const moduleBorder = moduleEnabled
    ? moduleAlpha((scheme === "light" ? 0.25 : 0.32) + moduleStrength * (scheme === "light" ? 0.3 : 0.45))
    : scheme === "light"
      ? "rgba(15, 23, 42, 0.12)"
      : "rgba(255, 255, 255, 0.08)";
  const moduleBorderHover = moduleEnabled
    ? moduleAlpha((scheme === "light" ? 0.4 : 0.55) + moduleStrength * (scheme === "light" ? 0.3 : 0.45))
    : scheme === "light"
      ? "rgba(15, 23, 42, 0.2)"
      : "rgba(255, 255, 255, 0.16)";
  const moduleGlow = moduleEnabled
    ? moduleAlpha((scheme === "light" ? 0.08 : 0.22) + moduleStrength * (scheme === "light" ? 0.1 : 0.38))
    : "transparent";
  const moduleGlowStrong = moduleEnabled
    ? moduleAlpha((scheme === "light" ? 0.16 : 0.5) + moduleStrength * (scheme === "light" ? 0.14 : 0.5))
    : "transparent";
  const moduleGlowSoft = moduleEnabled
    ? moduleAlpha((scheme === "light" ? 0.05 : 0.12) + moduleStrength * (scheme === "light" ? 0.06 : 0.22))
    : "transparent";
  const moduleGlowInner = moduleEnabled
    ? moduleAlpha((scheme === "light" ? 0.03 : 0.03) + moduleStrength * (scheme === "light" ? 0.03 : 0.07))
    : "transparent";
  const moduleShadow = moduleEnabled
    ? `0 0 ${12 + moduleStrength * (scheme === "light" ? 14 : 20)}px ${moduleAlpha((scheme === "light" ? 0.04 : 0.16) + moduleStrength * (scheme === "light" ? 0.06 : 0.3))}`
    : "none";
  const moduleShadowHover = moduleEnabled
    ? `0 0 ${18 + moduleStrength * (scheme === "light" ? 16 : 24)}px ${moduleAlpha((scheme === "light" ? 0.08 : 0.24) + moduleStrength * (scheme === "light" ? 0.1 : 0.36))}, 0 0 ${36 + moduleStrength * (scheme === "light" ? 20 : 30)}px ${moduleAlpha((scheme === "light" ? 0.03 : 0.08) + moduleStrength * (scheme === "light" ? 0.05 : 0.12))}`
    : scheme === "light"
      ? "0 1px 3px rgba(15, 23, 42, 0.08)"
      : "0 0 12px rgba(255, 255, 255, 0.05)";
  applyVars({
    "--module-neon-enabled": moduleEnabled ? "1" : "0",
    "--module-neon-color": moduleColor,
    "--module-neon-rgb": `${moduleR} ${moduleG} ${moduleB}`,
    "--module-neon-intensity": String(moduleIntensity),
    "--module-border": moduleBorder,
    "--module-border-hover": moduleBorderHover,
    "--module-glow": moduleGlow,
    "--module-glow-strong": moduleGlowStrong,
    "--module-glow-soft": moduleGlowSoft,
    "--module-glow-inner": moduleGlowInner,
    "--module-shadow": moduleShadow,
    "--module-shadow-hover": moduleShadowHover,
  });
  root.classList.toggle("rgb-sidebar-active", sidebarRgb);
  root.classList.toggle("rgb-modules-active", modulesRgb);
  const hasImage = mode === "custom" && !!prefs.bgImageUrl;
  root.style.colorScheme = scheme;
  root.style.setProperty("--matrix-panel-opacity", String(prefs.panelOpacity ?? 0.8));
  root.style.setProperty("--matrix-panel-blur", `${prefs.bgBlur ?? 0}px`);
  root.setAttribute("data-matrix-scheme", scheme);
  root.setAttribute("data-matrix-bg", hasImage ? "image" : "none");
  const inShop = root.hasAttribute("data-matrix-shop");
  body.style.setProperty("background-color", inShop ? "#05030a" : pageColor, "important");
  body.style.setProperty("background-image", inShop ? "none" : image, "important");
  body.style.backgroundSize = "cover";
  body.style.backgroundPosition = "center";
  body.style.backgroundRepeat = "no-repeat";
  body.style.backgroundAttachment = "fixed";
  [root, body, app].filter(Boolean).forEach((element) => {
    element.setAttribute("data-matrix-theme", mode);
  });
  if (app) app.style.setProperty("background", "transparent", "important");
}

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [prefs, setPrefs] = useState(loadPrefs);
  const [hasCustomBg, setHasCustomBg] = useState(false);
  const [customBgChecked, setCustomBgChecked] = useState(false);
  const [profileReady, setProfileReady] = useState(false);
  const savedRef = useRef("");
  const saveTimer = useRef(null);

  useEffect(() => {
    applyTheme(prefs);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {}
  }, [prefs]);

  const checkCustomBg = useCallback(async () => {
    try {
      // Visiteur non connecté : aucun statut VIP à lire, pas d'appel utilisateur.
      if (!(await base44.auth.isAuthenticated())) {
        setHasCustomBg(false);
        setCustomBgChecked(true);
        setProfileReady(true);
        return;
      }
      const u = await base44.auth.me();
      const sub = u?.has_custom_bg || false;
      const until = u?.custom_bg_until;
      if (sub && u?.custom_theme_lifetime) {
        setHasCustomBg(true);
      } else if (sub && until) {
        setHasCustomBg(new Date(until) > new Date());
      } else {
        setHasCustomBg(sub);
      }
      // PrÃ©fÃ©rences de thÃ¨me enregistrÃ©es dans le profil : elles prennent le
      // dessus pour retrouver la mÃªme apparence sur un autre appareil.
      const stored = u?.theme_prefs;
      if (stored && typeof stored === "object") {
        const local = loadPrefs();
        const merged = { ...local, ...stored };
        // Le RGB ne doit jamais écraser la couleur fixe locale en cours d'utilisation.
        if (local.sidebar_rgb_enabled === true) merged.neonColor = local.neonColor;
        if (local.modules_rgb_enabled === true) merged.moduleNeonColor = local.moduleNeonColor;
        savedRef.current = JSON.stringify(merged);
        setPrefs(merged);
      }
    } catch {}
    setCustomBgChecked(true);
    setProfileReady(true);
  }, []);

  // Sauvegarde du thÃ¨me (localStorage immÃ©diat + profil utilisateur diffÃ©rÃ©).
  useEffect(() => {
    if (!profileReady) return;
    const payload = JSON.stringify(prefs);
    if (payload === savedRef.current) return;
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(async () => {
      savedRef.current = payload;
      try {
        if (!(await base44.auth.isAuthenticated())) return;
        await base44.auth.updateMe({ theme_prefs: prefs });
      } catch {}
    }, 700);
    return () => clearTimeout(saveTimer.current);
  }, [prefs, profileReady]);

  useEffect(() => {
    checkCustomBg();
  }, [checkCustomBg]);

  const updatePrefs = useCallback((partial) => {
    setPrefs((prev) => ({ ...prev, ...partial }));
  }, []);

  const value = useMemo(
    () => ({ prefs, updatePrefs, hasCustomBg, customBgChecked, refreshCustomBg: checkCustomBg }),
    [prefs, updatePrefs, hasCustomBg, customBgChecked, checkCustomBg]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    // Fallback so components rendered outside the provider still work.
    return {
      prefs: loadPrefs(),
      updatePrefs: () => {},
      hasCustomBg: false,
      customBgChecked: true,
      refreshCustomBg: async () => {},
    };
  }
  return ctx;
}

export function initTheme() {
  applyTheme(loadPrefs());
  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    const root = document.documentElement;
    // Ne pas réappliquer un thème extérieur pendant une animation RGB active.
    if (root.classList.contains("rgb-sidebar-active") || root.classList.contains("rgb-modules-active")) return;
    applyTheme(loadPrefs());
  });
}