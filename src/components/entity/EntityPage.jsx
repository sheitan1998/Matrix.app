import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ChevronLeft, ChevronRight, ExternalLink, ImageOff, Loader2, SearchX } from 'lucide-react';
import usePageSEO from '@/hooks/usePageSEO';
import { SITE_URL } from '@/lib/seoRoutes';

const GLASS = 'rounded-2xl border border-purple-500/30 bg-[#0D0518]/80 backdrop-blur-md shadow-[0_0_24px_rgba(191,90,242,0.12)]';

export function EntityBreadcrumb({ items }) {
  return (
    <nav aria-label="Fil d’Ariane" className="mb-4 flex flex-wrap items-center gap-1 text-xs text-white/50">
      {items.map((item, index) => (
        <React.Fragment key={`${item.label}-${index}`}>
          {index > 0 && <ChevronRight className="h-3 w-3" aria-hidden="true" />}
          {item.to && index < items.length - 1
            ? <Link to={item.to} className="hover:text-white">{item.label}</Link>
            : <span aria-current="page" className="truncate text-white/80">{item.label}</span>}
        </React.Fragment>
      ))}
    </nav>
  );
}

export function EntityGallery({ images = [], title }) {
  const [index, setIndex] = useState(0);
  const [broken, setBroken] = useState(() => new Set());
  const usable = images.filter((image) => !broken.has(image.url));
  useEffect(() => { setIndex(0); setBroken(new Set()); }, [images[0]?.url]);
  const current = usable[Math.min(index, usable.length - 1)];
  const move = (offset) => setIndex((value) => (value + offset + usable.length) % usable.length);
  return (
    <section aria-label={`Galerie de ${title}`} className={`${GLASS} overflow-hidden`}>
      <div className="relative flex aspect-video items-center justify-center bg-[#1a0a2e]">
        {current ? (
          <img
            src={current.url}
            alt={current.alt || title}
            loading="eager"
            referrerPolicy="no-referrer"
            onError={() => setBroken((set) => new Set(set).add(current.url))}
            className="h-full w-full object-contain"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-white/40"><ImageOff className="h-10 w-10" /><span className="text-xs">Aperçu indisponible</span></div>
        )}
        {usable.length > 1 && (
          <>
            <button type="button" aria-label="Image précédente" onClick={() => move(-1)} className="absolute left-2 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-black/70 text-white"><ChevronLeft className="mx-auto h-5 w-5" /></button>
            <button type="button" aria-label="Image suivante" onClick={() => move(1)} className="absolute right-2 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-black/70 text-white"><ChevronRight className="mx-auto h-5 w-5" /></button>
          </>
        )}
      </div>
      {usable.length > 1 && (
        <div className="flex gap-2 overflow-x-auto p-2">
          {usable.map((image, i) => (
            <button key={image.url} type="button" onClick={() => setIndex(i)} aria-label={`Voir l’image ${i + 1}`} aria-current={i === index} className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border ${i === index ? 'border-purple-400' : 'border-white/10'}`}>
              <img src={image.url} alt="" loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export function EntityState({ loading, error, backTo, backLabel }) {
  usePageSEO({ noindex: true });
  if (loading) {
    return <div role="status" className="flex justify-center py-24"><Loader2 className="h-7 w-7 animate-spin text-white/50" /><span className="sr-only">Chargement…</span></div>;
  }
  const notFound = error?.notFound;
  const Icon = notFound ? SearchX : AlertTriangle;
  return (
    <div role="alert" className={`${GLASS} mx-auto my-16 max-w-md p-8 text-center text-white`}>
      <Icon className="mx-auto mb-3 h-10 w-10 text-purple-300" />
      <h1 className="text-lg font-black">{notFound ? 'Fiche introuvable' : 'Source temporairement indisponible'}</h1>
      <p className="mt-2 text-sm text-white/60">{notFound ? 'Cette fiche n’existe pas ou n’est plus disponible.' : 'Réessayez dans un instant, la fiche sera rechargée automatiquement.'}</p>
      {backTo && <Link to={backTo} className="mt-5 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-bold text-primary-foreground">{backLabel || 'Retour'}</Link>}
    </div>
  );
}

/** Template commun : SEO/OpenGraph, fil d’Ariane, galerie, faits, description, liens connexes, sortie externe. */
export default function EntityPage({ entity, breadcrumb, seoTitle, schemaType = 'Thing', actions, children, related: relatedTitle = 'À découvrir aussi' }) {
  const hasExternal = Boolean(entity?.external?.url);
  const description = entity?.description || entity?.subtitle || '';
  usePageSEO({
    title: `${seoTitle || entity?.title} | Matrix Hub`,
    description: (description || `${entity?.title} — fiche détaillée sur Matrix Hub.`).replace(/\s+/g, ' ').slice(0, 158),
    path: entity?.path,
    image: entity?.images?.[0]?.url,
    imageAlt: entity?.images?.[0]?.alt,
    type: 'article',
    noindex: !entity?.indexable,
    schema: entity ? {
      '@context': 'https://schema.org',
      '@type': schemaType,
      name: entity.title,
      description: description.slice(0, 300),
      url: SITE_URL + entity.path,
      ...(entity.images?.[0] ? { image: entity.images[0].url } : {}),
    } : undefined,
  });
  if (!entity) return null;
  return (
    <article className="mx-auto max-w-6xl px-4 pb-16 pt-6 text-white sm:px-6">
      <EntityBreadcrumb items={[...breadcrumb, { label: entity.title }]} />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(18rem,2fr)]">
        <EntityGallery images={entity.images} title={entity.title} />
        <header className={`${GLASS} p-5`}>
          <h1 className="text-2xl font-black leading-tight">{entity.title}</h1>
          {entity.subtitle && <p className="mt-1 text-sm text-purple-200/80">{entity.subtitle}</p>}
          {entity.facts.length > 0 && (
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              {entity.facts.map((fact) => (
                <div key={fact.label}><dt className="text-[11px] uppercase tracking-wide text-white/40">{fact.label}</dt><dd className="break-words font-semibold">{fact.value}</dd></div>
              ))}
            </dl>
          )}
          {entity.tags.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tags">
              {entity.tags.map((tag) => <li key={tag} className="rounded-full border border-purple-500/30 px-2.5 py-0.5 text-[11px] text-purple-100">{tag}</li>)}
            </ul>
          )}
          {actions && <div className="mt-4 flex flex-wrap gap-2">{actions}</div>}
        </header>
      </div>
      <section className={`${GLASS} mt-6 p-5`} aria-labelledby="entity-description">
        <h2 id="entity-description" className="mb-2 text-lg font-black">Description</h2>
        {entity.description
          ? <p className="whitespace-pre-line text-sm leading-relaxed text-white/80">{entity.description}</p>
          : <p className="text-sm text-white/40">Aucune description fournie par la source.</p>}
      </section>
      {children}
      {entity.related.length > 0 && (
        <section className="mt-6" aria-labelledby="entity-related">
          <h2 id="entity-related" className="mb-3 text-lg font-black">{relatedTitle}</h2>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
            {entity.related.map((link) => (
              <li key={link.id}>
                <Link to={link.path} className={`${GLASS} block overflow-hidden transition hover:border-purple-400`}>
                  <div className="aspect-square bg-[#1a0a2e]">{link.image && <img src={link.image} alt="" loading="lazy" referrerPolicy="no-referrer" onError={(event) => { event.currentTarget.style.display = 'none'; }} className="h-full w-full object-contain" />}</div>
                  <div className="p-2"><p className="line-clamp-2 text-xs font-bold">{link.title}</p>{link.subtitle && <p className="truncate text-[10px] text-white/50">{link.subtitle}</p>}</div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {hasExternal && (
        <footer className={`${GLASS} mt-8 flex flex-col items-center gap-3 p-6 text-center`}>
          <a
            href={entity.external.url}
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-8 py-3 text-base font-black text-white shadow-[0_0_20px_rgba(191,90,242,0.5)] transition hover:bg-purple-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            {entity.external.label}
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only"> (ouvre un site externe dans un nouvel onglet)</span>
          </a>
          <p className="max-w-md text-xs text-white/50">{entity.external.notice}</p>
        </footer>
      )}
    </article>
  );
}
