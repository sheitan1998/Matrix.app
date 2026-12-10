import React, { useEffect, useRef, useState } from "react";
import { base44 } from "@/api/base44Client";
import { useYouTubeAuth } from "@/hooks/useYouTubeAuth";
import { startTwitchLogin } from "@/lib/twitchOAuth";
import { discordRedirectUri } from "@/lib/discordRedirect";
import { discordErrorMessage } from "@/lib/discordErrors";
import { accountLinkErrorMessage } from "@/lib/accountLinkErrors";
import { Link2, Loader2, MessageCircle, Twitch, Unlink, Youtube } from "lucide-react";
import { toast } from "sonner";

const PLATFORMS = [
  {
    key: "discord",
    label: "Discord",
    icon: MessageCircle,
    color: "#5865F2",
    hint: "Sert à identifier le propriétaire pour les rôles et accès aux salons Best Serveur / Best Creator.",
  },
  {
    key: "youtube",
    label: "YouTube",
    icon: Youtube,
    color: "#FF0000",
    hint: "Lier ta chaîne YouTube à ton profil MATRIX.",
  },
  {
    key: "twitch",
    label: "Twitch",
    icon: Twitch,
    color: "#9146FF",
    hint: "Lier ta chaîne Twitch à ton profil MATRIX.",
  },
];

const cardStyle = {
  background: "rgba(15,10,25,0.6)",
  border: "1px solid rgba(168,85,247,0.15)",
};

