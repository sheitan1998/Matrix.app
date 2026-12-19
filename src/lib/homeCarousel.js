export const CAROUSEL_UNIVERSES = [
  { key: "hero", label: "Héros", defaultDuration: 8, previewAspect: "16 / 9" },
  { key: "youtube", label: "YouTube", defaultDuration: 7, previewAspect: "16 / 9" },
  { key: "twitch", label: "Twitch", defaultDuration: 9, previewAspect: "16 / 9" },
  { key: "nexus_game", label: "Nexus Game", defaultDuration: 10, previewAspect: "16 / 9" },
  { key: "tuto_gaming", label: "Tuto Gaming", defaultDuration: 11, previewAspect: "16 / 9" },
  { key: "nexus", label: "Nexus", defaultDuration: 12, previewAspect: "16 / 9" },
  { key: "best_creator", label: "Best Creator", defaultDuration: 8, previewAspect: "3 / 1" },
  { key: "best_server", label: "Best Server", defaultDuration: 9, previewAspect: "3 / 1" },
];

export function defaultCarouselDuration(universe) {
  return CAROUSEL_UNIVERSES.find((item) => item.key === universe)?.defaultDuration || 8;
}

export function isVideoMedia(media) {
  if (!media) return false;
  if (media.type === "video") return true;
  if (media.type === "image") return false;
  return /\.(mp4|webm|mov|m4v|ogg)(\?|#|$)/i.test(String(media.url || ""));
}

export function mediaStyle(media) {
  const zoom = Math.min(200, Math.max(100, Number(media?.zoom) || 100));
  return {
    objectFit: media?.fit === "contain" ? "contain" : "cover",
    objectPosition: `${Number(media?.position_x ?? 50)}% ${Number(media?.position_y ?? 50)}%`,
    transform: zoom !== 100 ? `scale(${zoom / 100})` : undefined,
    transformOrigin: "center",
  };
}