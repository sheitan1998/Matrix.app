// Optional R2 delivery of the static site images (/media/...). Disabled unless VITE_SITE_ASSETS_URL is set
// (public R2 base, e.g. https://cdn.example.com/site-assets). Local files stay the fallback on load error.
const BASE = String(import.meta.env?.VITE_SITE_ASSETS_URL || "").replace(/\/+$/, "");
const MEDIA_RE = /^\/media\/[^?#]+$/i;

export function siteAssetUrl(path) {
  return BASE && typeof path === "string" && MEDIA_RE.test(path) ? `${BASE}${path}` : path;
}

function swapImage(img) {
  if (!BASE || img.dataset.r2Swapped) return;
  const src = img.getAttribute("src");
  if (!src || !MEDIA_RE.test(src)) return;
  img.dataset.r2Swapped = "1";
  img.addEventListener("error", () => {
    img.setAttribute("src", src);
  }, { once: true });
  img.setAttribute("src", `${BASE}${src}`);
}

export function initSiteAssetsR2() {
  if (!BASE || typeof document === "undefined") return;
  const scan = (root) => {
    if (root instanceof HTMLImageElement) swapImage(root);
    else if (root instanceof Element) root.querySelectorAll("img[src^='/media/']").forEach(swapImage);
  };
  scan(document.documentElement);
  new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === "attributes") scan(m.target);
      else m.addedNodes.forEach(scan);
    }
  }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["src"] });
}