export default function LinkedAccountsPanel({ user }) {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [linkError, setLinkError] = useState("");
  const [twitch, setTwitch] = useState(null);
  const yt = useYouTubeAuth();
  const syncing = useRef(new Set());

  useEffect(() => {
    let active = true;
    base44.entities.AccountLink
      .filter({ user_email: user.email }, { limit: 20 })
      .then((page) => { if (active) setLinks(page?.items || []); })
      .catch(() => {})
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [user.email]);

  // Une fois Discord lie, les fiches du proprietaire deja au-dessus des seuils
  // recoivent leurs roles et publications sans attendre le prochain vote.
  const tiersEvaluated = useRef(false);
  useEffect(() => {
    if (tiersEvaluated.current || !links.some((link) => link.platform === "discord")) return;
    tiersEvaluated.current = true;
    base44.functions.invoke("directoryTierSync", { action: "evaluateMine" }).catch(() => {});
  }, [links]);

  useEffect(() => {
    base44.functions
      .invoke("twitchAuth", { action: "getSession" })
      .then((res) => { if (res.data?.connected) setTwitch(res.data.user); })
      .catch(() => {});
  }, [user.email]);

  const upsert = async (platform, data) => {
    if (!data?.external_id) return;
    const externalId = String(data.external_id);
    const existing = links.find((link) => link.platform === platform);
    if (
      existing?.external_id === externalId
      && (existing.username || "") === (data.username || "")
      && (existing.avatar_url || "") === (data.avatar_url || "")
    ) return;
    const guard = `${platform}:${externalId}`;
    if (syncing.current.has(guard)) return;
    syncing.current.add(guard);
    try {
      // Le serveur verifie le proprietaire et refuse un compte deja lie ailleurs.
      const res = await base44.functions.invoke("accountLink", {
        action: "claim",
        platform,
        external_id: externalId,
        username: data.username || "",
        avatar_url: data.avatar_url || "",
      });
      if (res.data?.error) throw new Error(res.data.error);
      const saved = res.data?.link;
      if (saved) {
        setLinks((prev) => [...prev.filter((link) => link.platform !== platform), saved]);
        setLinkError("");
      }
    } catch (error) {
      const raw = error?.response?.data?.error || error?.message;
      setLinkError(
        !raw || /status code|network/i.test(String(raw))
          ? "La liaison du compte n'a pas pu être enregistrée. Réessaie."
          : accountLinkErrorMessage(raw),
      );
    } finally {
      syncing.current.delete(guard);
    }
  };

  useEffect(() => {
    if (!twitch?.id) return;
    upsert("twitch", {
      external_id: twitch.id,
      username: twitch.login || twitch.display_name,
      avatar_url: twitch.profile_image_url,
    });
  }, [twitch, links]);

  useEffect(() => {
    if (!yt.token || !yt.selectedChannel?.id) return;
    upsert("youtube", {
      external_id: yt.selectedChannel.id,
      username: yt.selectedChannel.name,
      avatar_url: yt.selectedChannel.avatar_url,
    });
  }, [yt.token, yt.selectedChannel, links]);

  const connect = async (platform) => {
    setBusy(platform);
    try {
      if (platform === "discord") {
        // URL de retour officielle : domaine de production ou origine autorisée courante.
        const redirectUri = discordRedirectUri();
        sessionStorage.setItem("discord_oauth_redirect", redirectUri);
        const res = await base44.functions.invoke("discordOAuth", {
          action: "authUrl",
          redirectUri,
          returnTo: "/mon-profil",
        });
        if (res.data?.url) {
          if (res.data?.state) {
            sessionStorage.setItem(`discord_oauth_redirect:${res.data.state}`, redirectUri);
          }
          window.location.href = res.data.url;
          return;
        }
        throw new Error(res.data?.error || "Connexion Discord indisponible.");
      }
      if (platform === "twitch") {
        await startTwitchLogin("/mon-profil");
        return;
      }
      if (platform === "youtube") {
        yt.login();
        return;
      }
    } catch (error) {
      const raw = error?.response?.data?.error || error?.message;
      const message = !raw || /status code|network/i.test(String(raw))
        ? "Le service est momentanément indisponible. Réessaie dans quelques secondes."
        : platform === "discord"
          ? discordErrorMessage(raw)
          : platform === "twitch" && raw === "twitch_service_unavailable"
            ? "Le service Twitch est momentanément indisponible. Réessaie dans quelques secondes."
            : raw;
      toast.error(message);
    } finally {
      setBusy("");
    }
  };

  const disconnect = async (platform) => {
    setBusy(platform);
    let warning = "";
    try {
      if (platform === "twitch") {
        try {
          const res = await base44.functions.invoke("twitchAuth", { action: "disconnect" });
          if (res.data?.warning) warning = "La révocation côté Twitch a échoué, mais ton profil est bien délié.";
        } catch {
          warning = "La révocation côté Twitch a échoué, mais ton profil est bien délié.";
        }
        setTwitch(null);
      } else if (platform === "youtube") {
        try {
          await yt.logout();
        } catch {
          warning = "La révocation côté YouTube a échoué, mais ton profil est bien délié.";
        }
      }
      // Suppression serveur du lien de profil uniquement : aucun autre compte
      // ni aucune donnee d'annonce / vote n'est touchee.
      const res = await base44.functions.invoke("accountLink", { action: "unlink", platform });
      if (res.data?.error) throw new Error(res.data.error);
      setLinks((prev) => prev.filter((link) => link.platform !== platform));
      setLinkError("");
      if (warning) toast(warning);
      else toast.success("Compte délié.");
    } catch (error) {
      const raw = error?.response?.data?.error || error?.message;
      const message = !raw || /status code|network/i.test(String(raw))
        ? "Impossible de finaliser la déliaison. Réessaie dans quelques secondes."
        : accountLinkErrorMessage(raw);
      toast.error(message);
    } finally {
      setBusy("");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-10">
        <Loader2 className="w-5 h-5 animate-spin text-white/40" />
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="p-4 rounded-2xl" style={cardStyle}>
        <div className="flex items-center gap-2 mb-1">
          <Link2 className="w-4 h-4" style={{ color: "#a855f7" }} />
          <h3 className="text-sm font-bold text-white">Lier mon compte</h3>
        </div>
        <p className="text-[11px] text-white/50 leading-relaxed">
          Lie tes comptes pour être reconnu automatiquement. L'identifiant Discord est utilisé pour
          attribuer les rôles et les accès aux salons des fiches Best Serveur et Best Creator.
        </p>
      </div>

      {PLATFORMS.map((platform) => {
        const link = links.find((item) => item.platform === platform.key);
        const Icon = platform.icon;
        const isBusy = busy === platform.key;
        return (
          <div key={platform.key} className="p-4 rounded-2xl flex items-center gap-3" style={cardStyle}>
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: `${platform.color}1a`, border: `1px solid ${platform.color}55` }}
            >
              <Icon className="w-5 h-5" style={{ color: platform.color }} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="text-sm font-bold text-white">{platform.label}</p>
                <span
                  className="text-[9px] font-black px-1.5 py-0.5 rounded-full"
                  style={
                    link
                      ? { background: "rgba(34,197,94,0.12)", color: "#22c55e", border: "1px solid rgba(34,197,94,0.3)" }
                      : { background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.1)" }
                  }
                >
                  {link ? "Lié" : "Non lié"}
                </span>
              </div>
              <p className="text-[10px] text-white/45 truncate mt-0.5">
                {link ? (link.username || link.external_id) : platform.hint}
              </p>
            </div>
            <button
              onClick={() => (link ? disconnect(platform.key) : connect(platform.key))}
              disabled={isBusy}
              className="h-9 px-3 rounded-lg text-[11px] font-bold flex items-center gap-1.5 shrink-0 disabled:opacity-50 tap-sm"
              style={
                link
                  ? { background: "rgba(239,68,68,0.1)", color: "#f87171", border: "1px solid rgba(239,68,68,0.25)" }
                  : { background: "rgba(168,85,247,0.15)", color: "#d8b4fe", border: "1px solid rgba(168,85,247,0.3)" }
              }
            >
              {isBusy ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : link ? (
                <><Unlink className="w-3.5 h-3.5" /> Délier</>
              ) : (
                <><Link2 className="w-3.5 h-3.5" /> Lier</>
              )}
            </button>
          </div>
        );
      })}

      {linkError && <p className="text-[10px] text-amber-400">{linkError}</p>}
      {yt.error && <p className="text-[10px] text-amber-400">{yt.error}</p>}
    </div>
  );
}