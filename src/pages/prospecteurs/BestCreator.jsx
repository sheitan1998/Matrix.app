import React, { useState, useEffect, useMemo, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { ArrowLeft, Plus, Sparkles, Trophy, Youtube, Twitch, Zap } from "lucide-react";
import { toast } from "sonner";
import usePageSEO from "@/hooks/usePageSEO";
import ProspecteursHeader from "@/components/prospecteurs/ProspecteursHeader";
import ProspecteursSidebar from "@/components/prospecteurs/ProspecteursSidebar";
import CreatorPlatformCards, { CREATOR_PLATFORMS } from "@/components/prospecteurs/CreatorPlatformCards";
import CreatorRankingBlock from "@/components/prospecteurs/CreatorRankingBlock";
import { CreatorTopPanel, LatestCreatorCard, CreatorGuideCard } from "@/components/prospecteurs/CreatorInfoPanels";
import CreatorSearchBar from "@/components/prospecteurs/CreatorSearchBar";
import CreatorChannelCard from "@/components/prospecteurs/CreatorChannelCard";
import CreateCreatorModal from "@/components/prospecteurs/CreateCreatorModal";
import CreatorAutoVoteModal from "@/components/prospecteurs/CreatorAutoVoteModal";
import CreatorDeleteConfirm from "@/components/prospecteurs/CreatorDeleteConfirm";
import SeoContentBlock from "@/components/seo/SeoContentBlock";
import SeoBreadcrumbs from "@/components/seo/SeoBreadcrumbs";
import { SITE_URL } from "@/lib/seoRoutes";
import AuthModal from "@/components/landing/AuthModal";
import NumberedPagination from "@/components/NumberedPagination";
import { setPendingAuthAction, clearPendingAuthAction, consumePendingAuthAction } from "@/lib/pendingAuthAction";
import { normalizeTag, serverTags } from "@/lib/serverTags";

const PAGE_SIZE = 20;
const CACHE_TTL_MS = 60_000;
let creatorsCache = { at: 0, items: null };

const score = (c) => (c.votes_month || 0) + (c.boosts || 0) * 2;

export default function BestCreator() {
  usePageSEO({
    title: "Best Creator — classement et visibilité des créateurs | Matrix Hub",
    description: "Publiez votre chaîne YouTube, Twitch, TikTok, Instagram ou Snapchat, rejoignez le classement mensuel des créateurs et gagnez en visibilité auprès de la communauté gaming.",
    path: "/best-creator",
  });

  const navigate = useNavigate();
  const urlParams = useMemo(() => new URLSearchParams(window.location.search), []);
  const cachedCreators = useMemo(
    () => (creatorsCache.items && Date.now() - creatorsCache.at < CACHE_TTL_MS ? creatorsCache.items : null),
    []
  );
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [creators, setCreators] = useState(cachedCreators || []);
  const [loading, setLoading] = useState(!cachedCreators);
  const [page, setPage] = useState(1);
  const [platform, setPlatform] = useState(null);
  const [search, setSearch] = useState("");
  const [tagFilter, setTagFilter] = useState(normalizeTag(urlParams.get("tag") || ""));
  const [publishHandled, setPublishHandled] = useState(false);
  const [sortBy, setSortBy] = useState("votes_month");
  const [showForm, setShowForm] = useState(false);
  const [editingChannel, setEditingChannel] = useState(null);
  const [showAutoVote, setShowAutoVote] = useState(false);
  const [channelToDelete, setChannelToDelete] = useState(null);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const creatorsLoaded = useRef(false);

  useEffect(() => {
    let active = true;
    base44.auth.me()
      .then((me) => { if (active) setUser(me); })
      .catch(() => { if (active) setUser(null); })
      .finally(() => { if (active) setAuthChecked(true); });
    if (!cachedCreators) setLoading(true);
    base44.entities.CreatorChannel
      .list("-votes_month", 200)
      .then((res) => {
        if (active) {
          const items = res?.items || res || [];
          creatorsLoaded.current = true;
          setCreators(items);
          creatorsCache = { at: Date.now(), items };
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  // Toute recherche, étiquette, plateforme ou tri repart de la première page.
  useEffect(() => { setPage(1); }, [search, tagFilter, platform, sortBy]);

  // L'étiquette active est conservée dans l'URL (partage et retour).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (tagFilter) params.set("tag", tagFilter);
    else params.delete("tag");
    const next = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ""}`;
    if (window.location.pathname + window.location.search !== next) {
      window.history.replaceState({}, "", next);
    }
  }, [tagFilter]);

  // Le cache mémoire suit les votes et les modifications locales.
  // Il n'est jamais écrasé par un chargement en erreur.
  useEffect(() => {
    if (!loading && creatorsLoaded.current) creatorsCache = { at: Date.now(), items: creators };
  }, [creators, loading]);

  // Complète automatiquement les logos / bannières des chaînes publiées avant la récupération des visuels.
  const visualSyncDone = useRef(new Set());
  useEffect(() => {
    const missing = creators
      .filter((c) => (c.platform === "youtube" || c.platform === "twitch"))
      .filter((c) => (!c.avatar_url || !c.banner_url) && !visualSyncDone.current.has(c.id))
      .map((c) => c.id);
    if (!missing.length) return;
    missing.forEach((id) => visualSyncDone.current.add(id));

    let active = true;
    base44.functions
      .invoke("creatorSearch", { action: "syncVisuals", ids: missing.slice(0, 40) })
      .then((res) => {
        const updated = res.data?.updated || [];
        if (!active || !updated.length) return;
        setCreators((prev) => prev.map((c) => updated.find((u) => u.id === c.id) || c));
      })
      .catch(() => {});
    return () => { active = false; };
  }, [creators]);

  const counts = useMemo(() => {
    const result = { all: creators.length };
    Object.keys(CREATOR_PLATFORMS).forEach((key) => {
      result[key] = creators.filter((c) => c.platform === key).length;
    });
    return result;
  }, [creators]);

  const generalTop = useMemo(() => [...creators].sort((a, b) => score(b) - score(a)).slice(0, 5), [creators]);

  const topCreatorsSeo = useMemo(
    () => [...creators]
      .filter((c) => c.name && (c.slug || c.id))
      .sort((a, b) => score(b) - score(a))
      .slice(0, 10)
      .map((c) => ({ name: c.name, url: `${SITE_URL}/createur/${c.slug || c.id}` })),
    [creators]
  );

  const platformTops = useMemo(() => {
    const tops = {};
    Object.keys(CREATOR_PLATFORMS).forEach((key) => {
      tops[key] = creators
        .filter((c) => c.platform === key)
        .sort((a, b) => score(b) - score(a))
        .slice(0, 5);
    });
    return tops;
  }, [creators]);

  const visible = useMemo(() => {
    let arr = platform ? creators.filter((c) => c.platform === platform) : creators;
    if (tagFilter) {
      const q = normalizeTag(tagFilter).toLowerCase();
      arr = arr.filter((c) => serverTags(c).some((tag) => tag.toLowerCase() === q));
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      arr = arr.filter((c) =>
        (c.name || "").toLowerCase().includes(q) ||
        (c.description || "").toLowerCase().includes(q) ||
        (c.owner_name || "").toLowerCase().includes(q)
      );
    }
    const copy = [...arr];
    if (sortBy === "newest") {
      copy.sort((a, b) => (b.created_date || "").localeCompare(a.created_date || ""));
    } else if (sortBy === "general") {
      copy.sort((a, b) => (b.votes || 0) - (a.votes || 0));
    } else {
      copy.sort((a, b) => score(b) - score(a));
    }
    return copy;
  }, [creators, platform, search, sortBy, tagFilter]);

  const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageCreators = useMemo(
    () => visible.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE),
    [visible, currentPage]
  );

  const handleVote = (creatorId, data) => {
    setCreators((prev) => prev.map((c) => (c.id === creatorId
      ? { ...c, votes: data.votes ?? c.votes, votes_month: data.votes_month ?? c.votes_month }
      : c)));
  };

  const openCreate = () => {
    if (!user) {
      toast.info("Connecte-toi pour publier ta chaîne");
      setPendingAuthAction("publish");
      setShowAuth(true);
      return;
    }
    setEditingChannel(null);
    setShowForm(true);
  };

  const openEdit = (creator) => {
    setEditingChannel(creator);
    setShowForm(true);
  };

  // Filtre la liste sur une étiquette, comme sur Best Serveur.
  const openCreatorList = ({ tag = "" } = {}) => {
    setTagFilter(normalizeTag(tag));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Reprend l'action demandée avant la connexion (retour OAuth ou rechargement)
  useEffect(() => {
    if (!user) return;
    setShowAuth(false);
    if (consumePendingAuthAction() === "publish") openCreate();
  }, [user]);

  // Lien direct depuis la fiche créateur : /best-creator?publish=1
  useEffect(() => {
    if (publishHandled || urlParams.get("publish") !== "1") return;
    if (user === null && !authChecked) return;
    setPublishHandled(true);
    const params = new URLSearchParams(window.location.search);
    params.delete("publish");
    const next = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ""}`;
    window.history.replaceState({}, "", next);
    openCreate();
  }, [user, authChecked, publishHandled]);

  const confirmDelete = async () => {
    if (!channelToDelete) return;
    setDeleteBusy(true);
    try {
      await base44.entities.CreatorChannel.delete(channelToDelete.id);
      setCreators((prev) => prev.filter((c) => c.id !== channelToDelete.id));
      toast.success("Annonce supprimée");
      setChannelToDelete(null);
    } catch {
      toast.error("Suppression impossible. Réessaie dans un instant.");
    }
    setDeleteBusy(false);
  };

  const handleSaved = (channel) => {
    if (!channel) return;
    setCreators((prev) => {
      const exists = prev.some((c) => c.id === channel.id);
      return exists
        ? prev.map((c) => (c.id === channel.id ? { ...c, ...channel } : c))
        : [channel, ...prev];
    });
    setShowForm(false);
    toast.success(editingChannel ? "Chaîne mise à jour !" : "Chaîne publiée !");
  };

  // Quota : 3 chaînes maximum par plateforme et par utilisateur.
  const ownedCounts = useMemo(() => {
    const mine = user ? creators.filter((c) => c.owner_email === user.email) : [];
    const result = {};
    Object.keys(CREATOR_PLATFORMS).forEach((key) => {
      result[key] = mine.filter((c) => c.platform === key).length;
    });
    return result;
  }, [creators, user]);

  // Onglet "Toutes" : classement général. Sinon : uniquement le top de la plateforme choisie.
  const rankingBlocks = useMemo(() => {
    if (!platform) {
      return [{ title: "Classement général", creators: generalTop, accentColor: "#a855f7", emptyText: "Aucune chaîne classée" }];
    }
    const meta = CREATOR_PLATFORMS[platform];
    return [{
      title: `Top ${meta.label}`,
      creators: platformTops[platform] || [],
      accentColor: meta.color,
      emptyText: `Aucune chaîne ${meta.label}`,
    }];
  }, [platform, generalTop, platformTops]);

  const hasVoteAuto = !!user?.has_vote_auto &&
    (!user?.vote_auto_until || new Date(user.vote_auto_until).getTime() > Date.now());

  return (
    <div
      className="min-h-screen relative vip-page"
      style={{
        background: "linear-gradient(180deg, rgba(18,9,28,0.85) 0%, rgba(26,14,46,0.82) 40%, rgba(18,9,28,0.88) 100%)",
      }}
    >
      <div
        className="fixed inset-0 pointer-events-none vip-own-bg"
        style={{
          backgroundImage: "url(/media/tuto-gaming/3215bd138_Gemini_Generated_Image_fjt2ptfjt2ptfjt2.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          zIndex: 0,
        }}
      />
      <div
        className="fixed inset-0 pointer-events-none vip-own-bg"
        style={{
          background: "linear-gradient(180deg, rgba(18,9,28,0.55) 0%, rgba(18,9,28,0.4) 50%, rgba(18,9,28,0.7) 100%)",
          zIndex: 1,
        }}
      />

      <ProspecteursHeader user={user} trixBalance={user?.trix_balance || 0} />

      <div className="relative z-10 flex w-full pb-12 pr-2 sm:pr-4">
        <ProspecteursSidebar
          active="creators"
          user={user}
          onConfigureVoteAuto={() => setShowAutoVote(true)}
        />

        <div className="flex-1 px-4 sm:px-6 py-5 min-w-0">
          <SeoBreadcrumbs
            items={[
              { label: "Accueil", href: "/" },
              { label: "Best Creator" },
            ]}
          />
          {/* Retour + Publier */}
          <div className="flex items-center justify-between mb-5 gap-2">
            <Link to="/" className="inline-flex items-center gap-1.5 text-white/50 hover:text-white transition tap-sm">
              <ArrowLeft className="w-4 h-4" />
              <span className="text-xs font-bold">Retour au Hub</span>
            </Link>
            <div className="flex items-center gap-2">
              {hasVoteAuto && (
                <button
                  onClick={() => setShowAutoVote(true)}
                  className="flex items-center gap-1.5 h-9 px-3 rounded-xl text-xs font-bold transition hover:opacity-90 tap-sm"
                  style={{ background: "rgba(191,0,255,0.12)", color: "#d946ef", border: "1px solid rgba(191,0,255,0.25)" }}
                >
                  <Zap className="w-4 h-4" />
                  <span className="hidden sm:inline">Vote Auto</span>
                </button>
              )}
              <button
                onClick={openCreate}
                className="flex items-center gap-1.5 h-9 px-4 rounded-xl text-xs font-bold text-white transition hover:opacity-90 tap-sm"
                style={{ background: "linear-gradient(135deg, #a855f7, #6d28d9)", boxShadow: "0 0 12px rgba(168,85,247,0.25)" }}
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Publier ma chaîne</span>
                <span className="sm:hidden">Publier</span>
              </button>
            </div>
          </div>

          {/* Titre */}
          <div className="flex items-center gap-2 mb-5">
            <div
              className="flex-1 h-10 px-5 rounded-xl flex items-center gap-2"
              style={{ background: "rgba(168,85,247,0.10)", border: "1px solid rgba(168,85,247,0.25)" }}
            >
              <Sparkles className="w-4 h-4" style={{ color: "#a855f7", filter: "drop-shadow(0 0 6px rgba(168,85,247,0.8))" }} />
              <h1 className="text-xs font-black tracking-wider uppercase text-white">Best Creator</h1>
              <span className="text-[9px] text-white/40 ml-1">· 5 plateformes réunies</span>
            </div>
            <div
              className="h-10 px-3 rounded-xl text-xs font-black tracking-wider uppercase flex items-center justify-center gap-1.5"
              style={{ background: "rgba(251,191,36,0.12)", color: "#fbbf24", border: "1px solid rgba(251,191,36,0.25)" }}
            >
              <Trophy className="w-4 h-4" />
              <span className="hidden sm:inline">Classement</span>
            </div>
          </div>

          {/* Catégories : Toutes / YouTube / Twitch */}
          <div className="mb-5">
            <div className="flex items-center gap-2 mb-3">
              <h2 className="text-xs font-black tracking-wider uppercase text-white">Catégories</h2>
              <span className="text-[9px] text-white/40 ml-auto">5 plateformes</span>
            </div>
            <CreatorPlatformCards
              selected={platform}
              onSelect={setPlatform}
              counts={counts}
              loading={loading}
            />
          </div>

          {/* Classement : général sur "Toutes", top de la plateforme sélectionnée sinon */}
          {platform ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-5">
              <div className="lg:col-span-7">
                <CreatorTopPanel
                  title={`Top 5 ${CREATOR_PLATFORMS[platform].label}`}
                  creators={platformTops[platform] || []}
                  loading={loading}
                  emptyText={`Aucune chaîne ${CREATOR_PLATFORMS[platform].label}`}
                />
              </div>
              <div className="lg:col-span-5 space-y-4">
                <LatestCreatorCard creators={creators} platform={platform} loading={loading} />
                <CreatorGuideCard />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 mb-5 md:max-w-xl">
              {rankingBlocks.map((block) => (
                <CreatorRankingBlock key={block.title} {...block} loading={loading} />
              ))}
            </div>
          )}

          {/* Liste des chaînes */}
          <div id="best-creator-list" className="rounded-2xl p-4 sm:p-5" style={{ background: "rgba(18,9,28,0.6)", border: "1px solid rgba(168,85,247,0.2)" }}>
            <div className="flex items-center gap-2 mb-3">
              <h2 className="text-xs font-black tracking-wider uppercase text-white">
                {platform ? `Chaînes ${CREATOR_PLATFORMS[platform].label}` : "Toutes les chaînes"}
              </h2>
              <span className="text-[9px] text-white/40 ml-auto">
                {visible.length} chaîne{visible.length !== 1 ? "s" : ""}
              </span>
            </div>

            <div className="mb-4">
              <CreatorSearchBar
                search={search}
                onSearchChange={setSearch}
                sortBy={sortBy}
                onSortChange={setSortBy}
                activeTag={tagFilter}
                onClearTag={() => setTagFilter("")}
              />
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="rounded-xl overflow-hidden" style={{ background: "rgba(18,9,28,0.6)", border: "1px solid rgba(168,85,247,0.15)" }}>
                    <div className="h-24" style={{ background: "rgba(255,255,255,0.04)" }} />
                    <div className="p-3 space-y-2">
                      <div className="h-3 w-2/3 rounded" style={{ background: "rgba(255,255,255,0.06)" }} />
                      <div className="h-2 w-full rounded" style={{ background: "rgba(255,255,255,0.04)" }} />
                      <div className="h-2 w-4/5 rounded" style={{ background: "rgba(255,255,255,0.04)" }} />
                    </div>
                  </div>
                ))}
              </div>
            ) : visible.length === 0 ? (
              <div className="rounded-xl p-8 text-center" style={{ background: "rgba(18,9,28,0.4)", border: "1px dashed rgba(138,79,255,0.15)" }}>
                <Youtube className="w-8 h-8 mx-auto mb-2 text-white/15" />
                <Twitch className="w-8 h-8 mx-auto mb-2 text-white/15" />
                <p className="text-xs text-white/40 mb-3">
                  {search || tagFilter ? "Aucune chaîne ne correspond à cette recherche" : "Aucune chaîne pour le moment"}
                </p>
                {search || tagFilter ? (
                  <button
                    onClick={() => { setSearch(""); setTagFilter(""); }}
                    className="h-9 px-4 rounded-lg text-xs font-bold text-white tap-sm"
                    style={{ background: "rgba(168,85,247,0.18)", border: "1px solid rgba(168,85,247,0.4)" }}
                  >
                    Effacer les filtres
                  </button>
                ) : (
                  <button
                    onClick={openCreate}
                    className="h-9 px-4 rounded-lg text-xs font-bold text-white tap-sm"
                    style={{ background: "linear-gradient(135deg, #a855f7, #6d28d9)" }}
                  >
                    Publier la première chaîne
                  </button>
                )}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {pageCreators.map((creator, i) => (
                    <CreatorChannelCard
                      key={creator.id}
                      creator={creator}
                      rank={(currentPage - 1) * PAGE_SIZE + i + 1}
                      user={user}
                      onVote={handleVote}
                      onEdit={openEdit}
                      onDelete={setChannelToDelete}
                      onTagClick={(tag) => openCreatorList({ tag })}
                    />
                  ))}
                </div>
                <NumberedPagination
                  page={currentPage}
                  pageSize={PAGE_SIZE}
                  total={visible.length}
                  onPageChange={setPage}
                  scrollToId="best-creator-list"
                  className="mt-5"
                />
              </>
            )}
          </div>

          <SeoContentBlock
            eyebrow="Best Creator"
            title="Le classement des créateurs de contenu francophones"
            intro="Best Creator met en lumière les créateurs qui animent la communauté Matrix Hub. Publiez votre chaîne, présentez votre univers et laissez les visiteurs voter pour vous. Le classement général et les classements par plateforme sont recalculés chaque mois à partir des votes reçus et des boosts, afin de récompenser les créateurs les plus réguliers et les plus soutenus."
            sections={[
              { title: "YouTube et Twitch", text: "Ajoutez votre chaîne YouTube ou Twitch, récupérez automatiquement votre avatar et votre bannière, puis suivez votre progression." },
              { title: "TikTok, Instagram et Snapchat", text: "Partagez aussi vos profils de créateur sur les réseaux sociaux et rendez vos contenus courts immédiatement découvrables." },
              { title: "Votes communautaires", text: "Les visiteurs peuvent voter une fois toutes les 2 heures par créateur préféré, connectés ou non, avec un suivi des votes mensuels." },
              { title: "Vote Auto", text: "Les abonnés Vote Auto soutiennent automatiquement jusqu'à trois chaînes chaque jour, sans action manuelle." },
              { title: "Boosts de visibilité", text: "Boostez une chaîne pour la mettre en avant sur la page et lui donner un avantage dans le classement." },
              { title: "Profils publics", text: "Chaque créateur dispose d'une fiche publique avec ses liens, sa description et ses statistiques de votes." },
            ]}
            faq={[
              { question: "Comment faire connaître ma chaîne YouTube ou Twitch ?", answer: "Publiez votre chaîne sur Best Creator : elle apparaît immédiatement dans l'annuaire, dans le classement de sa plateforme et sur une fiche publique partageable avec ses liens et sa description." },
              { question: "Le référencement de ma chaîne est-il gratuit ?", answer: "Oui, la publication et le référencement de vos chaînes sont gratuits. Chaque compte peut publier jusqu'à trois chaînes par plateforme (YouTube, Twitch, TikTok, Instagram, Snapchat)." },
              { question: "Comment fonctionne le classement Best Creator ?", answer: "Le classement additionne les votes du mois et les boosts reçus, puis remet les compteurs à zéro chaque mois. Un classement général et un classement par plateforme sont affichés sur la page." },
              { question: "Qu'est-ce que le Vote Auto ?", answer: "Le Vote Auto est une option qui soutient automatiquement jusqu'à trois chaînes chaque jour, sans action manuelle, pour les créateurs qui veulent progresser régulièrement dans le classement." },
              { question: "Où trouver les serveurs et communautés à rejoindre ?", answer: "L'annuaire Best Serveur réunit les serveurs Discord et Nexus gaming par catégorie et par étiquette, avec leurs votes et leurs liens d'invitation." },
            ]}
            links={[
              { href: "/best-serveurs", label: "Best Serveur : l'annuaire de serveurs" },
              { href: "/nexus", label: "Nexus : serveurs et salons vocaux" },
              { href: "/tuto-gaming", label: "Guides et tutoriels gaming" },
              { href: "/farming", label: "Farming Simulator 25" },
              { href: "/minecraft", label: "Guides Minecraft" },
              { href: "/rocket-league", label: "Rocket League" },
              { href: "/fortnite-maps", label: "Codes de maps Fortnite" },
              { href: "/gta-6", label: "GTA VI" },
              { href: "/about", label: "À propos de Matrix Hub" },
            ]}
            itemList={topCreatorsSeo}
          />
        </div>
      </div>

      {showForm && (
        <CreateCreatorModal
          channel={editingChannel}
          ownedCounts={ownedCounts}
          onClose={() => setShowForm(false)}
          onSaved={handleSaved}
        />
      )}

      {showAutoVote && user && (
        <CreatorAutoVoteModal user={user} creators={creators} onClose={() => setShowAutoVote(false)} />
      )}

      {channelToDelete && (
        <CreatorDeleteConfirm
          creator={channelToDelete}
          busy={deleteBusy}
          onCancel={() => !deleteBusy && setChannelToDelete(null)}
          onConfirm={confirmDelete}
        />
      )}

      <AuthModal
        open={showAuth}
        onClose={() => { setShowAuth(false); clearPendingAuthAction(); }}
        redirectTo={window.location.pathname + window.location.search}
      />
    </div>
  );
}