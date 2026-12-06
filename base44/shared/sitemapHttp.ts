/** Contrat HTTP unique pour les sitemaps publics Nexus et Dofus. */
export function xmlResponse(body, req, cache, page) {
  return new Response(req.method === "HEAD" ? null : body, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      "X-Content-Type-Options": "nosniff",
      "X-Sitemap-Cache": cache,
      "X-Sitemap-Page": page,
    },
  });
}