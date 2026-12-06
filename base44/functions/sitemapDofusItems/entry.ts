import { createClientFromRequest } from "npm:@base44/sdk@0.8.54";
import { createResponseCache } from "../../shared/responseCache.ts";
import { xmlResponse } from "../../shared/sitemapHttp.ts";
import { bodyForIndex, bodyForEntries, readStoredWithin, CACHE_TTL, MAX_FILES } from "../../shared/dofusSitemapCache.ts";

// Meme cache memoire/de-duplication et meme contrat HTTP que sitemapGames.
const readCached = createResponseCache();

export default async function (req) {
  const startedAt = Date.now();
  let key = "index";
  try {
    // GET/HEAD publics : query string. POST SDK : meme page via le payload.
    const body = req.method === "POST" ? await req.json().catch(() => ({})) : {};
    const url = new URL(req.url);
    // Route propre /sitemap-dofus-items-N.xml, sinon ?page=N, sinon payload POST.
    const pathPage = url.pathname.match(/\/sitemap-dofus-items-(\d+)\.xml$/)?.[1];
    const requested = pathPage ?? url.searchParams.get("page") ?? body?.page;
    const page = requested == null || requested === "" ? null : Number(requested);
    if (page !== null && (!/^\d+$/.test(String(requested)) || !Number.isSafeInteger(page) || page < 1)) {
      return Response.json({ error: "page must be a positive integer" }, { status: 400, headers: { "Cache-Control": "no-store" } });
    }
    key = page === null ? "index" : String(page);
    if (page !== null && page > MAX_FILES) return xmlResponse(bodyForEntries([]), req, "FALLBACK", key);
    const result = await readCached(key, async () => {
      // Lecture publique de metadonnees seulement : aucune session, cookie,
      // verification de token/User-Agent, ecriture ou requete DofusDB.
      const base44 = createClientFromRequest(req);
      const stored = await readStoredWithin(base44, key);
      if (!stored) throw new Error("No complete prewarmed Dofus sitemap");
      if (Date.now() - stored.generatedAt >= CACHE_TTL) {
        console.warn(JSON.stringify({ event: "sitemapDofusItems.persistent_stale", page: key, generated_at: new Date(stored.generatedAt).toISOString() }));
      }
      // Une version perimee reste servie pendant le prechauffage, sans attendre l'API.
      return stored.body;
    });
    if (result.error) console.warn(JSON.stringify({ event: "sitemapDofusItems.stale", page: key, message: result.error.message }));
    console.info(JSON.stringify({ event: "sitemapDofusItems.response", method: req.method, page: key, status: 200, cache: result.cache, duration_ms: Date.now() - startedAt }));
    return xmlResponse(result.body, req, result.cache, key);
  } catch (error) {
    console.error(JSON.stringify({ event: "sitemapDofusItems.error", method: req.method, page: key, message: error?.message || String(error), duration_ms: Date.now() - startedAt }));
    return xmlResponse(key === "index" ? bodyForIndex() : bodyForEntries([]), req, "FALLBACK", key);
  }
}