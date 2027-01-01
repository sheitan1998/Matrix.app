import { useEffect } from "react";
import { SITE_URL } from "@/lib/seoRoutes";
import BreadcrumbPills from "@/components/ui/BreadcrumbPills";

/**
 * SeoBreadcrumbs — fil d'Ariane visible (pilules) + données structurées BreadcrumbList.
 * items: [{ label, href }] — le dernier élément est la page courante (sans href).
 */
export default function SeoBreadcrumbs({ items = [], className = "" }) {
  const key = JSON.stringify(items);

  useEffect(() => {
    const parsed = JSON.parse(key);
    if (!parsed.length) return;
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "matrix-breadcrumb-jsonld";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: parsed.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.label,
        ...(item.href ? { item: SITE_URL + item.href } : {})
      }))
    });
    document.getElementById("matrix-breadcrumb-jsonld")?.remove();
    document.getElementById("matrix-auto-breadcrumb-jsonld")?.remove();
    document.head.appendChild(script);
    return () => script.remove();
  }, [key]);

  if (!items.length) return null;

  return <BreadcrumbPills items={items} className={className} />;
}
