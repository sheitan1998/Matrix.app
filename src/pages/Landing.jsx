import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import AuthModal from "@/components/landing/AuthModal";
import AffiliatePartners from "@/components/landing/AffiliatePartners";
import Sidebar from "@/components/layout/Sidebar";
import LandingFooter from "@/components/landing/LandingFooter";
import FaqPanel from "@/components/landing/FaqPanel";
import ThemeModal from "@/components/landing/ThemeModal";
import LandingSEO from "@/components/landing/LandingSEO";
import HomeShowcase from "@/components/landing/HomeShowcase";
import { User } from "lucide-react";

export default function Landing() {
  const [user, setUser] = useState(null);
  const [showAuth, setShowAuth] = useState(false);
  const [showFaq, setShowFaq] = useState(false);
  const [showTheme, setShowTheme] = useState(false);
  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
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

        {/* Hero + platform cards */}
        <HomeShowcase />

        {/* Affiliate partners */}
        <div className="mt-8">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mb-3 flex items-center gap-2">
              
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(168,85,247,0.1)", border: "1px solid rgba(168,85,247,0.2)" }}>
                <span className="text-base">🌌</span>
              </div>
              <h2 className="text-base font-black text-foreground">Nos offres chez nos partenaires affiliés</h2>
            </motion.div>
            <div className="grid grid-cols-2 gap-3">
              <AffiliatePartners compact />
            </div>
          </div>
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