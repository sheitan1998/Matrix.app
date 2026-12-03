import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Loader2, Lock } from "lucide-react";
import { base44 } from "@/api/base44Client";
import usePageSEO from "@/hooks/usePageSEO";
import ServerApiPanel from "@/components/prospecteurs/ServerApiPanel";

/** Page privée API et Webhook d'une fiche Best Serveur (réservée au propriétaire). */
export default function ServerApiPage() {
  const { slug } = useParams();
  const [server, setServer] = useState(null);
  const [loading, setLoading] = useState(true);

  usePageSEO({ title: "API et Webhook serveur | Matrix Hub", path: `/servers/${slug}/api`, noindex: true });

  useEffect(() => {
    let active = true;
    setLoading(true);
    base44.functions
      .invoke("serverSearch", { action: "getServerBySlug", slug })
      .then((res) => { if (active) setServer(res.data?.id ? res.data : null); })
      .catch(() => { if (active) setServer(null); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [slug]);

  return (
    <div className="min-h-screen vip-page" style={{ background: "#12091c" }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
        <Link
          to={`/servers/${slug}`}
          className="inline-flex h-9 px-3 mb-4 rounded-lg text-xs font-bold items-center gap-1.5 tap-sm"
          style={{ background: "rgba(138,79,255,0.1)", color: "#a855f7", border: "1px solid rgba(138,79,255,0.2)" }}
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Retour à la fiche
        </Link>

        {loading ? (
          <div className="flex justify-center py-16"><Loader2 className="w-8 h-8 animate-spin text-purple-500" /></div>
        ) : server?.is_owner ? (
          <>
            <h1 className="text-lg font-black text-white mb-1">API et Webhook</h1>
            <p className="text-xs text-white/50 mb-4">{server.title}</p>
            <ServerApiPanel server={server} />
          </>
        ) : (
          <div className="rounded-xl p-8 text-center" style={{ background: "rgba(18,9,28,0.6)", border: "1px solid rgba(138,79,255,0.15)" }}>
            <Lock className="w-8 h-8 mx-auto mb-3 text-white/30" />
            <p className="text-sm text-white/70">Cette page est réservée au gérant de la fiche. Connecte-toi avec le compte qui l'a publiée.</p>
          </div>
        )}
      </div>
    </div>
  );
}
