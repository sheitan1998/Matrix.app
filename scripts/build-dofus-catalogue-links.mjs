#!/usr/bin/env node
/**
 * Génère src/components/tuto-gaming/dofusCatalogueLinks.js : index compact
 * « nom → route catalogue » (monstres, panoplies, donjons) limité aux noms
 * réellement cités dans les fiches de quêtes. Les snapshots JSON restent la source.
 *
 *   node scripts/build-dofus-catalogue-links.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { BEGINNER_QUESTS } from '../src/components/tuto-gaming/dofusBeginnerQuests.js';
import { ALL_LISTED_QUESTS } from '../src/components/tuto-gaming/dofusQuestListing.js';

const read = (name) => JSON.parse(readFileSync(new URL(`../public/data/dofus/${name}.json`, import.meta.url), 'utf8'));
const monsters = read('monsters');
const sets = read('sets');
const dungeons = read('dungeons');
const norm = (v) => String(v).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const questTitles = new Set(ALL_LISTED_QUESTS.map((q) => norm(q.title)));

const candidates = new Map();
const add = (name, path, priority) => {
  if (!name || name.length < 5 || questTitles.has(norm(name))) return;
  const old = candidates.get(name);
  if (!old || old.priority < priority) candidates.set(name, { path, priority });
};
for (const m of monsters.items || []) add(m.n || m.name, `/dofus/monstres/${m.s || m.slug}`, 1);
for (const s of sets.items || sets.sets || []) add(s.n || s.name, `/dofus/panoplies/${s.s || s.slug}`, 2);
for (const d of dungeons.items || []) add(d.name, `/dofus/donjon-drop/${d.slug}`, 3);

const stripLinks = (t) => String(t).replace(/\[([^\]]+)\]\(\/dofus\/(?:monstres|panoplies|donjon-drop)\/[^)]*\)/g, '$1');
const haystack = [];
for (const f of Object.values(BEGINNER_QUESTS)) {
  for (const key of ['reward', 'plan', 'important', 'launch']) if (f[key]) haystack.push(stripLinks(f[key]));
  for (const s of f.steps || []) haystack.push(stripLinks(s));
}
const text = haystack.join('\n');
const used = {};
for (const [name, { path }] of [...candidates.entries()].sort((a, b) => b[0].length - a[0].length)) {
  const re = new RegExp(`(?<![\\p{L}\\p{N}])${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'u');
  if (re.test(text)) used[name] = path;
}
const body = `// Fichier généré par scripts/build-dofus-catalogue-links.mjs — ne pas modifier à la main.
export const CATALOGUE_LINKS = ${JSON.stringify(used, null, 1)};

const escape = (value) => value.replace(/[.*+?^\${}()|[\\]\\\\]/g, '\\\\$&');
const PATTERN = Object.keys(CATALOGUE_LINKS).length
  ? new RegExp(\`(?<![\\\\p{L}\\\\p{N}])(\${Object.keys(CATALOGUE_LINKS).sort((a, b) => b.length - a.length).map(escape).join('|')})(?![\\\\p{L}\\\\p{N}])\`, 'u')
  : null;

export function linkCatalogueNames(text, seen = new Set()) {
  if (!PATTERN || typeof text !== 'string') return text;
  return text.split(/(\\[[^\\]]*\\]\\([^)]*\\))/).map((part, index) => {
    if (index % 2 === 1) return part;
    let rest = part;
    let out = '';
    for (;;) {
      const match = PATTERN.exec(rest);
      if (!match) return out + rest;
      const name = match[1];
      out += rest.slice(0, match.index);
      out += seen.has(name) ? name : \`[\${name}](\${CATALOGUE_LINKS[name]})\`;
      seen.add(name);
      rest = rest.slice(match.index + name.length);
    }
  }).join('');
}

export function linkQuestCatalogue(fiche) {
  const seen = new Set();
  for (const key of ['launch', 'reward', 'plan', 'important']) if (fiche[key]) fiche[key] = linkCatalogueNames(fiche[key], seen);
  if (fiche.steps) fiche.steps = fiche.steps.map((step) => linkCatalogueNames(step, seen));
  return fiche;
}
`;
writeFileSync(new URL('../src/components/tuto-gaming/dofusCatalogueLinks.js', import.meta.url), body, 'utf8');
console.log('index', Object.keys(used).length, 'names of', candidates.size);
