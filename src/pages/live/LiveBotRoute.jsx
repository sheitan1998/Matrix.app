import React from "react";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import BotSettings from "@/pages/live/BotSettings";
import DiscordProfileCallback from "@/components/profile/DiscordProfileCallback";

// /live-bot sert aussi de retour OAuth Discord. Un utilisateur non-admin
// qui lie son compte depuis le profil ne doit pas charger l'espace bot admin.
export default function LiveBotRoute() {
  const { user, isLoadingAuth } = useAuth();
  const isCallback = new URLSearchParams(window.location.search).has("code");

  if (isCallback && isLoadingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#0a050f" }}>
        <Loader2 className="w-6 h-6 animate-spin text-purple-400" />
      </div>
    );
  }

  if (isCallback && user && user.role !== "admin") return <DiscordProfileCallback />;
  if (isCallback && !user) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#0a050f" }}>
        <Loader2 className="w-6 h-6 animate-spin text-purple-400" />
      </div>
    );
  }

  return <BotSettings />;
}