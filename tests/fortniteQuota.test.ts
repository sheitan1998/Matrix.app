import test from 'node:test';
import assert from 'node:assert/strict';
import { createCreditMeter, QuotaExceededError } from '../base44/functions/fortniteApi/quota.ts';
import { createEntityCache } from '../base44/shared/entityCache.ts';

test('le coupe-circuit bloque à 1 800 crédits puis se réinitialise le mois suivant', () => {
  let time = Date.parse('2027-01-15T00:00:00Z');
  const meter = createCreditMeter({ now: () => time });
  meter.hydrate({ month: '2027-01', used: 1799 });
  meter.charge();
  assert.equal(meter.isBlocked(), true);
  assert.throws(() => meter.charge(), QuotaExceededError);
  time = Date.parse('2027-02-01T00:00:00Z');
  assert.equal(meter.isBlocked(), false);
  assert.equal(meter.snapshot().used, 0);
});

test('hydrate ignore un compteur d\'un autre mois et garde la valeur la plus haute', () => {
  const meter = createCreditMeter({ now: () => Date.parse('2027-01-15T00:00:00Z') });
  meter.hydrate({ month: '2026-12', used: 1700 });
  assert.equal(meter.snapshot().used, 0);
  meter.hydrate({ month: '2027-01', used: 40 });
  meter.hydrate({ month: '2027-01', used: 10 });
  assert.equal(meter.snapshot().used, 40);
});

test('entityCache.peek renvoie la valeur périmée sans appel', async () => {
  let time = 0;
  const cache = createEntityCache({ now: () => time });
  await cache.read('k', async () => 'v', { ttlMs: 10, staleMs: 10 });
  time = 1_000_000;
  assert.equal(cache.peek('k'), 'v');
  assert.equal(cache.peek('absent'), undefined);
});
