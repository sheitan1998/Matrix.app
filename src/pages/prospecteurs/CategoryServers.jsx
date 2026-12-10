import React, { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { ArrowLeft, Server as ServerIcon } from "lucide-react";
import { toast } from "sonner";
import ProspecteursHeader from "@/components/prospecteurs/ProspecteursHeader";
import ProspecteursSidebar from "@/components/prospecteurs/ProspecteursSidebar";
import ServerDirectoryCard from "@/components/prospecteurs/ServerDirectoryCard";
import ServerSearchBar from "@/components/prospecteurs/ServerSearchBar";
import { LatestServerCard, CategoryGuideCard, CategoryTopPanel } from "@/components/prospecteurs/CategoryInfoPanels";
import CreateAdModal from "@/components/prospecteurs/CreateAdModal";
import { fetchAllServers, sortByScore, slugify, detectServerType, invalidateAllServersCache } from "@/lib/serverDirectory";
import { serverMatchesCategory } from "@/lib/serverCategories";
import usePageSEO from "@/hooks/usePageSEO";
import useNotFoundMeta from "@/hooks/useNotFoundMeta";
import {
  parseCategoryParams,
  buildCategoryQuery,
  filterServers,
  sortServers,
} from "@/lib/bestServeurDirectory";
import { DirectoryError } from "@/components/prospecteurs/DirectoryState";
import SeoBreadcrumbs from "@/components/seo/SeoBreadcrumbs";
import SeoContentBlock from "@/components/seo/SeoContentBlock";
import { serverPath, guideLinksFor } from "@/lib/serverSeo";
import { SITE_URL } from "@/lib/seoRoutes";
import NumberedPagination from "@/components/NumberedPagination";

const PAGE_SIZE = 20;
const CACHE_TTL_MS = 60_000;
const isRateLimit = (err) => err?.status === 429 || /rate limit/i.test(err?.message || "");

// Cache partagé entre les pages catégorie : changer de catégorie ne relance pas les requêtes.
let categoriesCache = { at: 0, items: null };
let serversCache = { at: 0, items: null };

const loadCategories = async () => {
  if (categoriesCache.items && Date.now() - categoriesCache.at < CACHE_TTL_MS) return categoriesCache.items;
  const res = await base44.entities.ServerCategory.filter({ is_active: true }, "sort_order", 200);
  const items = Array.isArray(res) ? res : res?.items || [];
  categoriesCache = { at: Date.now(), items };
  return items;
};

const loadServers = async () => {
  if (serversCache.items && Date.now() - serversCache.at < CACHE_TTL_MS) return serversCache.items;
  const items = await fetchAllServers();
  serversCache = { at: Date.now(), items };
  return items;
};

// Un 429 est temporaire : une seule nouvelle tentative suffit dans la plupart des cas.
const withRateLimitRetry = async (fn) => {
  try {
    return await fn();
  } catch (err) {
    if (!isRateLimit(err)) throw err;
    await new Promise((resolve) => setTimeout(resolve, 2500));
    return fn();
  }
};

export default function CategoryServers() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [category, setCategory] = useState(null);
  const [categorySlugs, setCategorySlugs] = useState([]);
  const [servers, setServers] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const initialParams = useMemo(() => parseCategoryParams(window.location.search), []);
  const [search, setSearch] = useState(initialParams.q);
  const [sortBy, setSortBy] = useState(initialParams.sort);
  const [tagFilter, setTagFilter] = useState(initialParams.tag);
  const [page, setPage] = useState(1);
  const [editingAd, setEditingAd] = useState(null);

  const categoryName = (category?.name || "").trim();
  const emptyCategory = !loading && !!category && servers.length === 0;
  const categoryMissing = !loading && !loadError && !category;
  useNotFoundMeta(categoryMissing);

  // SEO : métadonnées propres à la catégorie réellement chargée.
  // Une catégorie absente ou vide n'est pas indexée (page sans contenu propre).
  usePageSEO({
    title: category
      ? `Serveurs ${categoryName} — classement Best Serveur | Matrix Hub`
      : "Serveurs par catégorie — Best Serveur | Matrix Hub",
    description: category
      ? `Annuaire des serveurs ${categoryName} classés par votes sur Matrix Hub : descriptions, liens d'invitation, nombre de membres et recrutement de joueurs.`
      : "Parcourez les serveurs de jeu par catégorie sur Matrix Hub : classements, descriptions et liens d'invitation.",
    path: `/best-serveurs/category/${slug}`,
    noindex: !loading && (!category || emptyCategory),
  });

  useEffect(() => {
    let active = true;
    const fetchData = async () => {
      setLoading(true);
      setLoadError(false);
      base44.auth.me().then((u) => { if (active) setUser(u); }).catch(() => { if (active) setUser(null); });

      try {
        const categories = await withRateLimitRetry(loadCategories);
        if (!active) return;
        setCategorySlugs((categories || []).map((c) => c.slug).filter(Boolean));
        const cat = (categories || []).find((c) => c.slug === slug) || null;
        setCategory(cat);
        if (!cat) return;

        // Unified: fetch all server ads, then keep those owning this category (multi-catégories incluses)
        const list = await withRateLimitRetry(loadServers);
        if (!active) return;
        setServers((list || []).filter((server) => serverMatchesCategory(server, { slug, name: cat.name })));
      } catch {
        if (!active) return;
        setServers([]);
        setLoadError(true);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchData();
    return () => { active = false; };
  }, [slug, reloadKey]);

  // Recherche, étiquette et tri conservés dans l'URL ; le canonique reste la page nue.
  useEffect(() => {
    const next = `${window.location.pathname}${buildCategoryQuery({ q: search, tag: tagFilter, sort: sortBy })}`;
    if (window.location.pathname + window.location.search !== next) {
      window.history.replaceState({}, "", next);
    }
  }, [search, tagFilter, sortBy]);

  // Toute recherche ou tout filtre repart de la première page.
  useEffect(() => { setPage(1); }, [slug, search, tagFilter, sortBy]);

  const top5 = useMemo(() => sortByScore(servers).slice(0, 5), [servers]);

  const visibleServers = useMemo(
    () => sortServers(filterServers(servers, { search, tag: tagFilter }), sortBy),
    [servers, search, sortBy, tagFilter]
  );

  const totalPages = Math.max(1, Math.ceil(visibleServers.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageServers = useMemo(
    () => visibleServers.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE),
    [visibleServers, currentPage]
  );

  const handleVote = (adId, data) => {
    setServers((prev) => prev.map((s) => (s.id === adId ? {
      ...s,
      votes: data.votes ?? s.votes,
      votes_month: data.votes_month ?? s.votes_month,
      clicks: data.clicks ?? s.clicks,
      clicks_month: data.clicks_month ?? s.clicks_month,
    } : s)));
    serversCache = { at: 0, items: null };
    invalidateAllServersCache();
  };

  const handleUpdateAd = async (data) => {
    if (!editingAd) return;
    try {
      const payload = {
        ...data,
        slug: slugify(data.title),
        server_type: detectServerType(data.discord_link),
      };
      const res = await base44.functions.invoke("serverSearch", {
        action: "updateAd",
        serverAdId: editingAd.id,
        data: payload,
      });
      if (res.data?.error) {
        toast.error(res.data.error);
        return;
      }
      const updated = res.data?.ad || { ...editingAd, ...payload };
      setServers((prev) =>
        prev
          .map((s) => (s.id === editingAd.id ? { ...s, ...updated } : s))
          .filter((s) => serverMatchesCategory(s, { slug, name: categoryName }))
      );
      serversCache = { at: 0, items: null };
      invalidateAllServersCache();
      setEditingAd(null);
      toast.success("Serveur modifié !");
    } catch (err) {
      toast.error(err?.response?.data?.error || "Erreur lors de la modification");
    }
  };

  const handleDeleteServer = (id) => {
    setServers((prev) => prev.filter((s) => s.id !== id));
    serversCache = { at: 0, items: null };
    invalidateAllServersCache();
  };

  if (!loading && loadError) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4" style={{ background: "#12091c" }}>
        <DirectoryError
          message="Impossible de charger cette catégorie pour le moment."
          onRetry={() => setReloadKey((key) => key + 1)}
        />
        <Link to="/best-serveurs" className="h-9 px-4 rounded-lg text-xs font-bold flex items-center gap-1.5" style={{ background: "rgba(138,79,255,0.15)", color: "#a855f7", border: "1px solid rgba(138,79,255,0.2)" }}>
          <ArrowLeft className="w-4 h-4" /> Retour à l'annuaire
        </Link>
      </div>
    );
  }

  if (!loading && !category) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4" style={{ background: "#12091c" }}>
        <ServerIcon className="w-12 h-12 text-white/20" />
        <p className="text-sm text-white/50">Catégorie introuvable</p>
        <Link to="/best-serveurs" className="h-9 px-4 rounded-lg text-xs font-bold flex items-center gap-1.5" style={{ background: "rgba(138,79,255,0.15)", color: "#a855f7", border: "1px solid rgba(138,79,255,0.2)" }}>
          <ArrowLeft className="w-4 h-4" /> Retour à l'annuaire
        </Link>
      </div>
    );
  }

  const accentColor = "#a855f7";

  return (
    <div className="min-h-screen relative" style={{ background: "linear-gradient(180deg, rgba(18,9,28,0.85) 0%, rgba(26,14,46,0.82) 40%, rgba(18,9,28,0.88) 100%)" }}>
      <ProspecteursHeader user={user} trixBalance={user?.trix_balance || 0} />
      <div className="relative z-10 flex w-full pb-12 pr-2 sm:pr-4">
        <ProspecteursSidebar active="servers" />
        <div className="flex-1 px-4 sm:px-6 py-5">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-5">
            <button onClick={() => navigate("/best-serveurs")} className="inline-flex items-center gap-1.5 text-white/50 hover:text-white transition tap-sm">
              <ArrowLeft className="w-4 h-4" />
              <span className="text-xs font-bold">Retour aux catégories</span>
            </button>
            <span className="text-white/20 text-xs">/</span>
            <span className="text-xs font-bold text-white">{categoryName || "..."}</span>
          </div>
          <SeoBreadcrumbs
            items={[
              { label: "Accueil", href: "/" },
              { label: "Best Serveur", href: "/best-serveurs" },
              { label: categoryName || "Catégorie" },
            ]}
          />

          {/* Category banner */}
          <div className="relative h-32 sm:h-40 rounded-2xl overflow-hidden mb-5">
            {category?.image_url ? (
              <img src={category.image_url} alt={category.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full" style={{ background: `linear-gradient(135deg, ${accentColor}15, rgba(18,9,28,0.8))` }} />
            )}
            <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(18,9,28,0.3) 0%, rgba(18,9,28,0.9) 100%)" }} />
            <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
              <div>
                <span className="inline-flex items-center gap-1 text-[8px] font-black px-2 py-0.5 rounded uppercase mb-1" style={{ background: `${accentColor}25`, color: accentColor }}>
                  <ServerIcon className="w-2.5 h-2.5" /> Serveurs
                </span>
                <h1 className="text-lg sm:text-2xl font-black text-white">{categoryName}</h1>
                <span className="text-[10px] text-white/40">{servers.length} serveur{servers.length !== 1 ? "s" : ""}</span>
              </div>
            </div>
          </div>

          {/* Top 5 of this category (same universe only) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-5">
            <div className="lg:col-span-5 space-y-4">
              <LatestServerCard servers={servers} category={category ? { slug, name: category.name } : null} loading={loading} />
              <CategoryGuideCard />
            </div>
            <div className="lg:col-span-7">
              <CategoryTopPanel
                title={`Top 5 ${categoryName}`}
                servers={top5}
                loading={loading}
                emptyText="Aucun serveur classé dans cette catégorie pour le moment"
              />
            </div>
          </div>

          {/* Full list */}
          <div id="category-servers-list" className="rounded-2xl p-4 sm:p-5" style={{ background: "rgba(18,9,28,0.6)", border: `1px solid ${accentColor}30` }}>
            <div className="flex items-center gap-2 mb-3">
              <h2 className="text-xs font-black tracking-wider uppercase text-white">Tous les serveurs — {categoryName}</h2>
              <span className="text-[9px] text-white/40 ml-auto">{visibleServers.length} serveur{visibleServers.length !== 1 ? "s" : ""}</span>
            </div>
            <div className="mb-4">
              <ServerSearchBar
                search={search}
                onSearchChange={setSearch}
                sortBy={sortBy}
                onSortChange={setSortBy}
                resultCount={visibleServers.length}
                activeTag={tagFilter}
                onClearTag={() => setTagFilter("")}
              />
            </div>
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="rounded-xl overflow-hidden" style={{ background: "rgba(18,9,28,0.6)", border: "1px solid rgba(138,79,255,0.15)" }}>
                    <div className="h-20" style={{ background: "rgba(255,255,255,0.04)" }} />
                    <div className="p-3 space-y-2">
                      <div className="h-3 w-2/3 rounded" style={{ background: "rgba(255,255,255,0.06)" }} />
                      <div className="h-2 w-full rounded" style={{ background: "rgba(255,255,255,0.04)" }} />
                      <div className="h-2 w-4/5 rounded" style={{ background: "rgba(255,255,255,0.04)" }} />
                    </div>
                  </div>
                ))}
              </div>
            ) : visibleServers.length === 0 ? (
              <div className="rounded-xl p-8 text-center" style={{ background: "rgba(18,9,28,0.4)", border: "1px dashed rgba(138,79,255,0.15)" }}>
                <ServerIcon className="w-8 h-8 mx-auto mb-2 text-white/20" />
                <p className="text-xs text-white/40">
                  {search || tagFilter ? "Aucun serveur ne correspond à cette recherche" : "Aucun serveur dans cette catégorie pour le moment"}
                </p>
                {search || tagFilter ? (
                  <button
                    onClick={() => { setSearch(""); setTagFilter(""); }}
                    className="mt-3 h-8 px-3 rounded-lg text-[10px] font-bold text-white tap-sm"
                    style={{ background: "rgba(168,85,247,0.18)", border: "1px solid rgba(168,85,247,0.4)" }}
                  >
                    Effacer les filtres
                  </button>
                ) : (
                  <Link
                    to="/best-serveurs?publish=1"
                    className="mt-3 inline-flex h-8 px-3 rounded-lg text-[10px] font-bold text-white items-center tap-sm"
                    style={{ background: "rgba(168,85,247,0.18)", border: "1px solid rgba(168,85,247,0.4)" }}
                  >
                    Publier le premier serveur
                  </Link>
                )}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {pageServers.map((server, i) => (
                    <ServerDirectoryCard
                      key={server.id}
                      server={server}
                      rank={(currentPage - 1) * PAGE_SIZE + i + 1}
                      onVote={handleVote}
                      onDelete={handleDeleteServer}
                      onEdit={setEditingAd}
                      onCategoryClick={(targetSlug) => {
                        if (targetSlug && targetSlug !== slug && categorySlugs.includes(targetSlug)) {
                          navigate(`/best-serveurs/category/${targetSlug}`);
                        }
                      }}
                      onTagClick={(tag) => navigate(`/best-serveurs?view=list&tag=${encodeURIComponent(tag)}`)}
                      currentUser={user}
                    />
                  ))}
                </div>
                <NumberedPagination
                  page={currentPage}
                  pageSize={PAGE_SIZE}
                  total={visibleServers.length}
                  onPageChange={setPage}
                  scrollToId="category-servers-list"
                  className="mt-5"
                />
              </>
            )}
          </div>
        </div>
      </div>

      {!loading && category && servers.length > 0 && (
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-12">
          <SeoContentBlock
            eyebrow="Best Serveur"
            title={`Serveurs ${categoryName} : comment choisir sa communauté`}
            intro={`Cette page rassemble ${servers.length > 1 ? `les ${servers.length} serveurs` : "le serveur"} de la catégorie ${categoryName} référencés sur Matrix Hub. Le classement suit les votes : plus une communauté ${categoryName} est soutenue, plus elle remonte dans la liste.`}
            faq={[
              { question: `Comment trouver un bon serveur ${categoryName} ?`, answer: `Regardez d'abord le Top 5 ${categoryName}, puis ouvrez les fiches pour lire la description, les jeux concernés et les étiquettes. Vous pouvez aussi filtrer par étiquette ou chercher un mot-clé dans la liste.` },
              { question: `Comment ajouter mon serveur dans la catégorie ${categoryName} ?`, answer: `Depuis l'annuaire Best Serveur, cliquez sur Publier un serveur et choisissez ${categoryName} parmi vos catégories (trois au maximum). La fiche apparaît ici dès sa publication.` },
            ]}
            links={[
              { href: "/best-serveurs", label: "Tous les serveurs Best Serveur" },
              { href: "/best-creator", label: "Best Creator" },
              ...guideLinksFor(categoryName, slug),
              { href: "/tuto-gaming", label: "Guides et tutoriels gaming" },
            ]}
            itemList={top5.filter((s) => s.title && (s.slug || s.id)).map((s) => ({ name: s.title, url: SITE_URL + serverPath(s) }))}
          />
        </div>
      )}

      {editingAd && (
        <CreateAdModal
          initialType="server"
          editAd={editingAd}
          onClose={() => setEditingAd(null)}
          onSubmit={handleUpdateAd}
        />
      )}
    </div>
  );
}