import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import GameSeoBlock from "@/components/seo/GameSeoBlock";
import { ArrowLeft, Loader2, ChevronLeft, ChevronRight } from 'lucide-react';
import DofusFilters from '@/components/tuto-gaming/DofusFilters';
import DofusItemCard from '@/components/tuto-gaming/DofusItemCard';
import DofusItemModal from '@/components/tuto-gaming/DofusItemModal';
import useDofusCatalogue from '@/components/tuto-gaming/useDofusCatalogue';
import DofusStuffBuilder from '@/components/tuto-gaming/DofusStuffBuilder';
import DofusSimulationPage from '@/components/tuto-gaming/DofusSimulationPage';
import DofusSetCard from '@/components/tuto-gaming/DofusSetCard';
import DofusSetModal from '@/components/tuto-gaming/DofusSetModal';
import DofusClasses from '@/components/tuto-gaming/DofusClasses';
import DofusAlmanax from '@/components/tuto-gaming/DofusAlmanax';
import DofusMap from '@/components/tuto-gaming/DofusMap';
import DofusDungeonCatalogue from '@/components/tuto-gaming/DofusDungeonCatalogue';
import { decodeBuild } from '@/components/tuto-gaming/dofusBuildShare';

const DOFUS_TABS = [['catalogue', 'Encyclopédie'], ['builder', 'Créateur de Stuff / Preset'], ['classes', 'Classes et sorts'], ['almanax', 'Almanax'], ['map', 'Carte'], ['dungeons', 'Donjons'], ['simulation', 'Simulation']];
export default function Dofus() {
  const [query, setQuery] = useState({ category: 'all', typeIds: [], search: '', minLevel: 0, maxLevel: 0, page: 1, limit: 50 });
  const [selectedItem, setSelectedItem] = useState(null);
  const [sharedBuild] = useState(() => {
    const build = decodeBuild(new URLSearchParams(window.location.search).get('build'));
    if (build) {
      try {
        localStorage.setItem('matrix:dofus:active-stuff:v2', JSON.stringify(build.equipment));
        localStorage.setItem('matrix:dofus:characteristics:v1', JSON.stringify(build.characteristics));
        localStorage.setItem('matrix:dofus:avatar:v1', JSON.stringify(build.avatar));
        localStorage.setItem('matrix:dofus:shared-name:v1', build.name || '');
      } catch {
        /* la sauvegarde locale est indisponible */
      }
    }
    return build;
  });
  const [sharedName] = useState(() => {
    if (!sharedBuild) return '';
    try {
      return localStorage.getItem('matrix:dofus:shared-name:v1') || '';
    } catch {
      return '';
    }
  });
  const [tab, setTab] = useState(() => {
    if (sharedBuild) return 'simulation';
    return new URLSearchParams(window.location.search).get('tab') === 'simulation' ? 'simulation' : 'catalogue';
  });
  useEffect(() => {
    if (sharedBuild && window.location.search) {
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, [sharedBuild]);
  const { data, isFetching } = useDofusCatalogue(query);
  const handleTabKeyDown = (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const currentIndex = DOFUS_TABS.findIndex(([id]) => id === tab);
    const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? DOFUS_TABS.length - 1 : (currentIndex + (event.key === 'ArrowRight' ? 1 : -1) + DOFUS_TABS.length) % DOFUS_TABS.length;
    const nextId = DOFUS_TABS[nextIndex][0];
    setTab(nextId);
    event.currentTarget.parentElement?.querySelector(`[data-tab="${nextId}"]`)?.focus();
  };
  return <main className="min-h-screen bg-background text-foreground px-4 py-6"><div className="max-w-7xl mx-auto">
    <Link to="/tuto-gaming" className="inline-flex items-center gap-2 text-sm text-muted-foreground mb-5"><ArrowLeft className="w-4 h-4" />Retour au Hub</Link>
    <h1 className="text-3xl font-bold mb-2">Univers Dofus</h1><p className="text-sm text-muted-foreground mb-6">Catalogue, donjons, builder de stuff, simulation Poutch, classes et sorts. </p>
    <nav aria-label="Modules Dofus" role="tablist" className="flex gap-2 mb-6 overflow-x-auto pb-2">{DOFUS_TABS.map(([id, label]) => <button type="button" role="tab" id={`dofus-tab-${id}`} aria-selected={tab === id} aria-controls={`dofus-panel-${id}`} tabIndex={tab === id ? 0 : -1} data-tab={id} key={id} onKeyDown={handleTabKeyDown} onClick={() => setTab(id)} className={`shrink-0 px-4 py-2 rounded-lg text-sm font-semibold ${tab === id ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>{label}</button>)}<Link to="/dofus/quetes" className="shrink-0 px-4 py-2 rounded-lg text-sm font-semibold bg-secondary text-secondary-foreground">Quêtes</Link><Link to="/dofus/donjon-drop" className="shrink-0 px-4 py-2 rounded-lg text-sm font-semibold bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20 transition-colors">Donjon Drop Simulation</Link></nav>
    {tab === 'builder' && <div role="tabpanel" id="dofus-panel-builder" aria-labelledby="dofus-tab-builder"><DofusStuffBuilder initialName={sharedName} /></div>}
    {tab === 'simulation' && <div role="tabpanel" id="dofus-panel-simulation" aria-labelledby="dofus-tab-simulation"><DofusSimulationPage onExit={() => setTab('catalogue')} /></div>}
    {tab === 'classes' && <div role="tabpanel" id="dofus-panel-classes" aria-labelledby="dofus-tab-classes"><DofusClasses /></div>}
    {tab === 'almanax' && <div role="tabpanel" id="dofus-panel-almanax" aria-labelledby="dofus-tab-almanax"><DofusAlmanax /></div>}
    {tab === 'map' && <div role="tabpanel" id="dofus-panel-map" aria-labelledby="dofus-tab-map"><DofusMap /></div>}
    {tab === 'dungeons' && <div role="tabpanel" id="dofus-panel-dungeons" aria-labelledby="dofus-tab-dungeons"><DofusDungeonCatalogue /></div>}
    <section role="tabpanel" id="dofus-panel-catalogue" aria-labelledby="dofus-tab-catalogue" hidden={tab !== 'catalogue'}>
    <DofusFilters query={query} onChange={setQuery} />
    {data.source === 'reference' && <p role="status" className="mb-4 text-sm text-muted-foreground">Catalogue de référence sauvegardé : statistiques et recettes consultables immédiatement.{data.message ? ' DofusDB est temporairement indisponible.' : ''}</p>}
    {isFetching && <p className="flex items-center gap-2 mb-4 text-xs text-muted-foreground"><Loader2 className="w-4 h-4 animate-spin" />Actualisation DofusDB en cours...</p>}
    {data.items.length ? <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">{data.items.map((item) => query.category === 'sets' ? <DofusSetCard key={item.id} set={item} onClick={() => setSelectedItem(item)} /> : <DofusItemCard key={item.id} item={item} onClick={() => setSelectedItem(item)} />)}</div> : <p className="text-center py-12 text-muted-foreground">{data.message && ['monsters', 'sets', 'resources'].includes(query.category) ? 'Cette section est temporairement indisponible.' : 'Aucun objet ne correspond à ces filtres.'}</p>}
    <div className="flex items-center justify-center gap-4 mt-8"><button aria-label="Page précédente" disabled={query.page <= 1 || isFetching} onClick={() => setQuery({ ...query, page: query.page - 1 })} className="p-2 rounded-lg bg-secondary disabled:opacity-30"><ChevronLeft className="w-5 h-5" /></button><span className="text-sm text-muted-foreground">Page {query.page} · {data.total} résultats</span><button aria-label="Page suivante" disabled={!data.has_more || isFetching} onClick={() => setQuery({ ...query, page: query.page + 1 })} className="p-2 rounded-lg bg-secondary disabled:opacity-30"><ChevronRight className="w-5 h-5" /></button></div>
    {selectedItem && (selectedItem.category === 'sets' ? <DofusSetModal set={selectedItem} onClose={() => setSelectedItem(null)} /> : <DofusItemModal item={selectedItem} category={query.category} onClose={() => setSelectedItem(null)} />)}
    </section>
    {tab !== 'simulation' && <GameSeoBlock page="dofus" />}
  </div></main>;
}