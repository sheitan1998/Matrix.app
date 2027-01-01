import React, { useState } from 'react';
import DofusTopNav from '@/components/tuto-gaming/DofusTopNav';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { ALL_LISTED_QUESTS, CHILD_GROUP_PREFIX, QUEST_LISTING_BASE, SUCCESS_BASE, findListedQuest, isSuccessSlug, questListingPath, resolveQuestSlug } from '@/components/tuto-gaming/dofusQuestListing';
import { QUEST_DETAILS } from '@/components/tuto-gaming/dofusQuestDetails';
import { BEGINNER_QUESTS } from '@/components/tuto-gaming/dofusBeginnerQuests';
import { questCompleteness } from '@/components/tuto-gaming/dofusQuestStatus';
import QuestComments from '@/components/tuto-gaming/QuestComments';
import AuthModal from '@/components/landing/AuthModal';
import CoordText from '@/components/tuto-gaming/CopyCoordinates';
import { useAuth } from '@/lib/AuthContext';
import usePageSEO from '@/hooks/usePageSEO';

const LINK_RE = /\[([^\]]+)\]\((\/dofus\/(?:quetes|succes)\/[a-z0-9\u00e0-\u00ff-]+)\)/g;
const FALLBACK = 'Informations en cours de rédaction.';

function RichText({ text }) {
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(LINK_RE)) {
    if (match.index > last) parts.push(<CoordText key={`t${last}`} text={text.slice(last, match.index)} />);
    parts.push(<Link key={match.index} to={match[2]} className="text-primary underline font-semibold">{match[1]}</Link>);
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(<CoordText key={`t${last}`} text={text.slice(last)} />);
  return <>{parts}</>;
}

const List = ({ items, ordered }) => { const Tag = ordered ? 'ol' : 'ul'; return <Tag className={`${ordered ? 'list-decimal' : 'list-disc'} pl-5 space-y-1`}>{items.map((t, i) => <li key={i}><RichText text={t} /></li>)}</Tag>; };

function InfoRow({ label, children }) {
  return <div className="grid sm:grid-cols-[11rem_1fr] gap-1 sm:gap-3 py-2 border-b border-border last:border-0"><dt className="font-bold text-sm">{label}</dt><dd className="text-sm">{children}</dd></div>;
}
const L = (s) => `${QUEST_LISTING_BASE}/${s.slug}`;
const LinkList = ({ items }) => <ul className="list-disc pl-5 space-y-1">{items.map((i) => <li key={i.slug}><Link to={L(i)} className="text-primary underline font-semibold">{i.title}</Link>{i.note ? <span className="text-muted-foreground"> — {i.note}</span> : null}</li>)}</ul>;

