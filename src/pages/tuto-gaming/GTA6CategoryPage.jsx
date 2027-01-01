import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Images } from 'lucide-react';
import BreadcrumbPills from '@/components/ui/BreadcrumbPills';
import usePageSEO from '@/hooks/usePageSEO';
import useGta6Dynamic from '@/hooks/useGta6Dynamic';
import GTA6Image from '@/components/tuto-gaming/GTA6Image';
import {
  GTA6_HUB_BY_KEY,
  GTA6_HUB_CATEGORIES,
  getGta6HubItems,
  gta6CategoryPath,
  gta6ItemPath,
  isGta6ItemComplete,
} from '@/components/tuto-gaming/gta6/gta6Hub';
import NotFound from '@/lib/PageNotFound';

const normalize = (value) => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const GLASS = 'rounded-2xl border border-purple-500/30 bg-[#0D0518]/80 backdrop-blur-md shadow-[0_0_24px_rgba(191,90,242,0.12)]';

export function Gta6CategoryNav({ current }) {
  return (
    <nav aria-label="Rubriques GTA VI" className="flex flex-wrap gap-2">
      {GTA6_HUB_CATEGORIES.map((category) => (
        <Link
          key={category.key}
          to={gta6CategoryPath(category.key)}
          aria-current={category.key === current ? 'page' : undefined}
          className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-bold transition ${category.key === current ? 'border-purple-300 bg-purple-500/30 text-white shadow-[0_0_14px_rgba(191,90,242,0.45)]' : 'border-white/10 bg-white/5 text-white/70 hover:border-purple-400/60 hover:text-white'}`}
        >
          {category.label}
        </Link>
      ))}
    </nav>
  );
}

export function Gta6ItemCard({ item, categoryKey }) {
  const count = item.gallery?.length || 0;
  return (
    <Link to={gta6ItemPath(categoryKey, item.id)} className={`${GLASS} group overflow-hidden transition hover:border-purple-400`}>
      <div className="relative aspect-[4/3]">
        <GTA6Image key={item.image} src={item.image} alt={item.name} fallbackColor={item.color} className="h-full w-full object-cover" />
        {count > 1 && (
          <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-black/70 px-2 py-1 text-xs text-white"><Images className="h-3 w-3" />{count}</span>
        )}
      </div>
      <div className="p-3">
        <p className="text-[10px] font-bold uppercase text-white/50">{item.tag || item.category}</p>
        <h3 className="text-sm font-black text-white">{item.name}</h3>
        <p className="mt-1 line-clamp-2 text-xs text-white/60">{item.desc}</p>
      </div>
    </Link>
  );
}

export default function GTA6CategoryPage() {
  const { category: key } = useParams();
  const category = GTA6_HUB_BY_KEY[key];
  const { entries } = useGta6Dynamic(category?.sync);
  const [query, setQuery] = useState('');

  const items = useMemo(() => getGta6HubItems(key, entries), [key, entries]);
  // Fiches incomplètes (sans visuel ni description) masquées des listings.
  const listed = useMemo(() => items.filter(isGta6ItemComplete), [items]);
  const visible = useMemo(() => {
    const needle = normalize(query).trim();
    return needle ? listed.filter((item) => normalize(`${item.name} ${item.desc} ${item.category}`).includes(needle)) : listed;
  }, [listed, query]);
  const groups = useMemo(() => {
    const map = new Map();
    for (const item of visible) {
      const group = category?.groupBy ? item.category || 'Autres' : null;
      map.set(group, [...(map.get(group) || []), item]);
    }
    return [...map.entries()];
  }, [visible, category]);

  usePageSEO({
    title: category ? `GTA VI ${category.label} : fiches, images et détails | Matrix Hub` : undefined,
    description: category ? `${category.intro} ${listed.length} fiches GTA VI sur Matrix Hub.` : undefined,
    path: `/gta-6/${key}`,
    pageType: 'CollectionPage',
    noindex: !category || listed.length === 0,
  });

  if (!category) return <NotFound />;

  return (
    <div className="min-h-screen px-4 py-6 pb-16 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-6">
        <BreadcrumbPills items={[{ label: 'Accueil', to: '/' }, { label: 'Tuto Gaming', to: '/tuto-gaming' }, { label: 'GTA VI', to: '/gta-6' }, { label: category.label }]} />
        <header className={`${GLASS} p-6 sm:p-8`} style={{ boxShadow: `0 0 30px ${category.color}22` }}>
          <h1 className="text-3xl font-black text-white sm:text-4xl">GTA VI · {category.label}</h1>
          <p className="mt-2 max-w-3xl text-sm text-white/70">{category.intro}</p>
          <p className="mt-3 text-xs font-bold" style={{ color: category.color }}>{listed.length} fiche{listed.length > 1 ? 's' : ''} disponibles</p>
        </header>
        <Gta6CategoryNav current={key} />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={`Rechercher : ${category.label}`}
          aria-label={`Rechercher : ${category.label}`}
          className="w-full rounded-xl border border-white/10 bg-[#0D0518]/80 px-4 py-2.5 text-sm text-white outline-none focus:border-purple-400"
        />
        {groups.length ? groups.map(([group, groupItems]) => (
          <section key={group || 'all'} className="space-y-3">
            {group && <h2 className="text-lg font-black text-white">{group}</h2>}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {groupItems.map((item) => <Gta6ItemCard key={item.id} item={item} categoryKey={item.hubKey || key} />)}
            </div>
          </section>
        )) : (
          <div className="rounded-xl border border-dashed border-white/15 p-8 text-center text-sm text-white/60">
            {listed.length ? 'Aucune fiche ne correspond à votre recherche.' : 'Les fiches de cette rubrique arriveront avec les prochaines synchronisations.'}
          </div>
        )}
      </div>
    </div>
  );
}
