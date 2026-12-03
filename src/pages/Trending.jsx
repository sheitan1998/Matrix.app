import React, { useEffect, useRef } from "react";
import useTrendingFeed from "@/hooks/useTrendingFeed";
import VideoGrid from "@/components/video/VideoGrid";
import { Flame, Loader2 } from "lucide-react";
import usePullToRefresh from "@/hooks/usePullToRefresh";
import PageSeoBlock from "@/components/seo/PageSeoBlock";
import PullToRefreshIndicator from "@/components/ui/PullToRefreshIndicator";

export default function Trending() {
  const { videos, isLoading, isLoadingMore, hasMore, loadMore, refetch } = useTrendingFeed();
  const sentinelRef = useRef(null);
  const { pulling, pullY } = usePullToRefresh({ onRefresh: refetch });

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !hasMore) return;
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) loadMore(); },
      { rootMargin: "800px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, loadMore, videos.length]);

  return (
    <div className="px-4 lg:px-6 py-6 space-y-6">
      <PullToRefreshIndicator pulling={pulling} pullY={pullY} />
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl gradient-matrix flex items-center justify-center shadow-glow">
          <Flame className="w-6 h-6 text-background" />
        </div>
        <div>
          <h1 className="text-2xl font-black">Tendances</h1>
          <p className="text-sm text-muted-foreground">Les vidéos du moment sur YouTube</p>
        </div>
      </div>
      <VideoGrid videos={videos} isLoading={isLoading} />
      <div ref={sentinelRef} className="h-12 flex items-center justify-center">
        {isLoadingMore && <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />}
        {hasMore && !isLoadingMore && (
          <button onClick={loadMore} className="px-4 py-1.5 rounded-full text-xs font-bold bg-white/10 hover:bg-white/15 transition">
            Charger plus
          </button>
        )}
      </div>
      <PageSeoBlock page="trending" />
    </div>
  );
}
