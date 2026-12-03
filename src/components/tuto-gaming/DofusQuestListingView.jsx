import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Trophy, CalendarDays, Package, Search, AlertTriangle } from 'lucide-react';
import { QUEST_LISTING, QUEST_LISTING_BANNERS, QUEST_LISTING_SUMMARY, QUEST_LISTING_BASE, questListingPath, searchListedQuests, successOnlyListing } from '@/components/tuto-gaming/dofusQuestListing';

const TONES = { info: 'bg-blue-500/15 text-blue-400', open: 'bg-blue-500/15 text-blue-400', closed: 'bg-red-500/15 text-red-400' };
const Badge = ({ label, tone = 'info' }) => <span className={`ml-1.5 align-middle rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${TONES[tone] || TONES.info}`}>{label}</span>;
const anchor = (sectionId, categorySlug) => `${sectionId}${categorySlug ? `-${categorySlug}` : ''}`;
const scrollTo = (id) => (event) => { event.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };

function SummaryCard({ icon: Icon, title, children }) {
  return <section className="rounded-xl border border-border bg-card p-4"><h3 className="flex items-center gap-2 font-bold mb-3"><Icon className="w-4 h-4 text-primary" />{title}</h3>{children}</section>;
}

export default function DofusQuestListing() {
  const [search, setSearch] = useState('');
  const [section] = QUEST_LISTING;
  const visible = useMemo(() => searchListedQuests(search, successOnlyListing()), [search]);
  const byId = (id) => QUEST_LISTING.find((entry) => entry.id === id);
  return <div data-quest-listing>
    <h1 className="text-3xl font-bold mb-2">Listing des quêtes par succès</h1>
    <p className="text-sm text-muted-foreground mb-5">Toutes les quêtes de Dofus, regroupées par succès, événements et zones.</p>
    <div className="space-y-2 mb-6">{QUEST_LISTING_BANNERS.map((banner) => <div key={banner.id} role="note" className="flex flex-wrap items-center gap-2 rounded-lg border-l-4 border-red-500 bg-secondary px-4 py-3 text-sm"><AlertTriangle className="w-4 h-4 text-red-500" /><strong>{banner.title}</strong><span className="text-muted-foreground">{banner.text}</span><span className="text-red-400 font-semibold">{banner.cta}</span></div>)}</div>
    <div className="grid gap-4 lg:grid-cols-3 mb-6">
      <div className="lg:col-span-2"><SummaryCard icon={Trophy} title="Quêtes par succès"><ul className="columns-2 md:columns-4 gap-4 text-sm space-y-1">{section.categories.map((category) => { const badge = QUEST_LISTING_SUMMARY.succes.badges[category.name]; return <li key={category.slug} className="break-inside-avoid"><a href={`#${anchor(section.id, category.slug)}`} onClick={scrollTo(anchor(section.id, category.slug))} className="text-red-400 hover:underline">{category.name}</a>{badge && <Badge {...badge} />}</li>; })}</ul></SummaryCard></div>
      <div className="space-y-4">
        <SummaryCard icon={CalendarDays} title="Quêtes événementielles"><ul className="columns-2 text-sm space-y-1">{byId('evenements').categories.map((category) => { const badge = QUEST_LISTING_SUMMARY.evenements.badges[category.name]; return <li key={category.slug} className="break-inside-avoid"><a href={`#${anchor('evenements', category.slug)}`} onClick={scrollTo(anchor('evenements', category.slug))} className="text-red-400 hover:underline">{category.name}</a>{badge && <Badge {...badge} />}</li>; })}</ul></SummaryCard>
        <SummaryCard icon={Package} title="Quêtes hors succès"><a href="#hors-succes" onClick={scrollTo('hors-succes')} className="text-sm text-red-400 hover:underline">Quêtes non disponibles dans les succès</a><Badge {...QUEST_LISTING_SUMMARY['hors-succes'].badge} /></SummaryCard>
      </div>
    </div>
    <p className="text-xs text-muted-foreground mb-4">Une erreur, un oubli, une question ? Contactez-nous, ou laissez un commentaire sur l'article en question.</p>
    <div className="sticky top-0 z-10 bg-background/95 py-2 mb-4 space-y-2">
      <label className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2"><Search className="w-4 h-4 text-muted-foreground" /><input type="search" aria-label="Rechercher une quête, une zone ou une section" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Rechercher une quête, une zone ou une section..." className="w-full bg-transparent text-sm outline-none" /></label>
      <nav aria-label="Parties du listing" className="flex gap-2 overflow-x-auto text-xs">{QUEST_LISTING.map((entry) => <a key={entry.id} href={`#${entry.id}`} onClick={scrollTo(entry.id)} className="shrink-0 rounded-lg bg-secondary px-3 py-1.5 font-semibold">{entry.roman}- {entry.title}</a>)}</nav>
    </div>
    {!visible.length && <p role="status" className="py-10 text-center text-muted-foreground">Aucune quête ne correspond à « {search} ».</p>}
    {visible.map((entry) => <section key={entry.id} id={entry.id} className="mb-10 scroll-mt-28">
      <h2 className="rounded-r-lg border-l-4 border-red-500 bg-secondary px-4 py-2 text-xl font-bold mb-3">{entry.roman}- {entry.title}</h2>
      {entry.intro && <p className="text-sm text-muted-foreground mb-3">{entry.intro}</p>}
      {entry.notes?.map((note) => <p key={note} className="text-sm italic text-muted-foreground mb-2">{note}</p>)}
      <div className="columns-1 md:columns-2 gap-8 mt-4">{entry.categories.map((category) => <div key={category.slug} id={anchor(entry.id, category.slug)} className="break-inside-avoid mb-5 scroll-mt-28">
        <h3 className="font-bold mb-1">{category.name}</h3>
        {category.groups.map((group) => <div key={group.name || 'default'}>
          {group.name && <h4 className="mt-2 text-sm font-semibold text-muted-foreground">{group.name}</h4>}
          <ul className="text-sm space-y-0.5">{group.quests.map((quest) => <li key={quest.slug}><Link to={questListingPath(quest.slug)} className="text-red-400 hover:underline">{quest.title}</Link>{quest.note && <em className="ml-1 text-xs text-muted-foreground">({quest.note})</em>}{quest.badge && <Badge label={quest.badge} />}</li>)}</ul>
        </div>)}
      </div>)}</div>
    </section>)}
  </div>;
}

export { QUEST_LISTING_BASE };
