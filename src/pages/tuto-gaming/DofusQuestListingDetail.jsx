import React from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { ALL_LISTED_QUESTS, QUEST_LISTING_BASE, findListedQuest, questListingPath, resolveQuestSlug } from '@/components/tuto-gaming/dofusQuestListing';
import { QUEST_DETAILS } from '@/components/tuto-gaming/dofusQuestDetails';

const TEMPLATE = [
  ['Résumé', 'Résumé de la quête à rédiger.'],
  ['Prérequis, PNJ et positions', 'Prérequis, PNJ à contacter et coordonnées à rédiger.'],
  ['Étapes', 'Déroulé détaillé des étapes à rédiger.'],
  ['Récompenses', 'Expérience, kamas, objets et succès associés à rédiger.'],
];

export default function DofusQuestListingDetail() {
  const { slug } = useParams();
  const quest = findListedQuest(slug);
  const { pathname } = useLocation();
  const canonical = quest ? (pathname.startsWith(`${QUEST_LISTING_BASE}/`) ? null : quest.slug) : resolveQuestSlug(slug);
  if (canonical) return <Navigate to={questListingPath(canonical)} replace />;
  const details = quest ? QUEST_DETAILS[quest.slug] : null;
  if (!quest) return <main className="min-h-screen bg-background text-foreground px-4 py-6"><div className="max-w-4xl mx-auto"><h1 className="text-2xl font-bold mb-3">Quête introuvable</h1><Link to={QUEST_LISTING_BASE} className="text-primary underline">Retour à l'index des quêtes</Link></div></main>;
  const related = ALL_LISTED_QUESTS.filter((other) => other.sectionId === quest.sectionId && other.category === quest.category && other.slug !== quest.slug);
  return <main className="min-h-screen bg-background text-foreground px-4 py-6"><div className="max-w-4xl mx-auto">
    <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground mb-5">
      <Link to="/tuto-gaming" className="hover:underline">Tuto Gaming</Link><ChevronRight className="w-3 h-3" />
      <Link to="/dofus" className="hover:underline">Dofus</Link><ChevronRight className="w-3 h-3" />
      <Link to={QUEST_LISTING_BASE} className="hover:underline">Quêtes par succès</Link><ChevronRight className="w-3 h-3" />
      <span>{quest.category}</span><ChevronRight className="w-3 h-3" /><span aria-current="page" className="text-foreground">{quest.title}</span>
    </nav>
    <h1 className="text-3xl font-bold mb-2">{quest.title}</h1>
    <p className="text-sm text-muted-foreground mb-6">Section : {quest.sectionTitle} · Catégorie : {quest.category}{quest.group ? ` · ${quest.group}` : ''}{quest.note ? ` · ${quest.note}` : ''}</p>
    {TEMPLATE.map(([title, hint]) => {
      const lines = title === 'Étapes' ? details?.steps : title.startsWith('Prérequis') ? details?.prerequisites : null;
      return <section key={title} className="rounded-xl border border-border bg-card p-4 mb-3"><h2 className="font-bold mb-1">{title}</h2>{lines ? <ul className="list-disc pl-5 text-sm space-y-1">{lines.map((line) => <li key={line}>{line}</li>)}</ul> : <p className="text-sm text-muted-foreground">{hint}</p>}</section>;
    })}
    {related.length > 0 && <section className="mt-6"><h2 className="font-bold mb-2">Autres quêtes : {quest.category}</h2><ul className="flex flex-wrap gap-2 text-sm">{related.map((other) => <li key={other.slug}><Link to={questListingPath(other.slug)} className="inline-block rounded-lg bg-secondary px-3 py-1 hover:underline">{other.title}</Link></li>)}</ul></section>}
    <div className="flex flex-wrap gap-2 mt-8 text-sm font-semibold">
      <Link to={QUEST_LISTING_BASE} className="rounded-lg bg-primary text-primary-foreground px-4 py-2">Index des quêtes</Link>
      <Link to="/dofus" className="rounded-lg bg-secondary px-4 py-2">Dofus</Link>
      <Link to="/tuto-gaming" className="rounded-lg bg-secondary px-4 py-2">Tuto Gaming</Link>
    </div>
  </div></main>;
}
