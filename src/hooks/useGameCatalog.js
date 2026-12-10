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

const PAGE_SIZE = 20;
const SEARCH_DEBOUNCE_MS = 400;
const REQUEST_TIMEOUT_MS = 45000;
const PAGE_CACHE_LIMIT = 80;

// Cache mémoire des pages déjà vues : revenir en arrière est instantané.
const pageCache = new Map();

function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`Délai dépassé (${ms} ms)`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

const pageKey = (filters, page) => JSON.stringify({ ...filters, page });

/**
 * Catalogue Nexus Game paginé côté serveur : chaque page est une requête
 * filtrée (catégorie, recherche, format…) et le total vient du serveur.
 * Les pages visitées restent en mémoire pour une navigation instantanée.
 */
export default function useGameCatalog() {
  const [games, setGames] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatedAt, setUpdatedAt] = useState(null);

  const [search, setSearchState] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategoryState] = useState("Tous");
  const [sortBy, setSortByState] = useState("popular");
  const [format, setFormatState] = useState("all");
  const [compatibility, setCompatibilityState] = useState("all");
  const [duration, setDurationState] = useState("all");
  const [difficulty, setDifficultyState] = useState("all");

  const requestRef = useRef(0);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [search]);

  const load = useCallback(
    async (nextPage = 1, force = false) => {
      const targetPage = Math.max(1, Math.floor(Number(nextPage) || 1));
      const filters = {
        search: debouncedSearch,
        category,
        sort: sortBy,
        format,
        compatibility,
        duration,
        difficulty,
      };
      const key = pageKey(filters, targetPage);
      const cached = force ? null : pageCache.get(key);

      if (cached) {
        setGames(cached.games);
        setTotal(cached.total);
        setTotalPages(cached.total_pages);
        setPage(targetPage);
        setUpdatedAt(cached.updated_at || null);
        setError("");
        setLoading(false);
        return;
      }

      const requestId = ++requestRef.current;
      setLoading(true);
      setError("");
      setGames([]);

      try {
        const res = await withTimeout(
          base44.functions.invoke("gameCatalog", {
            action: "catalog",
            limit: PAGE_SIZE,
            page: targetPage,
            ...filters,
          }),
          REQUEST_TIMEOUT_MS
        );
        const data = res?.data || {};
        if (data.error) throw new Error(data.error);
        if (requestId !== requestRef.current) return;

        const incoming = Array.isArray(data.games) ? data.games : [];
        const nextTotal = Number(data.total) || 0;
        const nextTotalPages = Math.max(1, Math.ceil(nextTotal / PAGE_SIZE));

        setGames(incoming);
        setTotal(nextTotal);
        setTotalPages(nextTotalPages);
        setPage(targetPage);
        setUpdatedAt(data.updated_at || null);

        pageCache.set(key, {
          games: incoming,
          total: nextTotal,
          total_pages: nextTotalPages,
          updated_at: data.updated_at || null,
        });
        if (pageCache.size > PAGE_CACHE_LIMIT) {
          pageCache.delete(pageCache.keys().next().value);
        }
      } catch (err) {
        if (requestId !== requestRef.current) return;
        console.error("[useGameCatalog] catalogue indisponible:", err?.message || err);
        setGames([]);
        setTotal(0);
        setTotalPages(1);
        setError("Impossible de joindre le catalogue. Réessaie dans un instant.");
      } finally {
        if (requestId === requestRef.current) setLoading(false);
      }
    },
    [debouncedSearch, category, sortBy, format, compatibility, duration, difficulty]
  );

  useEffect(() => {
    load(page);
  }, [load, page]);

  const setSearch = useCallback((value) => {
    setSearchState(value);
    setPage(1);
  }, []);
  const setCategory = useCallback((value) => {
    setCategoryState(value);
    setPage(1);
  }, []);
  const setSortBy = useCallback((value) => {
    setSortByState(value);
    setPage(1);
  }, []);
  const setFormat = useCallback((value) => {
    setFormatState(value);
    setPage(1);
  }, []);
  const setCompatibility = useCallback((value) => {
    setCompatibilityState(value);
    setPage(1);
  }, []);
  const setDuration = useCallback((value) => {
    setDurationState(value);
    setPage(1);
  }, []);
  const setDifficulty = useCallback((value) => {
    setDifficultyState(value);
    setPage(1);
  }, []);

  const goToPage = useCallback(
    (next) => {
      const target = Math.min(Math.max(1, Math.floor(Number(next) || 1)), Math.max(1, totalPages));
      setPage(target);
    },
    [totalPages]
  );

  const activeFilterCount = useMemo(
    () =>
      [category !== "Tous", format !== "all", compatibility !== "all", duration !== "all", difficulty !== "all"].filter(
        Boolean
      ).length,
    [category, format, compatibility, duration, difficulty]
  );

  const resetFilters = () => {
    setCategoryState("Tous");
    setSortByState("popular");
    setFormatState("all");
    setCompatibilityState("all");
    setDurationState("all");
    setDifficultyState("all");
    setSearchState("");
    setPage(1);
  };

  return {
    games,
    filtered: games,
    visibleGames: games,
    total,
    updatedAt,
    stale: false,
    page,
    pageSize: PAGE_SIZE,
    totalPages,
    loading,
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
    goToPage,
    reload: () => load(page, true),
  };
}