function BontaSections({ data }) {
  if (!data) return null;
  const isQuest = data.kind === 'quest' || data.kind === 'apprenticeship';
  const rows = [];
  if (isQuest) {
    rows.push(<InfoRow key="id" label="Fiche">{data.kind === 'quest' ? `Quête d'alignement ${data.number} sur ${data.total}` : `Apprentissage de rang ${data.rank} sur 5`} · Faction : {data.faction}{data.order ? ` · ${data.order}` : ''}</InfoRow>);
    rows.push(<InfoRow key="lvl" label="Niveaux">Recommandé : {data.recommendedLevel}{data.minLevel != null ? ` · Minimum : ${data.minLevel}` : ''}</InfoRow>);
    rows.push(<InfoRow key="pre" label="Prérequis"><List items={data.prerequisites.length ? data.prerequisites : ['Aucun prérequis']} /></InfoRow>);
    rows.push(<InfoRow key="next" label="Quêtes débloquées">{data.unlocks.length ? <List items={data.unlocks} /> : 'Aucune'}</InfoRow>);
    if (data.npcs.length) rows.push(<InfoRow key="npc" label="PNJ"><List items={data.npcs.map((n) => `${n.name} — ${n.role} — ${n.place}`)} /></InfoRow>);
    if (data.resources.length) rows.push(<InfoRow key="res" label="Ressources / objets"><List items={data.resources.map((r) => `${r.qty ? `${r.qty} × ` : ''}${r.name}${r.note ? ` — ${r.note}` : ''}`)} /></InfoRow>);
    if (data.fights.length || data.dungeon) rows.push(<InfoRow key="fight" label="Combats / donjon"><List items={[...data.fights.map((f) => `${f.text} — ${f.mode}`), ...(data.dungeon ? [`Donjon : ${data.dungeon.name}${data.dungeon.condition ? ` — ${data.dungeon.condition}` : ''}`] : [])]} /></InfoRow>);
    if (data.annex.length) rows.push(<InfoRow key="annex" label="Quêtes annexes (facultatives)"><List items={data.annex.map((a) => `${a.link || a.title} — ${a.note}`)} /></InfoRow>);
    if (data.successes.length) rows.push(<InfoRow key="succ" label="Succès associés"><List items={data.successes} /></InfoRow>);
  } else if (data.kind === 'tranche') {
    rows.push(<InfoRow key="id" label="Succès">Quêtes d'alignement {data.from} à {data.to} · commun aux alignements Brâkmar et Bonta</InfoRow>);
    rows.push(<InfoRow key="q" label="Quêtes Bonta"><ol className="list-decimal pl-5 space-y-1" start={data.from}>{data.quests.map((q) => <li key={q.n}>{q.slug ? <Link to={`${QUEST_LISTING_BASE}/${q.slug}`} className="text-primary underline font-semibold">{q.title}</Link> : q.title} — niveau recommandé {q.level}</li>)}</ol></InfoRow>);
    rows.push(<InfoRow key="rw" label="Récompenses">{data.rewards.join(' · ')}</InfoRow>);
  } else if (data.kind === 'order-success') {
    rows.push(<InfoRow key="id" label="Succès">{data.successKind === 'titres' ? 'Titres' : 'Ornements'} · rang {data.rank} · niveau d'alignement {data.alignmentLevel} minimum · commun aux alignements Brâkmar et Bonta</InfoRow>);
    rows.push(<InfoRow key="app" label="Apprentissages Bonta"><ul className="list-disc pl-5 space-y-1">{data.apprenticeships.map((a) => <li key={a.title}>{a.order} : {a.slug ? <Link to={`${QUEST_LISTING_BASE}/${a.slug}`} className="text-primary underline font-semibold">{a.title}</Link> : a.title}</li>)}</ul></InfoRow>);
  }
  return <section aria-label="Détails de la fiche" className="rounded-xl border border-border bg-card p-4 mb-4"><dl>{rows}</dl></section>;
}

function ExtraSections({ extra }) {
  if (!extra) return null;
  const isQuest = extra.kind === 'quest';
  return <section aria-label="Données détaillées" className="rounded-xl border border-border bg-card p-4 mb-4"><dl>
    <InfoRow label="Zone">{extra.zone}</InfoRow>
    {isQuest && <InfoRow label="Niveaux">Minimum : {extra.minLevel ?? 'non précisé'} · Recommandé : {extra.recommendedLevel ?? 'non précisé'}</InfoRow>}
    {isQuest && <InfoRow label="Succès parent">{extra.parent ? <LinkList items={[extra.parent]} /> : 'Aucun succès parent (prérequis externe)'}</InfoRow>}
    {isQuest && <InfoRow label="PNJ de lancement"><RichText text={`${extra.giver} — ${extra.launchPlace}${extra.launchXY ? ` ${extra.launchXY}` : ''}`} /></InfoRow>}
    {isQuest && <InfoRow label="Prérequis de quête">{extra.prerequisites.length ? <LinkList items={extra.prerequisites} /> : 'Aucun prérequis'}</InfoRow>}
    {isQuest && extra.conditions.length > 0 && <InfoRow label="Conditions spéciales"><ul className="list-disc pl-5">{extra.conditions.map((c) => <li key={c}><RichText text={c} /></li>)}</ul></InfoRow>}
    {isQuest && <InfoRow label="Quêtes débloquées">{extra.unlocks.length || extra.unlocksText.length ? <>{extra.unlocks.length > 0 && <LinkList items={extra.unlocks} />}{extra.unlocksText.length > 0 && <ul className="list-disc pl-5">{extra.unlocksText.map((t) => <li key={t}>{t}</li>)}</ul>}</> : 'Aucune quête débloquée'}</InfoRow>}
    {isQuest && extra.related.length > 0 && <InfoRow label="Relations (non prérequis)"><LinkList items={extra.related} /></InfoRow>}
    {!isQuest && <InfoRow label="Quêtes du succès"><ol className="list-decimal pl-5 space-y-1">{extra.quests.map((q) => <li key={q.slug}><Link to={L(q)} className="text-primary underline font-semibold">{q.title}</Link> — {q.level} — {q.rewards.join(', ')}</li>)}</ol></InfoRow>}
    {!isQuest && <InfoRow label="Récompenses du succès">{extra.rewards.join(' ; ')}</InfoRow>}
    {isQuest && extra.resources.length > 0 && <InfoRow label="Ressources / objets"><ul className="list-disc pl-5 space-y-1">{extra.resources.map((r) => <li key={r.name}>{r.qty} × {r.name} — <RichText text={r.method} /></li>)}</ul></InfoRow>}
    {isQuest && extra.resourcesSummary && <InfoRow label="Ressources / objets">{extra.resourcesSummary}</InfoRow>}
    {isQuest && <InfoRow label="Combats / donjon">{extra.fights.length || extra.dungeon ? <ul className="list-disc pl-5">{extra.fights.map((f) => <li key={f.text}><RichText text={f.text} /> — {f.mode}{f.optional ? ' (évitable)' : ''}</li>)}{extra.dungeon && <li>Donjon : {extra.dungeon.name} — <RichText text={extra.dungeon.condition} /></li>}</ul> : 'Aucun combat'}</InfoRow>}
  </dl></section>;
}

export default function DofusQuestListingDetail() {
  const { slug } = useParams();
  const { user } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
  const quest = findListedQuest(slug);
  const { pathname } = useLocation();
  const canonical = quest ? (pathname.startsWith(`${isSuccessSlug(quest.slug) ? SUCCESS_BASE : QUEST_LISTING_BASE}/`) ? null : quest.slug) : resolveQuestSlug(slug);

  // Métadonnées propres à chaque quête / succès Dofus (titre, description, URL canonique).
  usePageSEO(
    quest
      ? {
          title: `${quest.title} — ${isSuccessSlug(quest.slug) ? 'succès' : 'quête'} Dofus | Matrix Hub`,
          description: `${isSuccessSlug(quest.slug) ? 'Succès' : 'Quête'} Dofus « ${quest.title} » (${quest.sectionTitle} · ${quest.category}) : prérequis, positionnement, étapes, combats et récompenses détaillés sur Matrix Hub.`,
          path: questListingPath(quest.slug),
        }
      : { noindex: true, title: 'Quête introuvable — Dofus | Matrix Hub' }
  );

  if (canonical) return <Navigate to={questListingPath(canonical)} replace />;
  const details = quest ? BEGINNER_QUESTS[quest.slug] || null : null;
  const legacy = quest ? QUEST_DETAILS[quest.slug] : null;
  if (!quest) return <main className="min-h-screen bg-background text-foreground px-4 py-6"><div className="max-w-4xl mx-auto"><h1 className="text-2xl font-bold mb-3">Quête introuvable</h1><Link to={QUEST_LISTING_BASE} className="text-primary underline">Retour à l'index des quêtes</Link></div></main>;
  const isChild = (other) => other.group.startsWith(CHILD_GROUP_PREFIX);
  const siblings = ALL_LISTED_QUESTS.filter((other) => other.sectionId === quest.sectionId && other.category === quest.category && (isChild(quest) ? other.group === quest.group : !isChild(other)));
  const related = siblings.filter((other) => other.slug !== quest.slug);
  const index = siblings.findIndex((other) => other.slug === quest.slug);
  const prev = siblings[index - 1];
  const next = siblings[index + 1];
  return <main className="min-h-screen bg-background text-foreground px-4 pb-6"><DofusTopNav /><div className="max-w-4xl mx-auto pt-6">
    <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground mb-5">
      <Link to="/tuto-gaming" className="hover:underline">Tuto Gaming</Link><ChevronRight className="w-3 h-3" />
      <Link to="/dofus" className="hover:underline">Dofus</Link><ChevronRight className="w-3 h-3" />
      <Link to={QUEST_LISTING_BASE} className="hover:underline">Quêtes par succès</Link><ChevronRight className="w-3 h-3" />
      <span>{quest.category}</span><ChevronRight className="w-3 h-3" /><span aria-current="page" className="text-foreground">{quest.title}</span>
    </nav>
    <h1 className="text-3xl font-bold mb-2 text-center uppercase">{quest.title}</h1>
    <p className="mb-3 text-center"><span data-quest-status={questCompleteness(quest.slug).status} className={`inline-block rounded-full border px-3 py-0.5 text-xs font-semibold ${questCompleteness(quest.slug).status === 'verified' ? 'border-emerald-500/40 text-emerald-300' : 'border-amber-500/40 text-amber-300'}`}>{questCompleteness(quest.slug).status === 'verified' ? 'Fiche vérifiée' : 'Fiche en cours de rédaction'}</span></p>
    <p className="text-sm text-muted-foreground mb-6 text-center">Section : {quest.sectionTitle} · Catégorie : {quest.category}{quest.group ? ` · ${quest.group}` : ''}{quest.note ? ` · ${quest.note}` : ''}</p>
    <section aria-label="Fiche d'informations" className="rounded-xl border border-border bg-card p-4 mb-4"><dl>
      <InfoRow label="Prérequis">
        {details ? <><p>{details.level}</p><ul className="list-disc pl-5 mt-1">{details.prerequisites.map((line) => <li key={line}><RichText text={line} /></li>)}</ul></> : legacy?.prerequisites ? <ul className="list-disc pl-5">{legacy.prerequisites.map((line) => <li key={line}><RichText text={line} /></li>)}</ul> : FALLBACK}
      </InfoRow>
      {(details?.launch || !details?.bonta) && <InfoRow label="Positionnement de lancement">{details?.launch ? <RichText text={details.launch} /> : FALLBACK}</InfoRow>}
      <InfoRow label="Récompenses">{details?.reward ? <RichText text={details.reward} /> : FALLBACK}</InfoRow>
      <InfoRow label="À prévoir">{details?.plan ? <RichText text={details.plan} /> : FALLBACK}</InfoRow>
    </dl></section>
    <section aria-label="Important" className="    rounded-xl border border-primary/60 bg-primary/10 shadow-[0_0_18px_hsl(var(--primary)/0.35)] p-4 mb-4"><h2 className="font-bold mb-1">IMPORTANT</h2><p className="text-sm whitespace-pre-line"><RichText text={details?.important || FALLBACK} /></p></section>
        <section aria-label="Étapes" className="rounded-xl border border-border bg-card p-4 mb-3"><h2 className="font-bold mb-2">TOUTES LES ÉTAPES</h2>
      {details ? <ol className="list-decimal pl-5 text-sm space-y-2">{details.steps.map((step, i) => <li key={`${i}-${step}`}><RichText text={step} /></li>)}</ol> : legacy?.steps ? <ul className="list-disc pl-5 text-sm space-y-1">{legacy.steps.map((line) => <li key={line}><RichText text={line} /></li>)}</ul> : <p className="text-sm text-muted-foreground">{FALLBACK}</p>}
    </section>
    <ExtraSections extra={details?.extra} />
    <BontaSections data={details?.bonta} />
    <section aria-label="Commentaires" className="rounded-xl border border-border bg-card p-4 mb-3"><QuestComments questId={`dofus-quest:${quest.slug}`} currentUser={user} onRequireLogin={() => setAuthOpen(true)} /></section>
    <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} redirectTo={pathname} />
    {related.length > 0 && <section className="mt-6"><h2 className="font-bold mb-2">Autres quêtes : {quest.category}</h2><ul className="flex flex-wrap gap-2 text-sm">{related.map((other) => <li key={other.slug}><Link to={questListingPath(other.slug)} className="inline-block rounded-lg bg-secondary px-3 py-1 hover:underline">{other.title}</Link></li>)}</ul></section>}
    {(prev || next) && <nav aria-label="Navigation dans la catégorie" className="flex justify-between gap-3 mt-6 text-sm font-semibold">
      {prev ? <Link to={questListingPath(prev.slug)} rel="prev" className="rounded-lg bg-secondary px-3 py-2 hover:underline">← {prev.title}</Link> : <span />}
      {next ? <Link to={questListingPath(next.slug)} rel="next" className="rounded-lg bg-secondary px-3 py-2 hover:underline text-right">{next.title} →</Link> : <span />}
    </nav>}
    <div className="flex flex-wrap gap-2 mt-8 text-sm font-semibold">
      <Link to={QUEST_LISTING_BASE} className="rounded-lg bg-primary text-primary-foreground px-4 py-2">Index des quêtes</Link>
      <Link to="/dofus" className="rounded-lg bg-secondary px-4 py-2">Dofus</Link>
      <Link to="/tuto-gaming" className="rounded-lg bg-secondary px-4 py-2">Tuto Gaming</Link>
    </div>
  </div></main>;
}