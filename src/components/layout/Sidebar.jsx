import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Clapperboard,
  TrendingUp,
  ShoppingBag,
  User,
  Trophy,
  Wrench,
  Moon,
  Sun,
  Palette,
  HelpCircle,
  Globe,
  Check,
  Crown,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldCheck,
  Sparkles,
  Menu,
  X } from
"lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/hooks/useTheme";
import { LANGUAGES, getPreferredLanguage, changeLanguage } from "@/lib/languagePreference";
import { base44 } from "@/api/base44Client";
import { toast } from "sonner";
import ThemeModal from "@/components/landing/ThemeModal";
import FaqPanel from "@/components/landing/FaqPanel";
import SidebarQuickActions from "@/components/layout/SidebarQuickActions";
import AdvancedSidebarItem from "@/components/layout/AdvancedSidebarItem";
import { useRegisterSidebar } from "@/hooks/useSidebarPresence";
import { useAuth } from "@/lib/AuthContext";

// Neon colors come from the user's theme preference (--app-neon-* variables).
const NEON_TEXT_SHADOW = "var(--app-neon-text-shadow)";
const NEON_SUBTITLE_SHADOW = "var(--app-neon-subtitle-shadow)";
const NEON_ICON_GLOW = "var(--app-neon-icon-glow)";
const NEON_ACTIVE_BG = "var(--app-neon-active-bg)";
const NEON_ACTIVE_BORDER = "var(--app-neon-active-border)";
const NEON_ACTIVE_SHADOW = "var(--app-neon-active-shadow)";
const NEON_ACTIVE_TEXT = "var(--app-neon-active-text)";
const NEON_SEPARATOR = "var(--app-neon-separator)";
const NEON_SECTION_COLOR = "var(--app-neon-section)";
const NEON_ICON_IDLE = "var(--app-neon-icon-idle)";
const NEON_ICON_COLOR = "var(--app-neon-icon)";
const NEON_ICON_BRIGHT = "var(--app-neon-bright)";

// Light mode overrides — clean, high-contrast, no neon glow
const LIGHT_SIDEBAR_BG = "#ffffff";
const LIGHT_SIDEBAR_TEXT = "#111827";
const LIGHT_SIDEBAR_MUTED = "#6b7280";
const LIGHT_SECTION_COLOR = "var(--app-neon-solid)";
const LIGHT_SEPARATOR = "var(--app-neon-separator)";
const LIGHT_ACTIVE_BG = "var(--app-neon-active-bg)";
const LIGHT_ACTIVE_BORDER = "var(--app-neon-active-border)";

const COLLAPSE_KEY = "matrix_sidebar_collapsed";

function useCollapsed() {
  const [collapsed, setCollapsed] = useState(() => {
    try {return localStorage.getItem(COLLAPSE_KEY) === "1";} catch {return false;}
  });
  const toggle = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {localStorage.setItem(COLLAPSE_KEY, next ? "1" : "0");} catch {}
      return next;
    });
  };
  return { collapsed, toggle };
}

const SECTIONS = [
{
  title: "Navigation",
  items: [
  { to: "/", label: "Accueil", icon: Home },
  { to: "/matrix-ai", label: "Matrix AI", icon: Sparkles },
  { to: "/video-studio", label: "Montage Vidéo", icon: Clapperboard },
  { to: "/progression", label: "Niveaux/Progressions", icon: TrendingUp, authOnly: true }]

},
{
  title: "Mes Outils",
  items: [
  { to: "/boutique-matrix", label: "Boutique", icon: ShoppingBag },
  { to: "/outils", label: "Outils", icon: Wrench },
  { faq: true, label: "FAQ", icon: HelpCircle }]

},
{
  title: "Mon compte",
  quickActions: true,
  items: [
  { to: "/mon-profil", label: "Mon profil", icon: User },
  { to: "/progression", label: "Classement", icon: Trophy, authOnly: true }]

}];


