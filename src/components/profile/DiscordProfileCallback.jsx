import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { discordRedirectUri } from "@/lib/discordRedirect";
import { discordErrorMessage } from "@/lib/discordErrors";

// Retour OAuth Discord pour un utilisateur non-admin qui lie son compte depuis le profil.
export default function DiscordProfileCallback() {
  const [error, setError] = useState("");
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");
    const state = params.get("state");
    if (!code || !state) {
      setError("Session de connexion invalide ou expirée. Réessaie.");
      return;
    }

    const redirectUri = sessionStorage.getItem(`discord_oauth_redirect:${state}`)
      || sessionStorage.getItem("discord_oauth_redirect")
      || discordRedirectUri();
    base44.functions
      .invoke("discordOAuth", { action: "callback", code, state, redirectUri })
      .then((res) => {
        if (res.data?.error) throw new Error(res.data.error);
        window.location.href = "/mon-profil";
      })
      .catch((err) => {
        const raw = err?.response?.data?.error || err?.message;
        setError(
          /status code|network/i.test(String(raw))
            ? "Le service Discord est momentanément indisponible. Réessaie dans quelques secondes."
            : discordErrorMessage(raw),
        );
      });
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: "#0a050f" }}>
      <div
        className="w-full max-w-sm rounded-2xl p-8 text-center"
        style={{ background: "rgba(15,10,25,0.9)", border: "1px solid rgba(168,85,247,0.25)" }}
      >
        {error ? (
          <>
            <AlertTriangle className="w-10 h-10 text-red-400 mx-auto mb-3" />
            <h1 className="text-lg font-black text-white mb-2">Connexion impossible</h1>
            <p className="text-sm text-white/50 mb-6">{error}</p>
            <Link
              to="/mon-profil"
              className="inline-flex items-center justify-center h-10 px-5 rounded-lg text-sm font-bold text-white"
              style={{ background: "linear-gradient(135deg, #a855f7, #6d28d9)" }}
            >
              Retour au profil
            </Link>
          </>
        ) : (
          <>
            <Loader2 className="w-8 h-8 animate-spin text-purple-400 mx-auto mb-3" />
            <h1 className="text-lg font-black text-white">Connexion à Discord…</h1>
            <p className="text-xs text-white/40 mt-1">Ton compte va être lié à ton profil MATRIX.</p>
          </>
        )}
      </div>
    </div>
  );
}