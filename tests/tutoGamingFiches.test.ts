import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveRocketLeagueEntity, rocketLeagueSitemapItems } from '../base44/shared/rocketLeagueEntity.ts';
import { sanitizeRocketId } from '../base44/shared/rocketLeagueResolver.ts';
import { describeMap, extractMediaUrls } from '../base44/functions/fortniteApi/media.ts';
import { GENERATED_QUEST_DETAILS } from '../src/components/tuto-gaming/dofusGeneratedQuests.js';
import { snapshotQueryOptions, writeSnapshot } from '../src/lib/persistentSnapshot.js';

const catalog = [
  { id: '12', name: 'Octane', category: 'body', rarity: 'Rare', images: [], variants: [], compatibleBodies: [], source: 'test' },
];
const shop = [
  { id: '52:3239:12', name: 'Flux Trail', type: 'Trail', category: 'trail', rarity: 'Import', price: 800, currency: 'credits', image: 'https://example.com/a.png', images: ['https://example.com/a.png'] },
];

test('rocket league: shop ids missing from the catalog resolve through the daily shop', () => {
  const byName = resolveRocketLeagueEntity(catalog, shop, '52-3239-12', 'flux-trail');
  assert.ok(byName, 'shop item must resolve');
  assert.equal(byName.entity.title, 'Flux Trail');
  assert.equal(resolveRocketLeagueEntity(catalog, shop, '999', 'inconnu'), null);
  assert.equal(sanitizeRocketId('12:paint-red'), '12');
});

test('rocket league: sitemap never lists non-indexable items', () => {
  for (const item of rocketLeagueSitemapItems(catalog, shop)) {
    const resolved = resolveRocketLeagueEntity(catalog, shop, item.id, '');
    assert.ok(resolved?.entity.indexable);
  }
});

test('fortnite media helpers', () => {
  assert.deepEqual(extractMediaUrls({ a: 'not a url' }), []);
  const text = describeMap({ title: 'Ma map', creator_name: 'Bob', tags: ['pvp'], map_code: '1234-5678-9012' });
  assert.match(text, /Ma map/);
});

test('generated dofus quests are complete and never empty', () => {
  for (const [slug, quest] of Object.entries(GENERATED_QUEST_DETAILS)) {
    assert.ok(quest.steps.length && quest.prerequisites.length && quest.reward, slug);
  }
});

test('persistent snapshot restores data immediately', () => {
  const store = new Map();
  globalThis.localStorage = {
    getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: (k) => store.delete(k),
    key: (i) => [...store.keys()][i] ?? null, get length() { return store.size; },
  };
  writeSnapshot('k', { hello: 'world' });
  assert.deepEqual(snapshotQueryOptions('k').initialData, { hello: 'world' });
  assert.deepEqual(snapshotQueryOptions('absent'), {});
});
