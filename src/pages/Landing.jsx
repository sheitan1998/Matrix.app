import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import AuthModal from "@/components/landing/AuthModal";
import Sidebar from "@/components/layout/Sidebar";
import LandingFooter from "@/components/landing/LandingFooter";
import FaqPanel from "@/components/landing/FaqPanel";
import ThemeModal from "@/components/landing/ThemeModal";
import LandingSEO from "@/components/landing/LandingSEO";
import PlatformCard from "@/components/landing/PlatformCard";
import ModuleCarousel from "@/components/landing/ModuleCarousel";
import useHomePreferences from "@/hooks/useHomePreferences";
import useHomeCarousel from "@/hooks/useHomeCarousel";
import { defaultCarouselDuration } from "@/lib/homeCarousel";
import { resolveCreatorVisuals } from "@/lib/creatorDefaults";
import { User, Sparkles, Twitch, ArrowRight } from "lucide-react";

const LOGO_BASE = "https://base44.app/api/apps/69e14a987a927963a9924d5a/files/mp/public/69e14a987a927963a9924d5a/";

// Dernières fiches chargées, réutilisées immédiatement au retour sur l'accueil.
let landingLatestCache = { server: undefined, creator: undefined };

const YOUTUBE_CARD = {
  path: "/stream",
  label: "YouTube",
  desc: "Vidéos, lives, shorts. Crée ta chaîne et partage ton contenu.",
  ariaLabel: "YouTube — Vidéos, lives, shorts",
  mediaAlt: "YouTube — Vidéos, lives, shorts",
  heightClass: "h-16",
  hideTextByDefault: true,
  iconUrl: "/media/tuto-gaming/c4e71cf23_yt_icon_red_digital.png",
  color: "#FF0000",
};
const TWITCH_CARD = {
  path: "/twitch",
  label: "Twitch",
  desc: "Streams en direct, clips, discussions et rencontres.",
  ariaLabel: "Twitch — Streams en direct, clips, discussions",
  mediaAlt: "Twitch — Streams en direct, clips, discussions",
  heightClass: "h-16",
  hideTextByDefault: true,
  color: "#9146FF",
  Icon: Twitch,
};
const NEXUS_GAME_CARD = {
  path: "/nexus-game",
  label: "Nexus Game",
  desc: "Roulette, machines à sous, blackjack et plus encore.",
  ariaLabel: "Nexus Game — Jeux de casino",
  mediaAlt: "Nexus Game — Roulette, machines à sous, blackjack",
  heightClass: "h-48",
  color: "#F59E0B",
  bannerUrl: "/media/home/card-nexus-game.png",
};
const TUTO_GAMING_CARD = {
  path: "/tuto-gaming",
  label: "Tuto Gaming Entraide",
  desc: "Guides, astuces, entraide et base de connaissances pour tous les jeux.",
  ariaLabel: "Tuto Gaming Entraide — Guides et astuces",
  mediaAlt: "Tuto Gaming Entraide — Guides et astuces de jeux",
  heightClass: "h-48",
  color: "#BF5AF2",
  bannerUrl: "/media/home/card-tuto-gaming.png",
};
const BEST_SERVEUR_CARD = { path: "/best-serveurs", label: "Best Serveur", desc: "Trouve des joueurs, recrute ou explore des serveurs de jeu.", color: "#8a4fff", logoUrl: `${LOGO_BASE}994590848_a2c9d5d40_BadgenonfuturisteBestServeur.png` };
const BEST_CREATOR_CARD = { path: "/best-creator", label: "Best Creator", desc: "Explore et vote pour les meilleurs créateurs de contenu.", color: "#a855f7", Icon: Sparkles };
const NEXUS_CARD = {
  path: "/nexus",
  label: "Nexus",
  desc: "Discute, réagis, commente. Rejoins ou crée des salons vocaux.",
  ariaLabel: "Nexus — Discussions et salons vocaux",
  mediaAlt: "Nexus — Salons vocaux et discussions",
  heightClass: "h-36",
  color: "#3B82F6",
  bannerUrl: "/media/home/card-nexus.png",
  bannerPosition: "50% 18%",
};

