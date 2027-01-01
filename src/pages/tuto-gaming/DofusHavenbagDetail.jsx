import React, { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ChevronLeft, ChevronRight, Home } from "lucide-react";
import usePageSEO from "@/hooks/usePageSEO";
import DofusTopNav from "@/components/tuto-gaming/DofusTopNav";
import useDofusSnapshot from "@/lib/dofusSnapshot";
import { expandHavenbagTheme, havenbagPath, idFromSlug } from "@/lib/dofusCatalogue";

// Les enrichissements (src/lib/dofusHavenbagData.json + popoches DofusDB) sont fusionnés dans le snapshot
// par scripts/seed-dofus-snapshots.mjs : { description, gallery, popoche, stats, variants: [{ i, n, s }] }.
const MISSING = "Non renseigné";

export default function DofusHavenbagDetail() {
  const { slug } = useParams();
  const { data, isError } = useDofusSnapshot("havenbag");
  const id = idFromSlug(slug);

  const { theme, previous, next } = useMemo(() => {
    const list = (data?.items || []).map(expandHavenbagTheme);
    const index = list.findIndex((entry) => entry.id === id);
    return { theme: list[index] || null, previous: list[index - 1] || null, next: list[index + 1] || null };
  }, [data, id]);

  const notFound = data && !theme;
  usePageSEO({
    title: theme ? `Havre-sac ${theme.name} : thème, visuels et variantes Dofus` : notFound ? "Thème de Havre-sac introuvable" : "Havre-sac Dofus",
    description: theme
      ? theme.description || `Thème de Havre-sac « ${theme.name} » sur Dofus : description, visuels et variantes.`
      : "Thèmes de Havre-sac Dofus.",
    path: `/dofus/havresac/${slug}`,
    image: theme?.gallery?.[0],
    noindex: Boolean(notFound),
  });

  return (
    <main className="min-h-screen bg-background px-4 pb-10 text-foreground">
      <DofusTopNav />
      <div className="mx-auto max-w-4xl pt-6">
        <Link to="/dofus/havresac" className="mb-5 inline-flex items-center gap-2 text-sm text-muted-foreground"><ArrowLeft className="h-4 w-4" />Tous les thèmes</Link>

        {!data && !isError && <div aria-hidden="true" className="h-64 animate-pulse rounded-2xl border bg-card/60" />}
        {(isError || notFound) && <p role="alert" className="rounded-xl border border-destructive/40 p-6 text-center">Ce thème est introuvable.</p>}

        {theme && (
          <article className="space-y-6">
            <header className="flex items-center gap-4 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/15 via-card to-card p-5 shadow-[0_0_24px_rgba(139,92,246,0.15)]">
              <Home aria-hidden="true" className="h-10 w-10 text-primary" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Havre-sac · thème n° {theme.id}</p>
                <h1 className="text-3xl font-black">{theme.name}</h1>
              </div>
            </header>

            <section aria-labelledby="havenbag-desc" className="space-y-2">
              <h2 id="havenbag-desc" className="text-xl font-bold">Description</h2>
              <p className="text-sm leading-relaxed">{theme.description || `Description ${MISSING.toLowerCase()} : ce thème décore le Havre-sac (carte n° ${theme.mapId || "?"}).`}</p>
            </section>

            <section aria-labelledby="havenbag-gallery" className="space-y-2">
              <h2 id="havenbag-gallery" className="text-xl font-bold">Galerie</h2>
              {theme.gallery?.length ? (
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {theme.gallery.map((src) => <li key={src}><img src={src} alt={`Havre-sac ${theme.name}`} loading="lazy" className="aspect-video w-full rounded-xl border object-cover" /></li>)}
                </ul>
              ) : (
                <div className="flex aspect-video max-w-md items-center justify-center rounded-xl border border-primary/20 bg-gradient-to-br from-primary/30 via-background to-primary/10 text-sm text-muted-foreground">Visuels {MISSING.toLowerCase()}s</div>
              )}
            </section>

            {theme.popoche && (
              <section aria-labelledby="havenbag-popoche" className="space-y-2">
                <h2 id="havenbag-popoche" className="text-xl font-bold">Comment l'obtenir</h2>
                <Link to={`/dofus/items/${theme.popoche.slug}`} className="inline-flex items-center gap-3 rounded-xl border border-primary/30 bg-card p-3 hover:border-primary/60">
                  {theme.popoche.img && <img src={theme.popoche.img} alt="" loading="lazy" className="h-12 w-12 rounded-lg object-contain" />}
                  <span className="text-sm"><strong>{theme.popoche.name}</strong><br /><span className="text-muted-foreground">Objet consommable (niveau {theme.popoche.level}) débloquant ce thème avec tous ses éléments de décor.</span></span>
                </Link>
              </section>
            )}

            <section aria-labelledby="havenbag-elements" className="space-y-2">
              <h2 id="havenbag-elements" className="text-xl font-bold">Éléments inclus</h2>
              {theme.stats ? (
                <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[["Éléments de décor", theme.stats.total], ["Modèles distincts", theme.stats.models], ["Bloquants", theme.stats.blocking], ["Empilables", theme.stats.stackable]].map(([label, value]) => (
                    <div key={label} className="rounded-xl border border-primary/20 bg-card/70 p-3 backdrop-blur">
                      <dt className="text-xs text-muted-foreground">{label}</dt>
                      <dd className="text-2xl font-black">{value}</dd>
                    </div>
                  ))}
                </dl>
              ) : <p className="text-sm text-muted-foreground">Le détail des éléments {MISSING.toLowerCase()} pour ce thème.</p>}
              {theme.elements?.length > 0 && <ul className="list-disc pl-5 text-sm">{theme.elements.map((element) => <li key={element}>{element}</li>)}</ul>}
            </section>

            <section aria-labelledby="havenbag-variants" className="space-y-2">
              <h2 id="havenbag-variants" className="text-xl font-bold">Variantes et thèmes liés</h2>
              {theme.variants?.length ? (
                <ul className="flex flex-wrap gap-2 text-sm">
                  {theme.variants.map((variant) => (
                    <li key={variant.i}><Link to={`/dofus/havresac/${variant.s}`} className="inline-block whitespace-nowrap rounded-full border border-primary/30 bg-card px-3 py-1 hover:border-primary/70">{variant.n}</Link></li>
                  ))}
                </ul>
              ) : <p className="text-sm text-muted-foreground">Ce thème n'a pas de variante : il est vendu seul, via sa popoche, sans prix en kamas (les popoches se gagnent en jeu ou s'achètent en boutique).</p>}
            </section>

            <nav aria-label="Navigation entre thèmes" className="flex items-center justify-between gap-3 border-t pt-4 text-sm">
              {previous ? <Link to={havenbagPath(previous)} className="inline-flex items-center gap-1 rounded-lg border px-3 py-2 hover:bg-muted"><ChevronLeft className="h-4 w-4" />{previous.name}</Link> : <span />}
              {next ? <Link to={havenbagPath(next)} className="inline-flex items-center gap-1 rounded-lg border px-3 py-2 hover:bg-muted">{next.name}<ChevronRight className="h-4 w-4" /></Link> : <span />}
            </nav>
          </article>
        )}
      </div>
    </main>
  );
}
