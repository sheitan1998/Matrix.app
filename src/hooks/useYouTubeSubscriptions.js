import { useCallback, useEffect, useState } from "react";

/** Maps a subscriptions.list item to the lightweight channel shape used by the UI. */
export function mapSubscription(item) {
  const sn = item.snippet || {};
  return {
    id: sn.resourceId?.channelId || item.id,
    name: sn.title || "",
    description: sn.description || "",
    avatar_url: sn.thumbnails?.high?.url || sn.thumbnails?.medium?.url || sn.thumbnails?.default?.url || "",
  };
}

/**
 * Subscriptions of the connected YouTube account (subscriptions.list?mine=true,
 * youtube.readonly scope). Status: "disconnected" | "loading" | "ready" | "error".
 */
export default function useYouTubeSubscriptions(token) {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState(token ? "loading" : "disconnected");
  const [error, setError] = useState(null);
  const [nextPageToken, setNextPageToken] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);

  const fetchPage = useCallback(async (pageToken) => {
    const params = new URLSearchParams({
      part: "snippet",
      mine: "true",
      maxResults: "50",
      order: "alphabetical",
    });
    if (pageToken) params.set("pageToken", pageToken);
    const res = await fetch(`https://www.googleapis.com/youtube/v3/subscriptions?${params}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      const err = new Error(body.error?.message || `YouTube API ${res.status}`);
      err.status = res.status;
      throw err;
    }
    return res.json();
  }, [token]);

  const load = useCallback(async () => {
    if (!token) {
      setItems([]);
      setNextPageToken(null);
      setStatus("disconnected");
      return;
    }
    setStatus("loading");
    setError(null);
    try {
      const data = await fetchPage();
      setItems((data.items || []).map(mapSubscription));
      setNextPageToken(data.nextPageToken || null);
      setStatus("ready");
    } catch (e) {
      setError(e);
      setStatus("error");
    }
  }, [token, fetchPage]);

  useEffect(() => { load(); }, [load]);

  const loadMore = useCallback(async () => {
    if (!nextPageToken || loadingMore) return;
    setLoadingMore(true);
    try {
      const data = await fetchPage(nextPageToken);
      setItems((prev) => [...prev, ...(data.items || []).map(mapSubscription)]);
      setNextPageToken(data.nextPageToken || null);
    } catch (e) {
      setError(e);
    } finally {
      setLoadingMore(false);
    }
  }, [nextPageToken, loadingMore, fetchPage]);

  return { items, status, error, hasMore: !!nextPageToken, loadingMore, loadMore, reload: load };
}