function BestModule({ path, label, image, color, loading, latestName, latestTo, latestLogo, latestBanner, emptyText, carousel }) {
  const [hovered, setHovered] = useState(false);
  const hideText = carousel?.config?.hide_text === true;
  return (
    <div
      className="module-neon group rounded-2xl overflow-hidden flex flex-col"
      style={{ background: "hsl(var(--card))" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link to={path} aria-label={label} className="block relative aspect-[3/1] bg-black overflow-hidden">
        <ModuleCarousel
          media={carousel?.media}
          config={carousel?.config}
          alt={label}
          paused={hovered}
          fallback={
            <img src={image} alt={label} loading="eager" fetchPriority="high" className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105" />
          }
          overlay={<div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent" />}
        />
      </Link>
      {!hideText && (
      <div className="p-3 min-h-[64px]">
        <p className="text-[10px] font-black uppercase tracking-wider text-foreground/60 mb-1.5">Dernier inscrit</p>
        {loading ?
        <div className="h-16 rounded-xl bg-foreground/10" aria-busy="true" /> :
        latestName && latestTo ?
        <Link
          to={latestTo}
          className="relative flex items-center gap-3 rounded-xl overflow-hidden p-2.5 min-h-[64px] hover:brightness-110 transition"
          style={{ border: `1px solid ${color}55`, background: `linear-gradient(135deg, ${color}33, hsl(var(--muted)))` }}>
            {latestBanner &&
          <>
                <img src={latestBanner} alt="" loading="eager" onError={(e) => { e.currentTarget.style.display = "none"; }} className="absolute inset-0 w-full h-full object-cover" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
              </>
          }
            <div
            className="relative w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center text-sm font-black text-white shrink-0"
            style={{ background: `linear-gradient(135deg, ${color}, #1a0a2e)`, border: `1px solid ${color}aa` }}>
              {latestLogo ?
            <img src={latestLogo} alt="" loading="eager" onError={(e) => { e.currentTarget.style.display = "none"; }} className="w-full h-full object-cover" /> :
            latestName.charAt(0).toUpperCase()}
            </div>
            <span className={`relative flex-1 truncate text-sm font-black ${latestBanner ? "text-white" : "text-foreground"}`} style={latestBanner ? { color: "#fff" } : undefined}>{latestName}</span>
            <ArrowRight className="relative w-4 h-4 shrink-0" style={{ color: latestBanner ? "#fff" : color }} aria-hidden="true" />
          </Link> :
        <p className="text-xs text-foreground/60">{emptyText}</p>
        }
      </div>)}
    </div>);
}

export default function Landing() {  const nav = useNavigate();
  const { isModuleVisible } = useHomePreferences();
  const { mediaByUniverse, configByUniverse } = useHomeCarousel();
  const carouselFor = (key) => {
    const config = configByUniverse[key];
    const defaultHideText = key === "youtube" || key === "twitch";
    return {
      media: mediaByUniverse[key] || [],
      config: {
        autoplay: config?.autoplay !== false,
        duration_seconds: Number(config?.duration_seconds) || defaultCarouselDuration(key),
        hide_text: config?.hide_text ?? defaultHideText,
      },
    };
  };
  const [latestServer, setLatestServer] = useState(landingLatestCache.server);
  const [latestCreator, setLatestCreator] = useState(landingLatestCache.creator);
  const [user, setUser] = useState(null);
  const [showAuth, setShowAuth] = useState(false);
  const [showFaq, setShowFaq] = useState(false);
  const [showTheme, setShowTheme] = useState(false);
  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
    const load = () => {
      base44.entities.ServerAd.filter({ type: "server" }, "-created_date", 1)
        .then((r) => {
          const value = (r?.items || r)?.[0] || null;
          landingLatestCache.server = value;
          setLatestServer(value);
        }).catch(() => setLatestServer((prev) => prev === undefined ? null : prev));
      base44.entities.CreatorChannel.list("-created_date", 1)
        .then((r) => {
          const value = (r?.items || r)?.[0] || null;
          landingLatestCache.creator = value;
          setLatestCreator(value);
        }).catch(() => setLatestCreator((prev) => prev === undefined ? null : prev));
    };
    load();
    const onVisible = () => { if (document.visibilityState === "visible") load(); };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", load);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", load);
    };
  }, []);

  const showBestCreator = isModuleVisible("best_creator");
  const showBestServer = isModuleVisible("best_server");
  const showBestAside = showBestCreator || showBestServer;
  const heroCarousel = carouselFor("hero");
  const hideHeroText = heroCarousel.config?.hide_text === true;

  return (
    <div className="min-h-screen relative overflow-y-auto overflow-x-hidden flex bg-transparent">
      {/* The global body background is the only wallpaper layer. */}
      {/* Sidebar */}
      <Sidebar noTopbar />

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col min-w-0 px-4 sm:px-6 lg:px-8 py-4">
        {/* Top bar */}
        <header className="flex items-center justify-between mb-6 lg:mb-8">
          <div className="lg:hidden pl-12">
            <div className="text-xl font-black text-foreground leading-none">MATRIX</div>
            <p className="text-[9px] tracking-[0.25em] uppercase text-foreground/40 font-mono">Explorez la plateforme</p>
          </div>
          <div className="hidden lg:block" />

          <div className="flex items-center gap-3">
            {!user &&
            <motion.button
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => setShowAuth(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-full tap-sm shrink-0"
              style={{ border: "1.5px solid hsl(var(--border))", background: "hsl(var(--card))" }}>
              
                <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: "hsl(var(--muted))" }}>
                  <User className="w-3.5 h-3.5" style={{ color: "hsl(var(--muted-foreground))" }} />
                </div>
                <span className="text-xs font-bold text-foreground">Se connecter</span>
              </motion.button>
            }
          </div>
        </header>

        <div className={`grid grid-cols-1 ${showBestAside ? "lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]" : ""} gap-6 items-start`}>
          <div className="min-w-0">
            {/* Compact hero */}
            <section
              className="module-neon group relative w-full mb-6 rounded-2xl p-5 sm:p-8 overflow-hidden min-h-[200px] sm:min-h-[240px] flex flex-col justify-center"
              style={{ background: "#0a050f" }}>
              <ModuleCarousel
                media={heroCarousel.media}
                config={heroCarousel.config}
                alt=""
                priority
                fallback={<img src="/media/home/hero-gaming-room.png" alt="" aria-hidden="true" loading="eager" fetchPriority="high" className="absolute inset-0 w-full h-full object-cover object-center" />}
                overlay={<div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(10,5,15,0.92) 0%, rgba(10,5,15,0.72) 55%, rgba(10,5,15,0.4) 100%)" }} />}
              />
              <div className="relative z-10 max-w-xl pointer-events-none">
              <h1 className="text-xl sm:text-3xl font-black leading-tight text-white" style={{ color: "#fff", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>
                Tout ton univers gaming et streaming au même endroit
              </h1>
              {!hideHeroText && (
                <>
              <p className="mt-2 text-sm text-white/85" style={{ color: "rgba(255,255,255,0.85)", textShadow: "0 1px 6px rgba(0,0,0,0.8)" }}>
                Streams, serveurs, guides et mini-jeux : explore tout Matrix en un clic.
              </p>
              <span
                className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold text-white select-none cursor-default"
                style={{ color: "#fff", background: "linear-gradient(135deg,#8a4fff,#a855f7)", boxShadow: "0 0 12px rgba(168,85,247,0.45)" }}>
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" /> Explorer Matrix
              </span>
                </>
              )}
              </div>
            </section>

            {/* Platform cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 items-stretch gap-3">
              {isModuleVisible("nexus_youtube") && <PlatformCard item={YOUTUBE_CARD} carousel={carouselFor("youtube")} compact onClick={() => nav(YOUTUBE_CARD.path)} />}
              {isModuleVisible("twitch") && <PlatformCard item={TWITCH_CARD} carousel={carouselFor("twitch")} compact onClick={() => nav(TWITCH_CARD.path)} />}
              {isModuleVisible("nexus_game") && <PlatformCard item={NEXUS_GAME_CARD} carousel={carouselFor("nexus_game")} compact onClick={() => nav(NEXUS_GAME_CARD.path)} />}
              {isModuleVisible("tuto_gaming") && <PlatformCard item={TUTO_GAMING_CARD} carousel={carouselFor("tuto_gaming")} compact onClick={() => nav(TUTO_GAMING_CARD.path)} />}
              {isModuleVisible("nexus") && (
                <div className="sm:col-span-2">
                  <PlatformCard item={NEXUS_CARD} carousel={carouselFor("nexus")} compact onClick={() => nav(NEXUS_CARD.path)} />
                </div>
              )}
            </div>
          </div>

          {/* Best modules */}
          {showBestAside && (
            <aside aria-label="Best Creator et Best Serveur" className="min-w-0 flex flex-col gap-4">
              {showBestCreator && (
                <BestModule
                  path="/best-creator"
                  label="Best Creator"
                  image="/media/best-creator-banner.png"
                  color="#a855f7"
                  loading={latestCreator === undefined}
                  latestName={latestCreator?.name}
                  latestTo={latestCreator ? `/createur/${latestCreator.slug || latestCreator.id}` : null}
                  latestLogo={latestCreator ? resolveCreatorVisuals(latestCreator).avatar_url : null}
                  latestBanner={latestCreator ? resolveCreatorVisuals(latestCreator).banner_url : null}
                  carousel={carouselFor("best_creator")}
                  emptyText="Aucun créateur inscrit pour le moment." />
              )}
              {showBestServer && (
                <BestModule
                  path="/best-serveurs"
                  label="Best Serveur"
                  image="/media/best-server-banner.jpg"
                  color="#8a4fff"
                  loading={latestServer === undefined}
                  latestName={latestServer?.title}
                  latestTo={latestServer ? `/servers/${latestServer.slug || latestServer.id}` : null}
                  latestLogo={latestServer?.logo_url || latestServer?.profile_image || latestServer?.server_icon}
                  latestBanner={latestServer?.banner_url || latestServer?.cover_image}
                  carousel={carouselFor("best_server")}
                  emptyText="Aucun serveur inscrit pour le moment." />
              )}
            </aside>
          )}
        </div>
        {/* SEO content */}
        <LandingSEO />

        {/* Footer */}
        <LandingFooter />

        {/* Main navigation links (crawlable) */}
        <nav aria-label="Explorer Matrix Hub" className="mt-6">
          <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {[
            { to: "/stream", label: "Streaming" },
            { to: "/twitch", label: "Twitch" },
            { to: "/nexus", label: "Nexus" },
            { to: "/nexus-game", label: "Nexus Game" },
            { to: "/best-serveurs", label: "Best Serveur" },
            { to: "/best-creator", label: "Best Creator" },
            { to: "/tuto-gaming", label: "Tuto Gaming" },
            { to: "/fortnite-maps", label: "Fortnite Maps" }].
            map((link) =>
            <li key={link.to}>
                <Link to={link.to} className="text-[11px] text-foreground/50 hover:text-foreground/80 transition">{link.label}</Link>
              </li>
            )}
          </ul>
        </nav>

        {/* Legal footer */}
        <footer className="mt-4 flex flex-col items-center gap-3 pt-4">
          <div className="flex items-center gap-4">
            <Link to="/about" className="text-[11px] text-foreground/40 hover:text-foreground/70 transition tap-sm">À propos</Link>
            <Link to="/contact" className="text-[11px] text-foreground/40 hover:text-foreground/70 transition tap-sm">Contact</Link>
            <Link to="/privacy" className="text-[11px] text-foreground/40 hover:text-foreground/70 transition tap-sm">Politique de Confidentialité</Link>
          </div>
          <p className="text-[10px] text-foreground/30 font-mono">© 2026 MATRIX. TOUS DROITS RÉSERVÉS.</p>
        </footer>
      </div>

      <AuthModal open={showAuth} onClose={() => setShowAuth(false)} />
      <FaqPanel open={showFaq} onClose={() => setShowFaq(false)} />
      <ThemeModal open={showTheme} onClose={() => setShowTheme(false)} />
    </div>);

}