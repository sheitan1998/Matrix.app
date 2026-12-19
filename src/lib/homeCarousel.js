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
  const zoomValue = Number(media?.zoom ?? 100);
  const zoom = Number.isFinite(zoomValue) ? Math.min(200, Math.max(100, zoomValue)) : 100;
  const xValue = Number(media?.position_x ?? 50);
  const yValue = Number(media?.position_y ?? 50);
  const positionX = Number.isFinite(xValue) ? Math.min(100, Math.max(0, xValue)) : 50;
  const positionY = Number.isFinite(yValue) ? Math.min(100, Math.max(0, yValue)) : 50;
  const video = isVideoMedia(media);
  const fallbackFit = video ? "fill" : "cover";
  const fit =
    media?.fit === "fill" || media?.fit === "contain" || media?.fit === "cover"
      ? media.fit
      : fallbackFit;
  return {
    objectFit: fit,
    objectPosition: `${positionX}% ${positionY}%`,
    transform: zoom !== 100 ? `scale(${zoom / 100})` : undefined,
    transformOrigin: "center",
  };
}