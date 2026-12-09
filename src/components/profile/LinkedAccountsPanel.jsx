import React, { useEffect, useRef, useState } from "react";
import { base44 } from "@/api/base44Client";
import { useYouTubeAuth } from "@/hooks/useYouTubeAuth";
import { startTwitchLogin } from "@/lib/twitchOAuth";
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
  const [discord, setDiscord] = useState(null);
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

  useEffect(() => {
    base44.functions
      .invoke("discordOAuth", { action: "status" })
      .then((res) => { if (res.data?.connected) setDiscord(res.data.user); })
      .catch(() => {});
    base44.functions
      .invoke("twitchAuth", { action: "getSession" })
      .then((res) => { if (res.data?.connected) setTwitch(res.data.user); })
      .catch(() => {});
  }, [user.email]);

  const upsert = async (platform, data) => {
    if (!data?.external_id) return;
    const existing = links.find((link) => link.platform === platform);
    const externalId = String(data.external_id);
    if (existing?.external_id === externalId && (existing.username || "") === (data.username || "")) return;
    const guard = `${platform}:${externalId}`;
    if (syncing.current.has(guard)) return;
    syncing.current.add(guard);
    try {
      // Verification serveur : evite un doublon si l'etat local n'est pas encore a jour.
      const page = await base44.entities.AccountLink.filter(
        { user_email: user.email, platform },
        { limit: 5 },
      );
      const records = page?.items || [];
      const target = records.find((record) => record.external_id === externalId) || records[0] || existing || null;
      for (const duplicate of records.filter((record) => record.id !== target?.id)) {
        await base44.entities.AccountLink.delete(duplicate.id);
      }

      const payload = {
        platform,
        user_email: user.email,
        user_id: user.id,
        external_id: externalId,
        username: data.username || "",
        avatar_url: data.avatar_url || "",
        connected_at: new Date().toISOString(),
      };
      const saved = target
        ? await base44.entities.AccountLink.update(target.id, payload)
        : await base44.entities.AccountLink.create(payload);
      setLinks((prev) => [...prev.filter((link) => link.platform !== platform), saved]);

      if (platform === "discord") {
        // La fiche du proprietaire recoit tout de suite les paliers deja atteints.
        base44.functions.invoke("directoryTierSync", { action: "evaluateMine" }).catch(() => {});
      }
    } catch {
      // La liaison sera retentee au prochain chargement du profil.
    } finally {
      syncing.current.delete(guard);
    }
  };

  useEffect(() => {
    if (!discord?.id) return;
    upsert("discord", { external_id: discord.id, username: discord.name, avatar_url: discord.avatar });
  }, [discord, links]);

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
        const redirectUri = `${window.location.origin}/live-bot`;
        const res = await base44.functions.invoke("discordOAuth", {
          action: "authUrl",
          redirectUri,
          returnTo: "/mon-profil",
        });
        if (res.data?.url) {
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
      toast.error(error?.message || "Connexion impossible.");
    } finally {
      setBusy("");
    }
  };

  const disconnect = async (platform) => {
    setBusy(platform);
    try {
      if (platform === "discord") {
        await base44.functions.invoke("discordOAuth", { action: "disconnectUser" });
        setDiscord(null);
      } else if (platform === "twitch") {
        await base44.functions.invoke("twitchAuth", { action: "disconnect" });
        setTwitch(null);
      } else if (platform === "youtube") {
        await yt.logout();
      }
      const records = await base44.entities.AccountLink.filter(
        { user_email: user.email, platform },
        { limit: 10 },
      );
      for (const record of records?.items || []) {
        await base44.entities.AccountLink.delete(record.id);
      }
      setLinks((prev) => prev.filter((link) => link.platform !== platform));
      toast.success("Compte délié.");
    } catch (error) {
      toast.error(error?.message || "Impossible de délier ce compte.");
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

      {yt.error && <p className="text-[10px] text-amber-400">{yt.error}</p>}
    </div>
  );
}