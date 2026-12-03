import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Copy, Loader2, Lock, Webhook } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import usePageSEO from "@/hooks/usePageSEO";

const PUBLIC_FIELDS = ["id", "name", "platform", "votes", "votes_month"];

/** Page privée API et Webhook d'une fiche Best Creator (réservée au créateur). */
export default function CreatorApiPage() {
  const { slug } = useParams();
  const [creator, setCreator] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  usePageSEO({ title: "API et Webhook créateur | Matrix Hub", path: `/createur/${slug}/api`, noindex: true });

  useEffect(() => {
    let active = true;
    setLoading(true);
    (async () => {
      const me = await base44.auth.me().catch(() => null);
      const page = await base44.entities.CreatorChannel.filter({ slug }, { limit: 1 }).catch(() => null);
      const found = page?.items?.[0] || (await base44.entities.CreatorChannel.get(slug).catch(() => null));
      if (!active) return;
      setUser(me);
      setCreator(found);
      setLoading(false);
    })();
    return () => { active = false; };
  }, [slug]);

  const isOwner = !!user && !!creator && user.email === creator.owner_email;

  const copy = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success("Copié");
    } catch {
      toast.error("Impossible de copier");
    }
  };

  return (
    <div className="min-h-screen vip-page" style={{ background: "#12091c" }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
        <Link
          to={`/createur/${slug}`}
          className="inline-flex h-9 px-3 mb-4 rounded-lg text-xs font-bold items-center gap-1.5 tap-sm"
          style={{ background: "rgba(138,79,255,0.1)", color: "#a855f7", border: "1px solid rgba(138,79,255,0.2)" }}
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Retour à la fiche
        </Link>

        {loading ? (
          <div className="flex justify-center py-16"><Loader2 className="w-8 h-8 animate-spin text-purple-500" /></div>
        ) : isOwner ? (
          <div className="rounded-xl p-4 space-y-3" style={{ background: "rgba(18,9,28,0.6)", border: "1px solid rgba(138,79,255,0.15)" }}>
            <h1 className="text-lg font-black text-white flex items-center gap-2">
              <Webhook className="w-4 h-4 text-purple-400" /> API et Webhook
            </h1>
            <p className="text-xs text-white/50">{creator.name}</p>
            <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "rgba(255,255,255,0.04)" }}>
              <code className="flex-1 text-[11px] text-white/70 truncate">{creator.id}</code>
              <button onClick={() => copy(creator.id)} className="text-purple-300 tap-sm" aria-label="Copier l'identifiant">
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-[11px] text-white/50 leading-relaxed">
              Identifiant de ta fiche, à utiliser pour lire ses données publiques ({PUBLIC_FIELDS.join(", ")}) via la
              plateforme. Les clés secrètes et le postback de vote automatique ne sont pas encore disponibles pour les
              créateurs : ils seront activés ici dès leur ouverture.
            </p>
          </div>
        ) : (
          <div className="rounded-xl p-8 text-center" style={{ background: "rgba(18,9,28,0.6)", border: "1px solid rgba(138,79,255,0.15)" }}>
            <Lock className="w-8 h-8 mx-auto mb-3 text-white/30" />
            <p className="text-sm text-white/70">Cette page est réservée au créateur de la fiche. Connecte-toi avec le compte qui l'a publiée.</p>
          </div>
        )}
      </div>
    </div>
  );
}
