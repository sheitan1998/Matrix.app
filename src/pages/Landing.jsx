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
import { User, Sparkles, Twitch, ArrowRight } from "lucide-react";

const LOGO_BASE = "https://base44.app/api/apps/69e14a987a927963a9924d5a/files/mp/public/69e14a987a927963a9924d5a/";

const YOUTUBE_CARD = { path: "/stream", label: "YouTube", desc: "Vidéos, lives, shorts. Crée ta chaîne et partage ton contenu.", iconUrl: "/media/tuto-gaming/c4e71cf23_yt_icon_red_digital.png", color: "#FF0000" };
const TWITCH_CARD = { path: "/twitch", label: "Twitch", desc: "Streams en direct, clips, discussions et rencontres.", color: "#9146FF", Icon: Twitch };
const NEXUS_GAME_CARD = { path: "/nexus-game", label: "Nexus Game", desc: "Roulette, machines à sous, blackjack et plus encore.", color: "#F59E0B", logoUrl: `${LOGO_BASE}9556b64f1_bc107644a_EmblmedorNexusGamefuturiste.png` };
const TUTO_GAMING_CARD = { path: "/tuto-gaming", label: "Tuto Gaming Entraide", desc: "Guides, astuces, entraide et base de connaissances pour tous les jeux.", color: "#BF5AF2", logoUrl: `${LOGO_BASE}8f647df05_0706208c7_EmblmenonTutosGamingunerquicklich.png` };
const BEST_SERVEUR_CARD = { path: "/best-serveurs", label: "Best Serveur", desc: "Trouve des joueurs, recrute ou explore des serveurs de jeu.", color: "#8a4fff", logoUrl: `${LOGO_BASE}994590848_a2c9d5d40_BadgenonfuturisteBestServeur.png` };
const BEST_CREATOR_CARD = { path: "/best-creator", label: "Best Creator", desc: "Explore et vote pour les meilleurs créateurs de contenu.", color: "#a855f7", Icon: Sparkles };
const NEXUS_CARD = { path: "/nexus", label: "Nexus", desc: "Discute, réagis, commente. Rejoins ou crée des salons vocaux.", color: "#3B82F6", logoUrl: `${LOGO_BASE}8756642f5_b119924b0_EmblmecosmiquefuturisteNEXUS1.png` };

function BestModule({ path, label, image, color, loading, latestName, latestTo, emptyText }) {
  return (
    <div
      className="rounded-2xl overflow-hidden flex flex-col"
      style={{ background: "hsl(var(--card))", border: `1px solid ${color}88`, boxShadow: `0 0 18px ${color}40` }}>
      <Link to={path} aria-label={label} className="block relative aspect-[3/1] bg-black overflow-hidden">
        <img src={image} alt={label} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105" />
      </Link>
      <div className="p-3 min-h-[64px]">
        <p className="text-[10px] font-black uppercase tracking-wider text-foreground/60 mb-1">Dernier inscrit</p>
        {loading ?
        <div className="h-4 w-1/2 rounded bg-foreground/10 animate-pulse" aria-busy="true" /> :
        latestName && latestTo ?
        <Link to={latestTo} className="flex items-center justify-between gap-2 text-sm font-black text-foreground hover:underline">
            <span className="truncate">{latestName}</span>
            <ArrowRight className="w-4 h-4 shrink-0" style={{ color }} aria-hidden="true" />
          </Link> :
        <p className="text-xs text-foreground/60">{emptyText}</p>
        }
      </div>
    </div>);
}

export default function Landing() {  const nav = useNavigate();
  const [latestServer, setLatestServer] = useState(undefined);
  const [latestCreator, setLatestCreator] = useState(undefined);
  const [user, setUser] = useState(null);
  const [showAuth, setShowAuth] = useState(false);
  const [showFaq, setShowFaq] = useState(false);
  const [showTheme, setShowTheme] = useState(false);
  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
    base44.entities.ServerAd.filter({ type: "server" }, "-created_date", 1)
      .then((r) => setLatestServer((r?.items || r)?.[0] || null)).catch(() => setLatestServer(null));
    base44.entities.CreatorChannel.list("-created_date", 1)
      .then((r) => setLatestCreator((r?.items || r)?.[0] || null)).catch(() => setLatestCreator(null));
  }, []);

  return (
    <div className="min-h-screen relative overflow-y-auto overflow-x-hidden flex bg-transparent">
      {/* The global body background is the only wallpaper layer. */}
      {/* Sidebar */}
      <Sidebar noTopbar />

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col min-w-0 px-4 sm:px-6 lg:px-8 py-4">
        {/* Top bar */}
        <header className="flex items-center justify-between mb-6 lg:mb-8">
          <div className="lg:hidden">
            <div className="text-2xl font-black text-foreground">MATRIX</div>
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

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-6 items-start">
          <div className="min-w-0">
            {/* Compact hero */}
            <section
              className="w-full mb-6 rounded-2xl p-5 sm:p-6"
              style={{ background: "hsl(var(--card))", border: "1px solid rgba(168,85,247,0.45)", boxShadow: "0 0 18px rgba(168,85,247,0.22)" }}>
              <h1 className="text-xl sm:text-2xl font-black leading-tight text-foreground">
                Tout ton univers gaming et streaming au même endroit
              </h1>
              <p className="mt-2 text-sm text-foreground/70">
                Streams, serveurs, guides et mini-jeux : explore tout Matrix en un clic.
              </p>
              <span
                className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold text-white select-none cursor-default"
                style={{ background: "linear-gradient(135deg,#8a4fff,#a855f7)", boxShadow: "0 0 12px rgba(168,85,247,0.45)" }}>
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" /> Explorer Matrix
              </span>
            </section>

            {/* Platform cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 items-stretch gap-3">
              <PlatformCard item={YOUTUBE_CARD} index={0} compact stretch onClick={() => nav(YOUTUBE_CARD.path)} />
              <PlatformCard item={TWITCH_CARD} index={1} compact stretch onClick={() => nav(TWITCH_CARD.path)} />
              <PlatformCard item={NEXUS_GAME_CARD} index={2} compact stretch onClick={() => nav(NEXUS_GAME_CARD.path)} />
              <PlatformCard item={TUTO_GAMING_CARD} index={3} compact stretch onClick={() => nav(TUTO_GAMING_CARD.path)} />
              <div className="sm:col-span-2">
                <PlatformCard item={NEXUS_CARD} index={4} compact onClick={() => nav(NEXUS_CARD.path)} />
              </div>
            </div>
          </div>

          {/* Best modules */}
          <aside aria-label="Best Creator et Best Serveur" className="min-w-0 flex flex-col gap-4">
            <BestModule
              path="/best-creator"
              label="Best Creator"
              image="/media/best-creator-banner.png"
              color="#a855f7"
              loading={latestCreator === undefined}
              latestName={latestCreator?.name}
              latestTo={latestCreator ? `/createur/${latestCreator.slug || latestCreator.id}` : null}
              emptyText="Aucun créateur inscrit pour le moment." />
            <BestModule
              path="/best-serveurs"
              label="Best Serveur"
              image="/media/best-server-banner.jpg"
              color="#8a4fff"
              loading={latestServer === undefined}
              latestName={latestServer?.title}
              latestTo={latestServer ? `/servers/${latestServer.slug || latestServer.id}` : null}
              emptyText="Aucun serveur inscrit pour le moment." />
          </aside>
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