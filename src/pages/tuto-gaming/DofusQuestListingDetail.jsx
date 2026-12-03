import React, { useState } from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { ALL_LISTED_QUESTS, QUEST_LISTING_BASE, SUCCESS_BASE, findListedQuest, isSuccessSlug, questListingPath, resolveQuestSlug } from '@/components/tuto-gaming/dofusQuestListing';
import { QUEST_DETAILS } from '@/components/tuto-gaming/dofusQuestDetails';
import { BEGINNER_QUESTS } from '@/components/tuto-gaming/dofusBeginnerQuests';
import QuestComments from '@/components/tuto-gaming/QuestComments';
import AuthModal from '@/components/landing/AuthModal';
import { useAuth } from '@/lib/AuthContext';

const LINK_RE = /\[([^\]]+)\]\((\/dofus\/(?:quetes|succes)\/[a-z0-9\u00e0-\u00ff-]+)\)/g;
const FALLBACK = 'À compléter.';

function RichText({ text }) {
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(LINK_RE)) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(<Link key={match.index} to={match[2]} className="text-primary underline font-semibold">{match[1]}</Link>);
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

function InfoRow({ label, children }) {
  return <div className="grid sm:grid-cols-[11rem_1fr] gap-1 sm:gap-3 py-2 border-b border-border last:border-0"><dt className="font-bold text-sm">{label}</dt><dd className="text-sm">{children}</dd></div>;
}
export default function DofusQuestListingDetail() {
  const { slug } = useParams();
  const { user } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
  const quest = findListedQuest(slug);
  const { pathname } = useLocation();
  const canonical = quest ? (pathname.startsWith(`${isSuccessSlug(quest.slug) ? SUCCESS_BASE : QUEST_LISTING_BASE}/`) ? null : quest.slug) : resolveQuestSlug(slug);
  if (canonical) return <Navigate to={questListingPath(canonical)} replace />;
  const details = quest ? BEGINNER_QUESTS[quest.slug] || null : null;
  const legacy = quest ? QUEST_DETAILS[quest.slug] : null;
  if (!quest) return <main className="min-h-screen bg-background text-foreground px-4 py-6"><div className="max-w-4xl mx-auto"><h1 className="text-2xl font-bold mb-3">Quête introuvable</h1><Link to={QUEST_LISTING_BASE} className="text-primary underline">Retour à l'index des quêtes</Link></div></main>;
  const related = ALL_LISTED_QUESTS.filter((other) => other.sectionId === quest.sectionId && other.category === quest.category && other.slug !== quest.slug);
  return <main className="min-h-screen bg-background text-foreground px-4 py-6"><div className="max-w-4xl mx-auto">
    <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground mb-5">
      <Link to="/tuto-gaming" className="hover:underline">Tuto Gaming</Link><ChevronRight className="w-3 h-3" />
      <Link to="/dofus" className="hover:underline">Dofus</Link><ChevronRight className="w-3 h-3" />
      <Link to={QUEST_LISTING_BASE} className="hover:underline">Quêtes par succès</Link><ChevronRight className="w-3 h-3" />
      <span>{quest.category}</span><ChevronRight className="w-3 h-3" /><span aria-current="page" className="text-foreground">{quest.title}</span>
    </nav>
    <h1 className="text-3xl font-bold mb-2 text-center uppercase">{quest.title}</h1>
    <p className="text-sm text-muted-foreground mb-6 text-center">Section : {quest.sectionTitle} · Catégorie : {quest.category}{quest.group ? ` · ${quest.group}` : ''}{quest.note ? ` · ${quest.note}` : ''}</p>
    <section aria-label="Fiche d'informations" className="rounded-xl border border-border bg-card p-4 mb-4"><dl>
      <InfoRow label="Prérequis">
        {details ? <><p>{details.level}</p><ul className="list-disc pl-5 mt-1">{details.prerequisites.map((line) => <li key={line}><RichText text={line} /></li>)}</ul></> : legacy?.prerequisites ? <ul className="list-disc pl-5">{legacy.prerequisites.map((line) => <li key={line}>{line}</li>)}</ul> : FALLBACK}
      </InfoRow>
      <InfoRow label="Positionnement de lancement">{details?.launch ? <RichText text={details.launch} /> : FALLBACK}</InfoRow>
      <InfoRow label="Récompenses">{details?.reward ? <RichText text={details.reward} /> : FALLBACK}</InfoRow>
      <InfoRow label="À prévoir">{details?.plan ? <RichText text={details.plan} /> : FALLBACK}</InfoRow>
    </dl></section>
    <section aria-label="Important" className="    rounded-xl border border-primary/60 bg-primary/10 shadow-[0_0_18px_hsl(var(--primary)/0.35)] p-4 mb-4"><h2 className="font-bold mb-1">IMPORTANT</h2><p className="text-sm whitespace-pre-line"><RichText text={details?.important || FALLBACK} /></p></section>
        <section aria-label="Étapes" className="rounded-xl border border-border bg-card p-4 mb-3"><h2 className="font-bold mb-2">TOUTES LES ÉTAPES</h2>
      {details ? <ol className="list-decimal pl-5 text-sm space-y-2">{details.steps.map((step) => <li key={step}><RichText text={step} /></li>)}</ol> : legacy?.steps ? <ul className="list-disc pl-5 text-sm space-y-1">{legacy.steps.map((line) => <li key={line}>{line}</li>)}</ul> : <p className="text-sm text-muted-foreground">{FALLBACK}</p>}
    </section>
    <section aria-label="Commentaires" className="rounded-xl border border-border bg-card p-4 mb-3"><QuestComments questId={`dofus-quest:${quest.slug}`} currentUser={user} onRequireLogin={() => setAuthOpen(true)} /></section>
    <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} redirectTo={pathname} />
    {related.length > 0 && <section className="mt-6"><h2 className="font-bold mb-2">Autres quêtes : {quest.category}</h2><ul className="flex flex-wrap gap-2 text-sm">{related.map((other) => <li key={other.slug}><Link to={questListingPath(other.slug)} className="inline-block rounded-lg bg-secondary px-3 py-1 hover:underline">{other.title}</Link></li>)}</ul></section>}
    <div className="flex flex-wrap gap-2 mt-8 text-sm font-semibold">
      <Link to={QUEST_LISTING_BASE} className="rounded-lg bg-primary text-primary-foreground px-4 py-2">Index des quêtes</Link>
      <Link to="/dofus" className="rounded-lg bg-secondary px-4 py-2">Dofus</Link>
      <Link to="/tuto-gaming" className="rounded-lg bg-secondary px-4 py-2">Tuto Gaming</Link>
    </div>
  </div></main>;
}
