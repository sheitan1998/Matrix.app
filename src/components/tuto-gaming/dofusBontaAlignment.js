import HEADERS from './bonta/headers.js';
import steps01 from './bonta/steps01.js';
import steps02 from './bonta/steps02.js';
import steps03 from './bonta/steps03.js';
import steps04 from './bonta/steps04.js';
import steps05 from './bonta/steps05.js';
import steps06 from './bonta/steps06.js';
import { ORDER_SUCCESSES, ORNAMENT_GIVERS, TRANCHES } from './bonta/successes.js';
import { ALL_LISTED_QUESTS, questListingPath } from './dofusQuestListing.js';

// Fiches d'alignement Bonta : fusion des en-têtes (niveaux, prérequis, récompenses) et du contenu détaillé.
// Les sources de travail restent uniquement dans ces fichiers de données ; l'interface n'affiche que des informations de jeu.
export const BONTA_STEPS = Object.assign({}, steps01, steps02, steps03, steps04, steps05, steps06);
export const BONTA_HEADERS = HEADERS;

const bontaListed = ALL_LISTED_QUESTS.filter((q) => q.category === 'Alignement Bonta');
const bontaSlugByTitle = new Map(bontaListed.map((q) => [q.title, q.slug]));
const alignmentSuccess = ALL_LISTED_QUESTS.filter((q) => q.sectionId === 'succes' && q.category === 'Alignement');
const successSlug = (title) => alignmentSuccess.find((q) => q.title.replace(/\.$/, '') === title)?.slug;

export const bontaSlug = (title) => bontaSlugByTitle.get(title) || null;
const slugOf = (title) => bontaSlug(title) || ALL_LISTED_QUESTS.find((q) => q.title === title)?.slug || null;
const link = (title) => { const slug = slugOf(title); return slug ? `[${title}](${questListingPath(slug)})` : title; };
const resolve = (text) => (text == null ? text : text.replace(/\[\[([^\]]+)\]\]/g, (_, title) => link(title)));
const successLink = (title) => { const slug = successSlug(title); return slug ? `[${title}](${questListingPath(slug)})` : title; };

const byTitle = new Map(HEADERS.map((h) => [h.title, h]));
const unlocksOf = new Map();
for (const h of HEADERS) {
  for (const p of h.prerequisites) {
    if (!p.internal || p.blocking || !byTitle.has(p.title)) continue;
    unlocksOf.set(p.title, [...(unlocksOf.get(p.title) || []), h.title]);
  }
}

const trancheFor = (n) => TRANCHES.find((t) => n >= t.from && n <= t.to);
const ordersSuccessFor = (rank) => ORDER_SUCCESSES.filter((s) => s.rank === rank);

function levelText(h) {
  const parts = [`Niveau recommandé du personnage : ${h.recommendedLevel}`];
  if (h.minLevel != null) parts.push(`Niveau minimum du personnage : ${h.minLevel}`);
  return parts.join(' · ');
}

function buildQuest(h) {
  const data = BONTA_STEPS[h.n];
  const isApprenticeship = h.kind === 'apprenticeship';
  const prerequisites = [];
  if (h.n === 1) prerequisites.push('Appartenir à Bonta : donner 10 Épées de Boisaille à Amayiro [-32,-57] à la milice de Bonta.');
  for (const p of h.prerequisites) {
    const base = `Quête : ${link(p.title)}`;
    prerequisites.push(p.blocking ? `${base} (à terminer pour franchir une étape précise de cette quête)` : base);
  }
  for (const c of h.conditions) prerequisites.push(c === 'Ne pas avoir un autre ordre' ? 'Ne faire partie d’aucun autre ordre.' : c);
  if (isApprenticeship) {
    const success = ordersSuccessFor(h.rank)[0];
    prerequisites.push(`Niveau d'alignement ${success.alignmentLevel} minimum (distinct du niveau du personnage).`);
    if (data.rankNote) prerequisites.push(data.rankNote);
    if (h.rank === 1) prerequisites.push('Un seul ordre peut être choisi parmi les trois ordres de Bonta : ce premier apprentissage engage dans cet ordre.');
  }
  const next = (unlocksOf.get(h.title) || []).map(link);
  const successes = [];
  if (!isApprenticeship) {
    const t = trancheFor(h.n);
    successes.push(`${successLink(t.title)} — quêtes d'alignement ${t.from} à ${t.to} (succès commun Brâkmar / Bonta)`);
  } else {
    for (const s of ordersSuccessFor(h.rank)) successes.push(`${successLink(s.title)} — ${s.kind === 'titres' ? 'titre' : 'ornement'} de rang ${h.rank} (commun à tous les ordres)`);
  }
  const important = [
    ...data.choices.map((c) => `Choix : ${c}`),
    ...data.tips.map((t) => `Astuce : ${t}`),
  ].join('\n');
  const giver = data.npcs[0];
  return {
    level: levelText(h),
    prerequisites: prerequisites.length ? prerequisites : ['Aucun prérequis'],
    launch: h.launch ? `${giver ? `${giver.name} — ` : ''}${h.launch}` : null,
    reward: h.rewards || 'Aucune récompense listée',
    plan: [...h.prepare, ...(data.dungeon ? [`Donjon : ${data.dungeon.name}.`] : [])].join(' ') || 'Rien de particulier à préparer.',
    important: resolve(important) || 'Aucune remarque particulière.',
    steps: data.steps.map(resolve),
    bonta: {
      kind: h.kind,
      number: h.n,
      total: isApprenticeship ? 15 : 100,
      faction: 'Bonta',
      order: h.order || null,
      rank: h.rank || null,
      recommendedLevel: h.recommendedLevel,
      minLevel: h.minLevel,
      prerequisites: prerequisites.map(resolve),
      unlocks: [...next, ...(data.nextNote ? [resolve(data.nextNote)] : [])],
      npcs: data.npcs.map((n) => ({ ...n })),
      fights: data.fights.map((f) => ({ ...f })),
      resources: data.resources.map((r) => ({ ...r, note: resolve(r.note) })),
      dungeon: data.dungeon,
      annex: data.annex.map((a) => ({ title: a.title, note: resolve(a.note), link: slugOf(a.title) ? link(a.title) : null })),
      successes,
    },
  };
}