function NavItem({ to, label, icon: Icon, active, collapsed, faq, onFaq, isLight }) {
  const [hovered, setHovered] = useState(false);
  const glow = active || hovered;

  const handleClick = (e) => {
    if (faq) {
      e.preventDefault();
      onFaq?.();
    }
  };

  const iconColor = isLight
    ? (glow ? "var(--app-neon-solid)" : "var(--app-neon-icon)")
    : (glow ? NEON_ICON_BRIGHT : NEON_ICON_COLOR);
  const iconFilter = glow ? NEON_ICON_GLOW : NEON_ICON_IDLE;

  const link =
  <>
      <Icon
      className="w-[18px] h-[18px] shrink-0 transition-colors"
      style={{ color: iconColor, filter: iconFilter }} />

      <span className={cn("truncate transition-all duration-200 overflow-hidden", collapsed ? "w-0 opacity-0" : "w-auto opacity-100")}>
        {label}
      </span>
    </>;

  const className = cn(
    "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border border-transparent",
    collapsed && "justify-center px-0",
    isLight
      ? (glow ? "text-gray-900" : "text-gray-600")
      : (glow ? "text-white" : "text-muted-foreground")
  );
  const style = glow
    ? isLight
      ? { background: LIGHT_ACTIVE_BG, borderLeft: collapsed ? undefined : LIGHT_ACTIVE_BORDER, boxShadow: NEON_ACTIVE_SHADOW }
      : { background: NEON_ACTIVE_BG, borderLeft: collapsed ? undefined : NEON_ACTIVE_BORDER, boxShadow: NEON_ACTIVE_SHADOW, textShadow: NEON_ACTIVE_TEXT }
    : isLight
      ? { background: hovered ? "rgba(0,0,0,0.04)" : undefined }
      : undefined;

  if (faq) {
    return (
      <button type="button" onClick={handleClick} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} className={className} style={style} title={collapsed ? label : undefined}>
        {link}
      </button>);
  }

  return (
    <Link to={to} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} className={className} style={style} title={collapsed ? label : undefined}>
      {link}
    </Link>);

}

const THEME_ICONS = { original: Palette, dark: Moon, light: Sun, custom: Crown };

