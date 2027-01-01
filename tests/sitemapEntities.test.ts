import test from 'node:test';
import assert from 'node:assert/strict';
import { register } from 'node:module';

// Le SDK Base44 n'est pas résolvable par Node : on le remplace par un client injecté.
register('data:text/javascript,' + encodeURIComponent(`
export async function resolve(specifier, context, next) {
  if (specifier.startsWith('npm:@base44/sdk')) return { url: 'data:text/javascript,export const createClientFromRequest = () => globalThis.__base44Client;', shortCircuit: true };
  return next(specifier, context);
}`));

const { default: handler } = await import('../base44/functions/sitemapEntities/entry.ts');
const realFetch = globalThis.fetch;
const request = (query = '') => new Request(`https://matrix-hub.app/functions/sitemapEntities${query}`);

function setup({ maps = [], remote = () => ({ urls: [], total: 0 }), remoteStatus = 200 } = {}) {
  globalThis.__base44Client = { asServiceRole: { entities: { FortniteMap: {
    count: async () => maps.length,
    filter: async () => ({ items: maps, has_more: false }),
  } } } };
  globalThis.fetch = async (url, init) => {
    const body = JSON.parse(init.body);
    return remoteStatus === 200 ? Response.json(remote(String(url), body)) : new Response('x', { status: remoteStatus });
  };
}
test.afterEach(() => { globalThis.fetch = realFetch; });

test('chaque kind produit un urlset avec des chemins canoniques', async () => {
  const sources = {
    'fs-mod': { urls: [{ path: '/farming-simulator/mods/1-a', priority: 0.6 }] },
    'fortnite-cosmetic': { urls: [{ path: '/tuto-gaming/fortnite/cosmetiques/x', priority: 0.5 }] },
    'rl-item': { urls: [{ path: '/tuto-gaming/rocket-league/items/octane--octane', priority: 0.5 }] },
  };
  const kinds = { 'fs-mod': 'farmingModApi', 'fortnite-cosmetic': 'fortniteApi', 'rl-item': 'rocketLeagueApi' };
  for (const [kind, fn] of Object.entries(kinds)) {
    setup({ remote: url => (url.endsWith(`/${fn}`) ? sources[kind] : { urls: [] }) });
    const xml = await (await handler(request(`?kind=${kind}&page=1`))).text();
    assert.match(xml, /<urlset/);
    assert.ok(xml.includes(`https://matrix-hub.app${sources[kind].urls[0].path}`), kind);
  }
});

test('fortnite-map : ignore les maps sans code valide ou sans titre', async () => {
  setup({ maps: [
    { map_code: '1234-5678-9012', title: 'Ok', is_featured: true },
    { map_code: 'bad', title: 'Code invalide' },
    { map_code: '1111-2222-3333', title: '  ' },
  ] });
  const response = await handler(request('?kind=fortnite-map&page=1'));
  const xml = await response.text();
  assert.equal(response.status, 200);
  assert.ok(xml.includes('/tuto-gaming/fortnite/maps/1234-5678-9012'));
  assert.ok(!xml.includes('bad') && !xml.includes('1111-2222-3333'));
});

test('erreur source : 503 no-store, jamais un sitemap vide en 200', async () => {
  setup({ remoteStatus: 500 });
  for (const kind of ['fs-mod', 'fortnite-cosmetic', 'rl-item']) {
    const response = await handler(request(`?kind=${kind}&page=9`));
    assert.equal(response.status, 503);
    assert.equal(response.headers.get('cache-control'), 'no-store');
  }
});

test('kind ou page invalides : 400', async () => {
  setup();
  assert.equal((await handler(request('?kind=nope&page=1'))).status, 400);
  assert.equal((await handler(request('?kind=fs-mod&page=0'))).status, 400);
});
