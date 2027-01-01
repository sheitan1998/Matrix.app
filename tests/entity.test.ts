import test from 'node:test';
import assert from 'node:assert/strict';
import { farmingModToEntity, fortniteMapToEntity, rocketLeagueItemToEntity, entityIdFromSlug, entityPath, entitySlug, normalizeMapCode, officialModHubUrl } from '../base44/shared/entity.ts';
import { createEntityCache, EntityNotFoundError } from '../base44/shared/entityCache.ts';

test('slugs round-trip to source ids and paths', () => {
  const mod = entitySlug('fs-mod', '123456', 'Mon Tracteur Édition');
  assert.equal(mod, '123456-mon-tracteur-edition');
  assert.equal(entityIdFromSlug('fs-mod', mod), '123456');
  assert.equal(entityPath('fs-mod', mod), '/farming-simulator/mods/123456-mon-tracteur-edition');

  const item = entitySlug('rl-item', 'octane', 'Octane');
  assert.equal(entityIdFromSlug('rl-item', item), 'octane');
  assert.equal(entityPath('fortnite-map', '1234-5678-9012'), '/tuto-gaming/fortnite/maps/1234-5678-9012');
});

test('map codes are validated and invalid slugs are rejected', () => {
  assert.equal(normalizeMapCode('1234-5678-9012'), '1234-5678-9012');
  assert.equal(normalizeMapCode('nope'), '');
  assert.equal(entityIdFromSlug('fortnite-map', '../etc'), '');
  assert.equal(entityIdFromSlug('fs-mod', 'abc'), '');
});

test('ModHub link targets the official site only', () => {
  assert.match(String(officialModHubUrl('42')), /^https:\/\/www\.farming-simulator\.com\/mod\.php\?mod_id=42/);
});

test('entity cache serves stale values while revalidating and coalesces loads', async () => {
  let time = 0;
  const cache = createEntityCache({ now: () => time, sleep: async () => {} });
  let calls = 0;
  const load = async () => ++calls;
  const opts = { ttlMs: 1000, staleMs: 5000, waitUntil: () => {} };

  assert.deepEqual(await cache.read('k', load, opts), { value: 1, state: 'MISS' });
  assert.deepEqual(await cache.read('k', load, opts), { value: 1, state: 'HIT' });
  time = 2000;
  assert.deepEqual(await cache.read('k', load, opts), { value: 1, state: 'STALE' });

  const concurrent = await Promise.all([cache.read('c', load, opts), cache.read('c', load, opts)]);
  assert.equal(concurrent[0].value, concurrent[1].value);
});

test('entity cache retries transient errors and negative-caches 404', async () => {
  const cache = createEntityCache({ now: () => 0, sleep: async () => {} });
  let attempts = 0;
  const flaky = async () => {
    attempts += 1;
    if (attempts < 3) throw Object.assign(new Error('boom'), { status: 503 });
    return 'ok';
  };
  assert.equal((await cache.read('f', flaky)).value, 'ok');
  assert.equal(attempts, 3);

  let lookups = 0;
  const missing = async () => { lookups += 1; throw new EntityNotFoundError(); };
  await assert.rejects(cache.read('m', missing), EntityNotFoundError);
  await assert.rejects(cache.read('m', missing), EntityNotFoundError);
  assert.equal(lookups, 1);
});

test('fiches pauvres : noindex ; fiches riches : indexables avec chemin canonique', () => {
  const thin = farmingModToEntity({ id: '7', title: 'X' });
  assert.equal(thin.indexable, false);
  assert.equal(thin.path, '/farming-simulator/mods/7-x');

  const rich = farmingModToEntity({ id: '8', title: 'Tracteur', author: 'Bob', category: 'Tracteurs', version: '1.0', img: 'https://cdn.giants-software.com/a.jpg', description: 'Un tracteur complet. '.repeat(10) });
  assert.equal(rich.indexable, true);
  assert.equal(rich.external.url, 'https://www.farming-simulator.com/mod.php?mod_id=8&title=fs2025');

  assert.equal(fortniteMapToEntity({ map_code: 'bad', title: 'x' }).indexable, false);
  assert.equal(rocketLeagueItemToEntity({ id: 'octane', name: 'Octane' }).indexable, false);
});