export function buildGameEmbedUrl(rawUrl, audio = {}) {
  try {
    const url = new URL(rawUrl);
    if (url.hostname.includes("gamedistribution.com") || url.hostname.includes("gamemonetize")) {
      url.searchParams.set("gd_sdk_referrer_url", window.location.origin);
      url.searchParams.set("gd_sdk_mp_site_name", "MATRIX");
    }
    // Paramètres lus par les lecteurs qui prennent en charge le son à l'ouverture.
    if (typeof audio.muted === "boolean") {
      url.searchParams.set("gd_muted", audio.muted ? "1" : "0");
      url.searchParams.set("mute", audio.muted ? "1" : "0");
    }
    if (typeof audio.volume === "number" && Number.isFinite(audio.volume)) {
      const level = String(Math.round(audio.volume) / 100);
      url.searchParams.set("gd_volume", level);
      url.searchParams.set("volume", level);
    }
    return url.toString();
  } catch {
    return rawUrl;
  }
}

export function ensureGameDistributionSdk(rawUrl) {
  if (!rawUrl || !rawUrl.includes("gamedistribution.com")) return;
  if (document.getElementById("gd-sdk")) return;
  const script = document.createElement("script");
  script.id = "gd-sdk";
  script.src = "https://html5.gamedistribution.com/api/v1/0/gd-sdk.js";
  script.async = true;
  document.body.appendChild(script);
}