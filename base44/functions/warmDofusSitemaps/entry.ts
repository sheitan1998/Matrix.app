import { createClientFromRequest } from "npm:@base44/sdk@0.8.54";
import { buildDofusSitemap } from "../../shared/dofusSitemapSource.ts";
import { readStored, writeStored, bodyForEntries, bodyForIndex, MAX_FILES } from "../../shared/dofusSitemapCache.ts";

/** La generation est reservee au workflow/admin, pas au robot qui lit le XML. */
export default async function (req) {
  const startedAt = Date.now();
  let key = "index";
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((error) => error.status === 401 ? null : Promise.reject(error));
    if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
    if (user.role !== "admin") return Response.json({ error: "Forbidden" }, { status: 403 });
    const body = await req.json().catch(() => ({}));
    const requested = body.page;
    const page = requested == null || requested === "" ? null : Number(requested);
    if (page !== null && (!/^\d+$/.test(String(requested)) || !Number.isSafeInteger(page) || page < 1 || page > MAX_FILES)) {
      return Response.json({ error: "page must be a valid positive integer" }, { status: 400 });
    }
    key = page === null ? "index" : String(page);
    // Regeneration a chaque passage mensuel ; l'ancien cache reste servi entre deux passages.
    const entry = await buildDofusSitemap(page);
    if (page === null) bodyForIndex(entry.itemCount);
    else bodyForEntries(entry.entries.split("\n"));
    const previous = await readStored(base44, key);
    await writeStored(base44, key, entry, previous?.records || []);
    console.info(JSON.stringify({ event: "warmDofusSitemaps.refreshed", page: key, urls: entry.itemCount, duration_ms: Date.now() - startedAt }));
    return Response.json({ ok: true, page: key, urls: entry.itemCount, total: entry.total, generated_at: new Date(entry.generatedAt).toISOString(), duration_ms: Date.now() - startedAt }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error(JSON.stringify({ event: "warmDofusSitemaps.error", page: key, message: error?.message || String(error), duration_ms: Date.now() - startedAt }));
    return Response.json({ ok: false, error: "Dofus sitemap refresh failed; previous cache preserved" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}