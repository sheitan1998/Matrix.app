import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import BreadcrumbPills from '@/components/ui/BreadcrumbPills';
import { EntityGallery } from '@/components/entity/EntityPage';
import usePageSEO from '@/hooks/usePageSEO';
import useGta6Dynamic from '@/hooks/useGta6Dynamic';
import {
  GTA6_HUB_BY_KEY,
  getGta6HubItem,
  getGta6Related,
  gta6CategoryPath,
  isGta6ItemComplete,
} from '@/components/tuto-gaming/gta6/gta6Hub';
import { Gta6CategoryNav, Gta6ItemCard } from '@/pages/tuto-gaming/GTA6CategoryPage';
import NotFound from '@/lib/PageNotFound';

const GLASS = 'rounded-2xl border border-purple-500/30 bg-[#0D0518]/80 backdrop-blur-md shadow-[0_0_24px_rgba(191,90,242,0.12)]';

export default function GTA6ItemPage() {
  const { category: key, itemId } = useParams();
  const category = GTA6_HUB_BY_KEY[key];
  const { entries, loading } = useGta6Dynamic(category?.sync);
  const item = category ? getGta6HubItem(key, itemId, entries) : null;
  const complete = isGta6ItemComplete(item);

  usePageSEO({
    title: item ? `${item.name} — GTA VI ${category.label} | Matrix Hub` : undefined,
    description: item ? String(item.desc || '').slice(0, 155) : undefined,
    path: `/gta-6/${key}/${itemId}`,
    image: item?.image || undefined,
    imageAlt: item ? `${item.name} in Grand Theft Auto VI` : undefined,
    noindex: !item || !complete,
  });

  if (!category || (!item && !loading)) return <NotFound />;
  if (!item) return <div role="status" className="py-24 text-center text-sm text-white/60">Chargement…</div>;

  const images = (item.gallery?.length ? item.gallery : item.image ? [item.image] : []).map((url) => ({ url, alt: item.name }));
  const specs = Object.entries(item.specs || {});
  const { siblings, related } = getGta6Related(key, item);
  const sections = [
    item.steps?.length && { title: 'Étapes', list: item.steps },
    item.rewards?.length && { title: 'Récompenses', list: item.rewards },
    item.tips?.length && { title: 'Conseils', list: item.tips },
  ].filter(Boolean);

  return (
    <div className="min-h-screen px-4 py-6 pb-16 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-6">
        <BreadcrumbPills items={[{ label: 'Accueil', to: '/' }, { label: 'Tuto Gaming', to: '/tuto-gaming' }, { label: 'GTA VI', to: '/gta-6' }, { label: category.label, to: gta6CategoryPath(key) }, { label: item.name }]} />
        <Gta6CategoryNav current={key} />
        <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
          <EntityGallery images={images} title={item.name} />
          <header className={`${GLASS} space-y-3 p-6`}>
            <span className="inline-block rounded-full border px-3 py-1 text-[10px] font-bold uppercase" style={{ borderColor: `${item.color}66`, color: item.color }}>{item.tag || category.singular}</span>
            <h1 className="text-3xl font-black text-white">{item.name}</h1>
            {item.status && <p className="flex items-center gap-1.5 text-xs text-white/60"><ShieldCheck className="h-4 w-4 text-purple-300" />{item.status}</p>}
            <p className="text-sm leading-relaxed text-white/80">{item.desc}</p>
            {item.sourceUrl && (
              <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-300 hover:text-white">
                Source : GTA Wiki <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </header>
        </div>

        {specs.length > 0 && (
          <section className={`${GLASS} p-6`}>
            <h2 className="mb-3 text-lg font-black text-white">Fiche technique</h2>
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {specs.map(([label, value]) => (
                <div key={label} className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <dt className="text-[10px] uppercase tracking-wider text-white/50">{label}</dt>
                  <dd className="text-sm font-bold text-white">{String(value)}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {sections.map((section) => (
          <section key={section.title} className={`${GLASS} p-6`}>
            <h2 className="mb-3 text-lg font-black text-white">{section.title}</h2>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-white/75">{section.list.map((entry) => <li key={String(entry)}>{String(entry)}</li>)}</ul>
          </section>
        ))}

        {siblings.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-lg font-black text-white">Dans la même catégorie</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{siblings.map((entry) => <Gta6ItemCard key={entry.id} item={entry} categoryKey={entry.hubKey || key} />)}</div>
          </section>
        )}

        {related.map((group) => (
          <section key={group.category.key} className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-white">À lire aussi : {group.category.label}</h2>
              <Link to={gta6CategoryPath(group.category.key)} className="text-xs font-bold text-purple-300 hover:text-white">Tout voir</Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{group.items.map((entry) => <Gta6ItemCard key={entry.id} item={entry} categoryKey={group.category.key} />)}</div>
          </section>
        ))}
      </div>
    </div>
  );
}
