// R2 folders for Best Serveur / Best Creator announcements (must match the r2Upload backend whitelist).
export const ANNOUNCEMENT_SCOPES = ["best-server", "best-creator"];

const KIND_USAGE = { logos: "icon", banners: "banner", gallery: "gallery" };

/** kind: "logos" | "banners" | "gallery" -> upload options for uploadImageWithToast. */
export function announcementUpload(scope, kind) {
  const safeScope = ANNOUNCEMENT_SCOPES.includes(scope) ? scope : "best-server";
  const usage = KIND_USAGE[kind] || "gallery";
  return { usage, folder: `announcements/${safeScope}/${KIND_USAGE[kind] ? kind : "gallery"}` };
}
