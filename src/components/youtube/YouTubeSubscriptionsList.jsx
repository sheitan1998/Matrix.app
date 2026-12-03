import React from "react";
import { Link } from "react-router-dom";
import { Youtube, Loader2, Users } from "lucide-react";
import { useYouTubeAuth } from "@/hooks/useYouTubeAuth";
import useYouTubeSubscriptions from "@/hooks/useYouTubeSubscriptions";

const box = { background: "#0d0d14", border: "1px solid rgba(255,255,255,0.04)" };

function errorMessage(error) {
  if (error?.status === 403) {
    return "Accès refusé ou quota YouTube dépassé. Reconnecte-toi en acceptant la permission de lecture YouTube, ou réessaie plus tard.";
  }
  if (error?.status === 401) return "Ta session YouTube a expiré. Reconnecte-toi.";
  return "Impossible de charger tes abonnements YouTube pour le moment.";
}

/** Subscriptions of the connected YouTube account, with explicit empty/error states. */
export default function YouTubeSubscriptionsList() {
  const { token, login, clientIdConfigured, loading: authLoading } = useYouTubeAuth();
  const { items, status, error, hasMore, loadingMore, loadMore, reload } = useYouTubeSubscriptions(token);

  if (!token) {
    return (
      <div className="rounded-2xl p-8 text-center" style={box}>
        <Youtube className="w-8 h-8 mx-auto mb-2" style={{ color: "#FF0000" }} />
        <p className="text-sm text-white/60 mb-3">Connecte ton compte YouTube pour voir tes abonnements.</p>
        <button
          onClick={login}
          disabled={!clientIdConfigured || authLoading}
          className="px-4 py-2 rounded-full text-xs font-bold bg-[#FF0000] text-white disabled:opacity-50"
        >
          Connecter YouTube
        </button>
      </div>
    );
  }

  if (status === "loading") {
    return <div className="py-10 flex justify-center"><Loader2 className="w-5 h-5 animate-spin text-muted-foreground" /></div>;
  }

  if (status === "error") {
    return (
      <div className="rounded-2xl p-8 text-center" style={box}>
        <p className="text-sm text-white/60 mb-3">{errorMessage(error)}</p>
        <button onClick={reload} className="px-4 py-2 rounded-full text-xs font-bold bg-white/10">Réessayer</button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl p-8 text-center" style={box}>
        <Users className="w-8 h-8 text-white/20 mx-auto mb-2" />
        <p className="text-sm text-white/40">Ce compte YouTube n'a aucun abonnement.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {items.map((c) => (
          <Link key={c.id} to={`/channel/${c.id}`} className="rounded-2xl p-4 flex items-center gap-3" style={box}>
            <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 bg-secondary">
              {c.avatar_url
                ? <img src={c.avatar_url} className="w-full h-full object-cover" alt="" loading="lazy" />
                : <div className="w-full h-full flex items-center justify-center text-lg font-bold text-white/40">{c.name?.[0]}</div>}
            </div>
            <p className="text-sm font-bold text-white truncate">{c.name}</p>
          </Link>
        ))}
      </div>
      {hasMore && (
        <div className="flex justify-center">
          <button onClick={loadMore} disabled={loadingMore} className="px-4 py-1.5 rounded-full text-xs font-bold bg-white/10 hover:bg-white/15 transition">
            {loadingMore ? "Chargement…" : "Charger plus"}
          </button>
        </div>
      )}
    </div>
  );
}