// Total global d'un succès : chaque ressource listée par une quête est comptée une seule fois par quête.
function tranchePlan(t) {
  const quests = HEADERS.filter((h) => h.kind === 'quest' && h.n >= t.from && h.n <= t.to);
  const totals = new Map();
  const dungeons = [];
  let fights = 0;
  for (const h of quests) {
    const data = BONTA_STEPS[h.n];
    for (const r of data.resources) totals.set(r.name, (totals.get(r.name) || 0) + (Number(r.qty) || 0));
    if (data.dungeon && !dungeons.includes(data.dungeon.name)) dungeons.push(data.dungeon.name);
    fights += data.fights.length;
  }
  return {
    quests,
    resources: [...totals].map(([name, qty]) => (qty ? `${qty} × ${name}` : name)),
    dungeons,
    fights,
  };
}

function buildTranche(t) {
  const { quests, resources, dungeons, fights } = tranchePlan(t);
  return {
    level: 'Succès commun aux alignements Brâkmar et Bonta',
    prerequisites: [`Faire les quêtes d'alignement ${t.from} à ${t.to} (Brâkmar ou Bonta).`],
    launch: null,
    reward: `10 × Aliton · ${t.xp} XP · ${t.kamas} kamas`,
    plan: resources.length || dungeons.length ? 'Voir la checklist des quêtes ci-dessous.' : 'Rien de particulier à préparer.',
    important: `Ce succès se valide avec les quêtes d'alignement ${t.from} à ${t.to} de l'alignement que vous avez choisi.`,
    steps: quests.map((h) => `${link(h.title)} (niveau recommandé ${h.recommendedLevel})`),
    bonta: {
      kind: 'tranche',
      title: t.title,
      from: t.from,
      to: t.to,
      quests: quests.map((h) => ({ n: h.n, title: h.title, slug: bontaSlug(h.title), level: h.recommendedLevel, reward: h.rewards })),
      resources,
      dungeons,
      fights,
      rewards: [`10 × Aliton`, `${t.xp} XP`, `${t.kamas} kamas`],
    },
  };
}

function buildOrderSuccess(s) {
  const entries = HEADERS.filter((h) => h.kind === 'apprenticeship' && h.rank === s.rank);
  const lines = entries.map((h) => `${h.order} : ${link(h.title)}`);
  return {
    level: `Succès commun aux deux alignements et aux six ordres · niveau d'alignement ${s.alignmentLevel} minimum`,
    prerequisites: [`Terminer l'apprentissage de rang ${s.rank} de l'ordre choisi.`, `Niveau d'alignement ${s.alignmentLevel} minimum.`],
    launch: null,
    reward: [`${s.xp} XP`, `${s.kamas} kamas`, s.kind === 'ornements' ? `Ornement ${s.ornament}` : 'Titre de l’ordre'].join(' · '),
    plan: 'Aucun objet à préparer pour ce succès lui-même.',
    important: s.kind === 'ornements'
      ? `Une fois l'apprentissage terminé, parler au ${ORNAMENT_GIVERS.bonta} (Bontariens) ou à ${ORNAMENT_GIVERS.brakmar} (Brâkmariens) pour valider le succès et récupérer l'ornement.`
      : 'Le titre s’obtient en terminant l’apprentissage de rang correspondant dans l’ordre choisi.',
    steps: lines,
    bonta: { kind: 'order-success', title: s.title, rank: s.rank, successKind: s.kind, alignmentLevel: s.alignmentLevel, ornament: s.ornament || null, apprenticeships: entries.map((h) => ({ order: h.order, title: h.title, slug: bontaSlug(h.title) })) },
  };
}

export function buildBontaDetails() {
  const out = {};
  for (const h of HEADERS) { const slug = bontaSlug(h.title); if (slug) out[slug] = buildQuest(h); }
  for (const t of TRANCHES) { const slug = successSlug(t.title); if (slug) out[slug] = buildTranche(t); }
  for (const s of ORDER_SUCCESSES) { const slug = successSlug(s.title); if (slug) out[slug] = buildOrderSuccess(s); }
  return out;
}
