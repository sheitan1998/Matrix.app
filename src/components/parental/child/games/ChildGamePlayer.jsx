import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Home, Maximize2, Minimize2 } from "lucide-react";
import ChildScreenTimeBadge from "@/components/parental/child/ChildScreenTimeBadge";

export default function ChildGamePlayer({ game, onBack }) {
  const containerRef = useRef(null);
  const [fullscreen, setFullscreen] = useState(false);
  const canFullscreen = typeof document !== "undefined" && Boolean(document.fullscreenEnabled || document.webkitFullscreenEnabled);

  useEffect(() => {
    const onChange = () => {
      setFullscreen((document.fullscreenElement || document.webkitFullscreenElement) === containerRef.current);
    };
    document.addEventListener("fullscreenchange", onChange);
    document.addEventListener("webkitfullscreenchange", onChange);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      document.removeEventListener("webkitfullscreenchange", onChange);
    };
  }, []);

  const toggleFullscreen = async () => {
    const element = containerRef.current;
    if (!element) return;
    try {
      const isFullscreen = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      if (isFullscreen) {
        const exit = document.exitFullscreen || document.webkitExitFullscreen;
        await exit?.call(document);
      } else {
        const request = element.requestFullscreen || element.webkitRequestFullscreen;
        await request?.call(element);
      }
    } catch {
      // Le navigateur peut refuser le plein écran.
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative flex w-full flex-col overflow-hidden border border-[#F2B880]/30 bg-[#0B0818] ${
        fullscreen ? "fixed inset-0 z-50 h-[100dvh] w-screen rounded-none" : "h-[75vh] min-h-[70vh] w-full rounded-3xl"
      }`}
      style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-[#F2B880]/20 bg-[#160F2E] p-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-2xl border border-[#F2B880]/40 bg-[#FFF6E6] px-3 py-2 text-xs font-black text-[#3B2A4A] transition hover:-translate-y-0.5 hover:border-[#F2B880]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Retour aux jeux
        </button>
        <Link
          to="/enfant/0-3"
          aria-label="Retour à l'accueil 0-3 ans"
          className="inline-flex items-center gap-1.5 rounded-2xl border border-[#F2B880]/30 bg-[#2A1A4D]/80 px-3 py-2 text-xs font-black text-[#FFF6E6]"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          Accueil 0-3
        </Link>
        <p className="min-w-0 flex-1 truncate text-xs font-black text-[#FFF6E6]">{game.title}</p>
        {canFullscreen && (
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={fullscreen ? "Quitter le plein écran" : "Passer le jeu en plein écran"}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-[#F2B880]/30 bg-[#2A1A4D]/80 px-3 py-2 text-xs font-black text-[#FFF6E6]"
          >
            {fullscreen ? <Minimize2 className="h-4 w-4" aria-hidden="true" /> : <Maximize2 className="h-4 w-4" aria-hidden="true" />}
            {fullscreen ? "Quitter" : "Plein écran"}
          </button>
        )}
        {fullscreen && <ChildScreenTimeBadge />}
      </div>
      <iframe
        srcDoc={game.html}
        title={game.title}
        className="min-h-0 w-full flex-1 border-0 bg-white"
        allow="autoplay"
        sandbox="allow-scripts allow-same-origin"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}