import { useCallback, useMemo } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchYouTubeRaw, mergeYouTubeLocal } from "@/hooks/useYouTube";

/**
 * YouTube "Trending" chart (videos.list chart=mostPopular), paginated with
 * nextPageToken. The home feed uses category charts, so the two stay distinct.
 */
export default function useTrendingFeed() {
  const query = useInfiniteQuery({
    queryKey: ["trending-feed"],
    queryFn: async ({ pageParam }) => {
      const res = await fetchYouTubeRaw("trending", {
        maxResults: 24,
        paginated: true,
        ...(pageParam ? { pageToken: pageParam } : {}),
      });
      return { videos: res?.videos || [], next: res?.nextPageToken || undefined };
    },
    initialPageParam: null,
    getNextPageParam: (lastPage) => lastPage?.next,
    staleTime: 5 * 60 * 1000,
  });

  const videos = useMemo(
    () => mergeYouTubeLocal((query.data?.pages || []).flatMap((p) => p.videos), []),
    [query.data]
  );

  const loadMore = useCallback(() => {
    if (query.hasNextPage && !query.isFetchingNextPage) query.fetchNextPage();
  }, [query.hasNextPage, query.isFetchingNextPage, query.fetchNextPage]);

  return {
    videos,
    isLoading: query.isPending,
    isLoadingMore: query.isFetchingNextPage,
    hasMore: !!query.hasNextPage,
    loadMore,
    refetch: query.refetch,
  };
}
