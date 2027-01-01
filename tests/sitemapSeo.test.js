import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const read = (name) => readFileSync(new URL(`../public/${name}`, import.meta.url), 'utf8');
const SITE = 'https://matrix-hub.app';

test('sitemap.xml : uniquement des URLs https://matrix-hub.app, sans index imbriqué', () => {
  const locs = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replaceAll('&amp;', '&'));
  assert.ok(locs.length > 0);
  for (const loc of locs) assert.ok(loc.startsWith(`${SITE}/`), loc);
  assert.ok(!locs.includes(`${SITE}/functions/sitemapEntities`), 'sitemapEntities est un index : il doit être aplati');
  for (const loc of ['/sitemap-dofus-pages.xml', '/sitemap-dofus-pages-2.xml', '/sitemap-gta6.xml']) assert.ok(locs.includes(SITE + loc), loc);
  assert.equal(new Set(locs).size, locs.length, 'doublon dans l\'index');
  assert.ok(!locs.includes(`${SITE}/functions/sitemapGta6`), 'GTA VI est servi par le sitemap statique');
  assert.ok(!locs.some((loc) => loc.includes('sitemapEntities')), 'sitemapEntities est remplace par des fichiers statiques');
  // Farming Simulator, Fortnite cosmetiques et Rocket League : fichiers statiques (pas de query string).
  for (const prefix of ['sitemap-fs-mods', 'sitemap-fortnite-cosmetics', 'sitemap-rocket-league-items']) {
    assert.ok(locs.some((loc) => loc.startsWith(`${SITE}/${prefix}-`)), prefix);
  }
  // Un sitemap statique vide est rejete par Search Console : ne jamais l'indexer.
  for (const loc of locs.filter((l) => /^https:\/\/matrix-hub\.app\/sitemap[^?]*\.xml$/.test(l))) {
    assert.ok(read(loc.slice(SITE.length + 1)).includes('<url>'), `${loc} est vide`);
  }
});

test('sitemaps statiques : domaine exact et 5 000 URLs maximum', () => {
  for (const file of readdirSync(new URL('../public/', import.meta.url)).filter((name) => /^sitemap.*\.xml$/.test(name))) {
    const locs = [...read(file).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    assert.ok(locs.length <= 5000, file);
    for (const loc of locs) assert.ok(loc.startsWith(`${SITE}/`), `${file}: ${loc}`);
  }
});

test('sitemap-gta6.xml couvre les rubriques du hub', () => {
  const xml = read('sitemap-gta6.xml');
  for (const key of ['personnages', 'vehicules', 'armes', 'carte', 'lieux', 'quetes', 'missions', 'succes', 'wiki']) {
    assert.ok(xml.includes(`<loc>${SITE}/gta-6/${key}</loc>`), key);
  }
});

test('robots.txt : sitemaps déclarés, sitemaps et routes publiques non bloqués', () => {
  const robots = read('robots.txt');
  const declared = robots.split(/\r?\n/).filter((line) => line.startsWith('Sitemap:')).map((line) => line.slice(8).trim());
  for (const url of declared) assert.ok(url.startsWith(`${SITE}/`), url);
  assert.deepEqual(declared, [`${SITE}/sitemap.xml`], 'robots.txt ne doit declarer que l\'index unique');
  const disallows = robots.split(/\r?\n/).filter((line) => line.startsWith('Disallow:')).map((line) => line.slice(9).trim());
  for (const path of ['/sitemap.xml', '/sitemap-gta6.xml', '/tuto-gaming/fortnite/cosmetiques/x', '/dofus/quetes/x', '/farming-simulator/mods/1-a', '/gta-6/armes', '/tuto-gaming/rocket-league/items/x']) {
    assert.ok(!disallows.some((rule) => rule && path.startsWith(rule)), `${path} bloqué`);
  }
});

test('sitemapGta6 : erreur wiki = 503 no-store, jamais un sitemap vide en 200', async () => {
  const { default: handler } = await import('../base44/functions/sitemapGta6/entry.ts');
  const realFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response('x', { status: 500 });
  try {
    const response = await handler(new Request(`${SITE}/functions/sitemapGta6`));
    assert.equal(response.status, 503);
    assert.equal(response.headers.get('cache-control'), 'no-store');
  } finally {
    globalThis.fetch = realFetch;
  }
});