function ThemeSelectorItem({ collapsed, isLight }) {
  const { prefs } = useTheme();
  const [open, setOpen] = useState(false);
  const CurrentIcon = THEME_ICONS[prefs.mode] || Palette;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn("flex w-full items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border border-transparent", isLight ? "text-gray-600 hover:text-gray-900 hover:bg-black/5" : "text-muted-foreground hover:text-white hover:bg-white/5", collapsed && "justify-center px-0")}
        title={collapsed ? "Thème" : undefined}>
        <CurrentIcon className="w-[18px] h-[18px] shrink-0" style={{ color: NEON_ICON_COLOR, filter: NEON_ICON_IDLE }} />
        <span className={cn("truncate transition-all duration-200 overflow-hidden", collapsed ? "w-0 opacity-0" : "w-auto opacity-100")}>Thème</span>
      </button>
      <ThemeModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function LanguageToggleItem({ collapsed, isLight }) {
  const [open, setOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState(getPreferredLanguage);
  const [saving, setSaving] = useState(false);

  const selectLanguage = async (code) => {
    if (saving || code === currentLang) {setOpen(false);return;}
    setSaving(true);
    try {
      if (await base44.auth.isAuthenticated()) await base44.auth.updateMe({ interface_language: code });
      setCurrentLang(code);
      changeLanguage(code);
      setOpen(false);
    } catch {
      toast.error("Impossible de changer la langue");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={cn("flex w-full items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border border-transparent", isLight ? "text-gray-600 hover:text-gray-900 hover:bg-black/5" : "text-muted-foreground hover:text-white hover:bg-white/5", collapsed && "justify-center px-0")}
        title={collapsed ? "Langue" : undefined}>

        <Globe className="w-[18px] h-[18px] shrink-0" style={{ color: NEON_ICON_COLOR, filter: NEON_ICON_IDLE }} />
        <span className={cn("truncate transition-all duration-200 overflow-hidden", collapsed ? "w-0 opacity-0" : "w-auto opacity-100")}>Langue</span>
      </button>
      {open &&
      <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute left-0 bottom-full mb-2 w-44 rounded-xl overflow-hidden shadow-2xl z-50" style={{ background: "hsl(var(--popover))", border: "1px solid rgba(168, 85, 247, 0.2)" }}>
            <p className="px-3 py-2 text-[10px] font-black uppercase tracking-widest border-b border-white/5" style={{ color: NEON_SECTION_COLOR }}>Langue</p>
            <div className="max-h-56 overflow-y-auto no-scrollbar">
              {LANGUAGES.map((lang) =>
            <button key={lang.code} disabled={saving} onClick={() => selectLanguage(lang.code)} className="flex w-full items-center gap-2 px-3 py-2 hover:bg-white/5 transition text-left disabled:opacity-50">
                  <span className="text-base">{lang.flag}</span>
                  <span className="flex-1 text-xs font-semibold text-foreground">{lang.label}</span>
                  {currentLang === lang.code && <Check className="w-3.5 h-3.5 text-purple-400" />}
                </button>
            )}
            </div>
          </div>
        </>
      }
    </div>);

}

function SectionSeparator({ title, collapsed, isLight }) {
  const separatorBg = isLight ? LIGHT_SEPARATOR : NEON_SEPARATOR;
  const sectionColor = isLight ? LIGHT_SECTION_COLOR : NEON_SECTION_COLOR;
  const sectionShadow = NEON_SUBTITLE_SHADOW;
  if (collapsed) return <div className="h-px my-3 mx-2" style={{ background: separatorBg }} />;
  return (
    <>
      <div className="h-px my-3" style={{ background: separatorBg }} />
      <p className="px-3 text-[10px] font-bold uppercase tracking-wider mb-1" style={{ color: sectionColor, textShadow: sectionShadow }}>
        {title}
      </p>
    </>);

}

export default function Sidebar({ noTopbar = false }) {
  const { pathname } = useLocation();
  const isActive = (to) => pathname === to;
  const { collapsed, toggle } = useCollapsed();
  const [faqOpen, setFaqOpen] = useState(false);
  useRegisterSidebar();
  const { user, isAuthenticated } = useAuth();
  const isAdmin = user?.role === "admin";
  const { prefs } = useTheme();
  const isLight = prefs.mode === "light" || (prefs.mode === "custom" && (() => {
    const color = prefs.customColor || "#1a0a2e";
    const channels = color.slice(1).match(/.{2}/g).map((c) => parseInt(c, 16) / 255);
    const l = (0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]);
    return l > 0.179;
  })());

  const positionClass = noTopbar ? "top-0 h-screen" : "top-16 h-[calc(100vh-64px)]";
  const sidebarBg = isLight ? LIGHT_SIDEBAR_BG : "rgba(10, 8, 15, 0.6)";
  const logoColor = isLight ? "#111827" : "#ffffff";
  const logoShadow = NEON_TEXT_SHADOW;
  const subtitleColor = isLight ? "var(--app-neon-solid)" : NEON_ICON_BRIGHT;
  const subtitleShadow = NEON_SUBTITLE_SHADOW;
  const collapseBtnColor = NEON_ICON_COLOR;
  const collapseBtnHoverBg = isLight ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.1)";
  const collapseBtnHoverColor = isLight ? "#111827" : "#ffffff";
  const collapseIconFilter = NEON_ICON_IDLE;

  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => { setMobileOpen(false); }, [pathname]);
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (e) => { if (e.key === "Escape") setMobileOpen(false); };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const renderContent = (collapsed, mobile) => (
    <>
      {/* Collapse toggle (desktop) / close button (mobile) */}
      {mobile &&
      <button
        type="button"
        onClick={() => setMobileOpen(false)}
        className="absolute top-3 right-3 z-20 flex h-8 w-8 items-center justify-center rounded-lg"
        style={{ color: collapseBtnColor }}
        aria-label="Fermer le menu">
        <X className="w-5 h-5" style={{ filter: collapseIconFilter }} />
      </button>
      }
      {!mobile &&
      <button
        type="button"
        onClick={toggle}
        className="absolute top-3 right-3 z-20 flex h-7 w-7 items-center justify-center rounded-lg transition"
        style={{ color: collapseBtnColor }}
        onMouseEnter={(e) => { e.currentTarget.style.background = collapseBtnHoverBg; e.currentTarget.style.color = collapseBtnHoverColor; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = collapseBtnColor; }}
        title={collapsed ? "Étendre la sidebar" : "Rétracter la sidebar"}>

        {collapsed ? <PanelLeftOpen className="w-4 h-4" style={{ filter: collapseIconFilter }} /> : <PanelLeftClose className="w-4 h-4" style={{ filter: collapseIconFilter }} />}
      </button>
      }

      {/* Logo + Subtitle */}
      <div className="px-3 pb-4 mb-1">
        <div className="text-2xl font-black tracking-tight" style={{ color: logoColor, textShadow: logoShadow }}>
          {collapsed ? "M" : "MATRIX"}
        </div>
        {!collapsed &&
        <p className="text-[10px] font-semibold uppercase tracking-widest mt-0.5" style={{ color: subtitleColor, textShadow: subtitleShadow }}>
            Explorez la plateforme
          </p>
        }
      </div>

      {/* Navigation sections */}
      {SECTIONS.map((section, sIndex) =>
      <React.Fragment key={section.title}>
          {sIndex === 0 ?
        collapsed ? <div className="h-px my-3 mx-2" style={{ background: isLight ? LIGHT_SEPARATOR : NEON_SEPARATOR }} /> :
        <p className="px-3 text-[10px] font-bold uppercase tracking-wider mb-1" style={{ color: isLight ? LIGHT_SECTION_COLOR : NEON_SECTION_COLOR, textShadow: NEON_SUBTITLE_SHADOW }}>
                {section.title}
              </p> :


        <SectionSeparator title={section.title} collapsed={collapsed} isLight={isLight} />
        }
          <div className="flex flex-col gap-0.5">
            {section.items.filter((item) => !item.authOnly || isAuthenticated).map((item) =>
          <div key={(item.to || item.label) + (item.faq ? "_faq" : "")} className="group">
                <NavItem {...item} active={item.to ? isActive(item.to) : false} collapsed={collapsed} faq={item.faq} onFaq={() => setFaqOpen(true)} isLight={isLight} />
              </div>
          )}
            {section.quickActions && <SidebarQuickActions collapsed={collapsed} isLight={isLight} />}
          </div>
        </React.Fragment>
      )}

      {/* Toggles section */}
      <SectionSeparator title="Réglages" collapsed={collapsed} isLight={isLight} />
      <div className="flex flex-col gap-0.5">
        <ThemeSelectorItem collapsed={collapsed} isLight={isLight} />
        <LanguageToggleItem collapsed={collapsed} isLight={isLight} />
      </div>

      {/* Live */}
      <div className="mt-auto pt-4 space-y-3">
        {isAdmin &&
        <NavItem
          to="/admin"
          label="Panel Admin"
          icon={ShieldCheck}
          active={isActive("/admin")}
          collapsed={collapsed}
          isLight={isLight} />

        }

        <AdvancedSidebarItem collapsed={collapsed} isLight={isLight} />
      </div>

    </>
  );

  return (
    <>
      <aside
        className={cn("hidden lg:flex flex-col shrink-0 border-r border-border sticky z-30 overflow-y-auto scrollbar-thin py-4 px-3 gap-0.5 transition-all duration-300", positionClass)}
        style={{ width: collapsed ? 64 : 256, background: sidebarBg, backdropFilter: isLight ? "none" : "blur(12px)" }}>
        {renderContent(collapsed, false)}
      </aside>

      {/* Mobile trigger */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className={cn("lg:hidden fixed left-3 z-30 flex h-10 w-10 items-center justify-center rounded-xl border border-border shadow-lg", noTopbar ? "top-3" : "top-[72px]")}
        style={{ background: sidebarBg === "#ffffff" ? "#ffffff" : "rgba(10, 8, 15, 0.85)", color: NEON_ICON_COLOR, backdropFilter: "blur(8px)" }}
        aria-label="Ouvrir le menu"
        aria-expanded={mobileOpen}>
        <Menu className="w-5 h-5" style={{ filter: NEON_ICON_IDLE }} />
      </button>

      {/* Mobile drawer */}
      {mobileOpen &&
      <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} aria-hidden="true" />
          <aside
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          className="absolute left-0 top-0 h-full w-[280px] max-w-[85vw] flex flex-col overflow-y-auto scrollbar-thin py-4 px-3 gap-0.5 border-r border-border shadow-2xl"
          style={{ background: isLight ? LIGHT_SIDEBAR_BG : "rgba(10, 8, 15, 0.97)" }}>
            {renderContent(false, true)}
          </aside>
        </div>
      }

      <FaqPanel open={faqOpen} onClose={() => setFaqOpen(false)} />
    </>);

}