import assert from 'node:assert/strict';
import test from 'node:test';
import { extractIntro, guardSyncResult, isPublishable, mergeGta6Entries, normalizeWikiPage } from '../base44/shared/gta6Wiki.ts';

test('extractIntro ignore les modèles et nettoie le wikitext', () => {
  const text = "{{Infobox weapon\n|name = Bat\n}}\nUn '''Baseball Bat''' est une [[Melee Weapons|arme de mêlée]] présente dans plusieurs jeux de la série.\n";
  assert.equal(extractIntro(text), 'Un Baseball Bat est une arme de mêlée présente dans plusieurs jeux de la série.');
});

test('les entrées sans image ou sans description ne sont pas publiées', () => {
  const page = { title: 'Assault Rifle', original: { source: 'https://static.wikia.nocookie.net/gtawiki/images/a.png' }, revisions: [{ slots: { main: { content: "Le '''Assault Rifle''' est un fusil d'assaut automatique très répandu dans la série." } } }] };
  assert.equal(isPublishable(normalizeWikiPage(page, 'weapon')), true);
  assert.equal(isPublishable(normalizeWikiPage({ ...page, original: undefined }, 'weapon')), false);
  assert.equal(isPublishable(normalizeWikiPage({ ...page, revisions: [] }, 'weapon')), false);
});

test('le garde-fou rejette les résultats vides ou en chute brutale', () => {
  const previous = Array.from({ length: 20 }, (_, i) => ({ id: `a${i}` }));
  assert.equal(guardSyncResult(previous, [], 0).accepted, false);
  assert.equal(guardSyncResult(previous, previous.slice(0, 5), 0).reason, 'sharp_drop');
  assert.equal(guardSyncResult(previous, previous.slice(0, 15), 0).accepted, true);
  assert.equal(guardSyncResult(undefined, [], 0).accepted, true);
});

test('la fusion garde le contenu statique prioritaire', () => {
  const merged = mergeGta6Entries([{ id: 'a', name: 'A' }], [{ id: 'a', name: 'Autre' }, { id: 'b', name: 'a' }, { id: 'c', name: 'C' }]);
  assert.deepEqual(merged.map((item) => item.id), ['a', 'c']);
});
