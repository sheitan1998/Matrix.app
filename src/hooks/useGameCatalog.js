import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { base44 } from "@/api/base44Client";

export const GAME_CATEGORIES = [
  "Action",
  "Aventure",
  "Course",
  "Sport",
  "Puzzle",
  "Arcade",
  "Stratégie",
  "Simulation",
  "Casual",
  "Réflexion",
  "Multijoueur",
];

const PAGE_SIZE = 48;
const SEARCH_DEBOUNCE_MS = 400;
const REQUEST_TIMEOUT_MS = 45000;

function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`Délai dépassé (${ms} ms)`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

/**
 * Catalogue Nexus Game paginé côté serveur : chaque page est une requête
 * filtrée (catégorie, recherche, format…) et le total vient du serveur.
 */
export default function useGameCatalog() {
  const [games, setGames] = useState([]);
  const [total, setTotal] = useState(0);
  const [cursor, setCursor] = useState(null);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const [updatedAt, setUpdatedAt] = useState(null);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState("Tous");
  const [sortBy, setSortBy] = useState("popular");
  const [format, setFormat] = useState("all");
  const [compatibility, setCompatibility] = useState("all");
  const [duration, setDuration] = useState("all");
  const [difficulty, setDifficulty] = useState("all");

  const requestRef = useRef(0);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [search]);

  const load = useCallback(
    async ({ append = false, nextCursor = null } = {}) => {
      const requestId = ++requestRef.current;
      if (append) setLoadingMore(true);
      else {
        setLoading(true);
        setError("");
      }

      try {
        const res = await withTimeout(
          base44.functions.invoke("gameCatalog", {
            action: "catalog",
            limit: PAGE_SIZE,
            search: debouncedSearch,
            category,
            sort: sortBy,
            format,
            compatibility,
            duration,
            difficulty,
            ...(nextCursor ? { cursor: nextCursor } : {}),
          }),
          REQUEST_TIMEOUT_MS
        );
        const data = res?.data || {};
        if (data.error) throw new Error(data.error);
        if (requestId !== requestRef.current) return;

        const incoming = Array.isArray(data.games) ? data.games : [];
        setGames((prev) => (append ? [...prev, ...incoming] : incoming));
        setTotal(Number(data.total) || 0);
        setHasMore(Boolean(data.has_more));
        setCursor(data.next_cursor || null);
        setUpdatedAt(data.updated_at || null);
      } catch (err) {
        if (requestId !== requestRef.current) return;
        console.error("[useGameCatalog] catalogue indisponible:", err?.message || err);
        if (!append) {
          setGames([]);
          setTotal(0);
          setHasMore(false);
          setCursor(null);
        }
        setError("Impossible de joindre le catalogue. Réessaie dans un instant.");
      } finally {
        if (requestId === requestRef.current) {
          setLoading(false);
          setLoadingMore(false);
        }
      }
    },
    [debouncedSearch, category, sortBy, format, compatibility, duration, difficulty]
  );

  useEffect(() => {
    load({ append: false });
  }, [load]);

  const activeFilterCount = useMemo(
    () =>
      [category !== "Tous", format !== "all", compatibility !== "all", duration !== "all", difficulty !== "all"].filter(
        Boolean
      ).length,
    [category, format, compatibility, duration, difficulty]
  );

  const resetFilters = () => {
    setCategory("Tous");
    setSortBy("popular");
    setFormat("all");
    setCompatibility("all");
    setDuration("all");
    setDifficulty("all");
    setSearch("");
  };

  const loadMore = useCallback(() => {
    if (loading || loadingMore || !hasMore || !cursor) return;
    load({ append: true, nextCursor: cursor });
  }, [loading, loadingMore, hasMore, cursor, load]);

  return {
    games,
    filtered: games,
    visibleGames: games,
    total,
    updatedAt,
    stale: false,
    hasMore,
    loading,
    loadingMore,
    error,
    search,
    setSearch,
    category,
    setCategory,
    sortBy,
    setSortBy,
    format,
    setFormat,
    compatibility,
    setCompatibility,
    duration,
    setDuration,
    difficulty,
    setDifficulty,
    activeFilterCount,
    resetFilters,
    loadMore,
    reload: () => load({ append: false }),
  };
}