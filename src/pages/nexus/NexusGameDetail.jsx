import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Gamepad2, Loader2, RefreshCw, Sparkles } from "lucide-react";
import { base44 } from "@/api/base44Client";
import usePageSEO from "@/hooks/usePageSEO";
import useNotFoundMeta from "@/hooks/useNotFoundMeta";
import SeoBreadcrumbs from "@/components/seo/SeoBreadcrumbs";
import NexusGameStage from "@/components/nexus/catalogue/NexusGameStage";
import NexusGameCard from "@/components/nexus/catalogue/NexusGameCard";
import { SITE_URL } from "@/lib/seoRoutes";

const DEFAULT_DESCRIPTION =
  "Jouez gratuitement à ce jeu HTML5 sur Matrix Hub, sans installation ni téléchargement.";

export default function NexusGameDetail() {
  const { gameSlug } = useParams();
  const [status, setStatus] = useState("loading");
  const [game, setGame] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [reloadKey, setReloadKey] = useState(0);

  useNotFoundMeta(status === "notfound");

  useEffect(() => {
    let active = true;
    setStatus("loading");
    base44.functions
      .invoke("gameCatalog", { action: "game", slug: gameSlug })
      .then((res) => {
        if (!active) return;
        if (res.data?.game) {
          setGame(res.data.game);
          setSimilar(res.data.similar || []);
          setStatus("ready");
        } else {
          setStatus("notfound");
        }
      })
      .catch((err) => {
        if (!active) return;
        setStatus(err?.response?.status === 404 ? "notfound" : "error");
      });
    return () => {
      active = false;
    };
  }, [gameSlug, reloadKey]);

  const seo = useMemo(() => {
    if (game) {
      const description = (game.description || `${game.title} : ${DEFAULT_DESCRIPTION}`)
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 160);
      return {
        title: `${game.title} — jouer en ligne gratuitement | Matrix Hub`,
        description,
        path: `/nexus-game/${game.slug}`,
        image: game.thumb || undefined,
        schema: {
          "@context": "https://schema.org",
          "@type": "VideoGame",
          name: game.title,
          description,
          url: `${SITE_URL}/nexus-game/${game.slug}`,
          ...(game.thumb ? { image: game.thumb } : {}),
          genre: game.category,
          gamePlatform: "Web browser",
          operatingSystem: "Any",
          applicationCategory: "Game",
          playMode: "SinglePlayer",
          offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
        },
      };
    }
    if (status === "notfound") {
      return {
        title: "Jeu introuvable — Nexus Game | Matrix Hub",
        description: "Ce jeu n'existe pas ou n'est plus disponible dans le catalogue Nexus Game de Matrix Hub.",
        path: `/nexus-game/${gameSlug}`,
        noindex: true,
      };
    }
    return {};
  }, [game, status, gameSlug]);

  usePageSEO(seo);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#0a050f" }}>
        <Loader2 className="w-8 h-8 animate-spin" style={{ color: "#a855f7" }} />
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4" style={{ background: "#0a050f" }}>
        <p className="text-sm text-white/50">Impossible de charger ce jeu pour le moment.</p>
        <button
          onClick={() => setReloadKey((key) => key + 1)}
          className="h-9 px-4 rounded-lg text-xs font-bold text-white flex items-center gap-1.5 tap-sm"
          style={{ background: "linear-gradient(135deg, #a855f7, #6d28d9)" }}
        >
          <RefreshCw className="w-3.5 h-3.5" /> Réessayer
        </button>
        <Link to="/nexus-game" className="text-xs font-bold" style={{ color: "#c084fc" }}>
          Retour au catalogue
        </Link>
      </div>
    );
  }

  if (status === "notfound" || !game) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4" style={{ background: "#0a050f" }}>
        <Gamepad2 className="w-12 h-12 text-white/20" />
        <p className="text-sm text-white/50">Jeu introuvable</p>
        <Link
          to="/nexus-game"
          className="h-9 px-4 rounded-lg text-xs font-bold flex items-center gap-1.5 tap-sm"
          style={{ background: "rgba(168,85,247,0.15)", color: "#c084fc", border: "1px solid rgba(168,85,247,0.3)" }}
        >
          <ArrowLeft className="w-4 h-4" /> Retour au catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative" style={{ background: "#0a050f" }}>
      <div
        className="fixed inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at top, rgba(168,85,247,0.12), transparent 65%)" }}
      />

      <header
        className="relative z-30 flex items-center justify-between gap-3 px-4 sm:px-6 h-16"
        style={{ background: "rgba(10,5,15,0.85)", backdropFilter: "blur(16px)", borderBottom: "1px solid rgba(168,85,247,0.18)" }}
      >
        <Link to="/nexus-game" className="flex items-center gap-2 text-white/60 hover:text-white transition tap-sm">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-xs font-bold">Catalogue</span>
        </Link>
        <span
          className="text-lg font-black tracking-wider leading-none"
          style={{
            background: "linear-gradient(135deg, #e9d5ff, #a855f7)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 0 10px rgba(168,85,247,0.5))",
          }}
        >
          NEXUS GAME
        </span>
        <Link
          to="/nexus-game"
          className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1.5 rounded-lg tap-sm"
          style={{ background: "rgba(168,85,247,0.15)", color: "#c084fc", border: "1px solid rgba(168,85,247,0.3)" }}
        >
          Jouer
        </Link>
      </header>

      <main className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-5 space-y-5">
        <SeoBreadcrumbs
          items={[
            { label: "Accueil", href: "/" },
            { label: "Nexus Game", href: "/nexus-game" },
            { label: game.title },
          ]}
        />

        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span
              className="px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider"
              style={{ background: "rgba(168,85,247,0.15)", color: "#c084fc", border: "1px solid rgba(168,85,247,0.3)" }}
            >
              {game.category}
            </span>
            {game.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="text-[9px] font-semibold text-white/35">
                #{tag}
              </span>
            ))}
          </div>
          <h1 className="text-xl sm:text-3xl font-black text-white">{game.title}</h1>
        </div>

        <NexusGameStage game={game} />

        <section
          className="rounded-2xl p-4"
          style={{ background: "rgba(18,9,28,0.7)", border: "1px solid rgba(168,85,247,0.2)" }}
        >
          <h2 className="text-xs font-black uppercase tracking-wider text-white mb-2">À propos de {game.title}</h2>
          <p className="text-sm text-white/65 leading-relaxed whitespace-pre-wrap">
            {game.description || DEFAULT_DESCRIPTION}
          </p>
        </section>

        {game.instructions && (
          <section
            className="rounded-2xl p-4"
            style={{ background: "rgba(18,9,28,0.7)", border: "1px solid rgba(168,85,247,0.2)" }}
          >
            <h2 className="text-xs font-black uppercase tracking-wider text-white mb-2">Comment jouer</h2>
            <p className="text-sm text-white/65 leading-relaxed whitespace-pre-wrap">{game.instructions}</p>
          </section>
        )}

        {similar.length > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4" style={{ color: "#a855f7" }} />
              <h2 className="text-xs font-black uppercase tracking-wider text-white">Jeux similaires</h2>
              <Link to="/nexus-game" className="ml-auto text-[10px] font-bold" style={{ color: "#c084fc" }}>
                Tout le catalogue
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {similar.map((item) => (
                <NexusGameCard key={item.id} game={item} />
              ))}
            </div>
          </section>
        )}

        <section
          className="rounded-2xl p-4"
          style={{ background: "rgba(18,9,28,0.5)", border: "1px dashed rgba(168,85,247,0.2)" }}
        >
          <h2 className="text-xs font-black uppercase tracking-wider text-white mb-2">Continuer sur Matrix Hub</h2>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/nexus-game"
              className="h-8 px-3 rounded-lg text-[10px] font-bold tap-sm inline-flex items-center"
              style={{ background: "rgba(168,85,247,0.15)", color: "#c084fc", border: "1px solid rgba(168,85,247,0.3)" }}
            >
              Catalogue Nexus Game
            </Link>
            <Link
              to="/boutique-nexus"
              className="h-8 px-3 rounded-lg text-[10px] font-bold tap-sm inline-flex items-center"
              style={{ background: "rgba(251,191,36,0.12)", color: "#fbbf24", border: "1px solid rgba(251,191,36,0.3)" }}
            >
              Boutique Nexus
            </Link>
            <Link
              to="/best-serveurs"
              className="h-8 px-3 rounded-lg text-[10px] font-bold tap-sm inline-flex items-center"
              style={{ background: "rgba(34,197,94,0.12)", color: "#4ade80", border: "1px solid rgba(34,197,94,0.3)" }}
            >
              Best Serveur
            </Link>
            <Link
              to="/tuto-gaming"
              className="h-8 px-3 rounded-lg text-[10px] font-bold tap-sm inline-flex items-center"
              style={{ background: "rgba(56,189,248,0.12)", color: "#38bdf8", border: "1px solid rgba(56,189,248,0.3)" }}
            >
              Guides gaming
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}