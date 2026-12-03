import test from 'node:test';
import assert from 'node:assert/strict';
import { BEGINNER_QUESTS } from '../src/components/tuto-gaming/dofusBeginnerQuests.js';
import { SUCCESS_SLUGS, ALL_LISTED_QUESTS } from '../src/components/tuto-gaming/dofusQuestListing.js';
import { BONTA_HEADERS } from '../src/components/tuto-gaming/dofusBontaAlignment.js';
import { splitCoordinates } from '../src/components/tuto-gaming/dofusCoordinates.js';

const bonta = () => ALL_LISTED_QUESTS.filter((q) => BONTA_HEADERS.some((h) => h.title === q.title));

test('100 quests + 15 apprenticeships, all with details', () => {
  assert.equal(BONTA_HEADERS.filter((h) => h.kind === 'quest').length, 100);
  assert.equal(BONTA_HEADERS.filter((h) => h.kind === 'apprenticeship').length, 15);
  for (const q of bonta()) assert.ok(BEGINNER_QUESTS[q.slug], q.title);
});

test('20 successes linked, no duplicate slugs', () => {
  const slugs = ALL_LISTED_QUESTS.map((q) => q.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const s of ['garde-a-vous', 'travail-dinteret-general', 'a-vos-ordres', 'vos-desirs-font-desordre']) {
    assert.ok(SUCCESS_SLUGS.includes(s));
    assert.ok(BEGINNER_QUESTS[s]);
  }
});

test('no internal notes visible', () => {
  const bad = /à vérifier|à compléter|vérifié le|https?:\/\/|\(inconnu\)|: inconnu\)|non vérifi|selon la source|peu sûre|tronqu|\?\?\?|non communiqu|le guide|\(partie \d\)|probablement annul|\(inconnu|: inconnu/i;
  for (const q of bonta()) assert.ok(!bad.test(JSON.stringify(BEGINNER_QUESTS[q.slug])), q.title);
});

test('rewards and kamas are consistent for reviewed quests', () => {
  const byTitle = (t) => BONTA_HEADERS.find((h) => h.title === t);
  assert.ok(byTitle('Apprentissage : Disciple de Silvosse').rewards.length > 0);
  const foire = JSON.stringify(BEGINNER_QUESTS['la-foire-du-trool-suspectee']);
  assert.ok(foire.includes('1100') || foire.includes('1 100'));
  assert.ok(!foire.includes('700 kamas'));
});

test('sewer route of quest 16 and quantity-less resources', () => {
  const egouts = JSON.stringify(BEGINNER_QUESTS['degouts-temps'] || {});
  assert.ok(egouts.includes('[-32,-58]') && egouts.includes('[-32,-56]'));
  for (const q of bonta()) {
    for (const r of BEGINNER_QUESTS[q.slug]?.bonta?.resources || []) assert.ok(!('qty' in r) || r.qty, `${q.title}: ${r.name}`);
  }
});

test('quest 34 and 106 player-facing data', () => {
  const lettre = BEGINNER_QUESTS[bonta().find((q) => /lettre anonyme/.test(q.title)).slug].bonta;
  assert.deepEqual(lettre.resources.map((r) => `${r.qty} × ${r.name}`), ['1 × Poussière magik', '1 × Bave de Crapopo']);
  const h106 = BONTA_HEADERS.find((h) => h.title === 'Apprentissage : Disciple de Silvosse');
  assert.match(h106.rewards, /Ordre de l’Œil Attentif \(rang Disciple\)/);
});

test('only valid coordinates are split', () => {
  const parts = splitCoordinates('Niveau 12, 3 x 5 en [-32,-57] puis [4,5]');
  assert.equal(parts.filter((p) => p.coord).length, 2);
});
