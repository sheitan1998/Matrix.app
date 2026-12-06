import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { gzipSync, gunzipSync, brotliCompressSync, brotliDecompressSync } from 'node:zlib';
import { loadSitemapModule } from './helpers/loadSitemapModule.js';

const { bodyForEntries, readStored, readStoredWithin, writeStored, CACHE_TTL } = await loadSitemapModule('base44/shared/dofusSitemapCache.ts');
const origin = 'https://matrix-hub.app';
const declaration = '<?xml version="1.0" encoding="UTF-8"?>';
const request = (page, method = 'GET') => new Request(`${origin}/functions/sitemapDofusItems?page=${page}`, { method });
const entriesFor = (page, count = 5000) => Array.from({ length: count }, (_, i) => `objet-${page}-${i + 1}`);

function recordsFor(key, entries, generatedAt = Date.now(), version = 'current') {
  const text = entries.join('\n');
  const chunks = text.match(/[\s\S]{1,16000}/g) || [''];
  return chunks.map((part, i) => ({ id: `${version}-${i}`, page_key: `dofus-items:${key}`, key: `dofus-items:${key}:${version}:${i}`, entries: part, chunk_index: i, item_count: entries.length, total: 21622, generated_at: new Date(generatedAt).toISOString() }));
}

const clientFor = (filter, extra = {}) => ({
  auth: { me: () => assert.fail('A public sitemap must not request a session') },
  asServiceRole: { entities: { SitemapCache: { filter, ...extra } } },
});
const handlerFor = async (filter) => (await loadSitemapModule('base44/functions/sitemapDofusItems/entry.ts', clientFor(filter))).default;

function checkXml(body, expectedCount) {
  const bytes = new TextEncoder().encode(body);
  assert.ok(body.startsWith(declaration));
  assert.notDeepEqual([...bytes.slice(0, 3)], [239, 187, 191]);
  assert.equal(new TextDecoder('utf-8', { fatal: true }).decode(bytes), body);
  assert.doesNotMatch(body, /[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/);
  assert.match(body, /<urlset xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9">/);
  assert.ok(body.trimEnd().endsWith('</urlset>'));
  assert.ok(bytes.byteLength < 50 * 1024 * 1024);
  const locs = [...body.matchAll(/<url><loc>([^<]+)<\/loc><\/url>/g)].map(match => match[1]);
  assert.equal(locs.length, expectedCount);
  assert.equal(new Set(locs).size, locs.length);
  for (const loc of locs) assert.match(loc, /^https:\/\/matrix-hub\.app\/dofus\/items\/[a-z0-9-]+-\d+$/);
  assert.equal(body.trimEnd(), bodyForEntries(locs.map(loc => loc.split('/').at(-1))));
}

test('five public pages return complete UTF-8 XML with correct page selection', async () => {
  const handler = await handlerFor(async query => {
    const page = Number(query.page_key.split(':').at(-1));
    return { items: recordsFor(page, entriesFor(page, page === 5 ? 1622 : 5000)) };
  });
  for (let page = 1; page <= 5; page++) {
    const response = await handler(request(page));
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('content-type'), 'application/xml; charset=utf-8');
    assert.equal(response.headers.get('cache-control'), 'public, max-age=3600');
    assert.equal(response.headers.get('location'), null);
    assert.equal(response.headers.get('x-sitemap-page'), String(page));
    checkXml(await response.text(), page === 5 ? 1622 : 5000);
  }
});

test('gzip and Brotli round trips preserve every byte of a full 5000-URL page', () => {
  const body = bodyForEntries(entriesFor(1));
  const bytes = Buffer.from(body, 'utf8');
  assert.deepEqual(gunzipSync(gzipSync(bytes)), bytes);
  assert.deepEqual(brotliDecompressSync(brotliCompressSync(bytes)), bytes);
  checkXml(body, 5000);
});

test('unsafe XML characters, Unicode, BOMs, spaces and duplicate URLs are refused', () => {
  for (const entry of ['a&b-1', 'a<b-1', 'a"b-1', 'a\u0000b-1', '\ufeffobjet-1', 'épée-1', 'objet\ud800-1', 'objet 1', 'objet%20-1']) {
    assert.throws(() => bodyForEntries([entry]), /Invalid/);
  }
  assert.throws(() => bodyForEntries(['objet-1', 'objet-1']), /Invalid/);
  assert.throws(() => bodyForEntries(entriesFor(1, 5001)), /Invalid/);
});

test('HEAD shares the GET contract without returning a body or reading twice', async () => {
  let reads = 0;
  const handler = await handlerFor(async () => { reads++; return { items: recordsFor(1, ['objet-1']) }; });
  const get = await handler(request(1));
  const head = await handler(request(1, 'HEAD'));
  assert.equal(head.status, get.status);
  assert.equal(head.headers.get('content-type'), get.headers.get('content-type'));
  assert.equal(head.headers.get('cache-control'), get.headers.get('cache-control'));
  assert.equal(await head.text(), '');
  assert.equal(reads, 1);
});

test('the SDK POST selects the requested page instead of silently reading the index', async () => {
  const handler = await handlerFor(async query => {
    assert.equal(query.page_key, 'dofus-items:2');
    return { items: recordsFor(2, ['objet-2']) };
  });
  const response = await handler(new Request(`${origin}/functions/sitemapDofusItems`, { method: 'POST', body: JSON.stringify({ page: 2 }) }));
  checkXml(await response.text(), 1);
});

test('invalid page values never read the database', async () => {
  const handler = await handlerFor(() => assert.fail('Unexpected database call'));
  for (const page of ['0', '-1', '1.5', '1abc', '9007199254740992']) assert.equal((await handler(request(page))).status, 400);
});

test('a cache older than 30 days still serves the last valid nonempty page', async () => {
  const handler = await handlerFor(async () => ({ items: recordsFor(1, ['objet-1'], Date.now() - CACHE_TTL - 86400000) }));
  const response = await handler(request(1));
  assert.equal(response.status, 200);
  checkXml(await response.text(), 1);
});

test('an incomplete or corrupt newer generation cannot hide the previous valid cache', async () => {
  const old = recordsFor(1, ['ancien-1'], Date.now() - 86400000, 'old');
  const broken = recordsFor(1, entriesFor(1), Date.now(), 'incomplete').slice(1);
  const corrupt = recordsFor(1, ['objet\u0000-1'], Date.now() + 1, 'corrupt');
  const stored = await readStored(clientFor(async () => ({ items: [...corrupt, ...broken, ...old] })), '1');
  assert.ok(stored.body.includes('/ancien-1'));
  checkXml(stored.body, 1);
});

test('missing cache and upstream outages yield minimal XML, never JSON or a 5xx', async () => {
  for (const read of [async () => ({ items: [] }), async () => { throw new Error('upstream unavailable'); }]) {
    const handler = await handlerFor(read);
    const response = await handler(request(1));
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('x-sitemap-cache'), 'FALLBACK');
    checkXml(await response.text(), 0);
  }
});

test('a blocked persistent read is interrupted at the configured deadline', async () => {
  const client = clientFor(() => new Promise(() => {}));
  await assert.rejects(readStoredWithin(client, '1', 10), /read deadline/);
});

test('an invalid publication never creates chunks or deletes the previous generation', async () => {
  const client = clientFor(() => assert.fail('Unexpected read'), {
    bulkCreate: () => assert.fail('Invalid content must not be saved'),
    deleteMany: () => assert.fail('The previous cache must be preserved'),
  });
  const valid = { entries: 'objet-1', itemCount: 1, generatedAt: Date.now(), total: 21622 };
  for (const patch of [{ entries: 'objet\u0000-1' }, { entries: 'objet-1\nobjet-1', itemCount: 2 }, { itemCount: 2 }, { itemCount: 0 }, { generatedAt: NaN }]) {
    await assert.rejects(writeStored(client, '1', { ...valid, ...patch }, [{ id: 'previous' }]));
  }
});

test('a partial chunk write must not delete the previous generation', async () => {
  const client = clientFor(() => assert.fail('Unexpected read'), {
    bulkCreate: async () => [],
    deleteMany: () => assert.fail('The previous cache must be preserved'),
  });
  await assert.rejects(writeStored(client, '1', { entries: 'objet-1', itemCount: 1, generatedAt: Date.now(), total: 21622 }, [{ id: 'previous' }]), /Incomplete sitemap cache write/);
});

test('successful publication creates every chunk before deleting only the old records', async () => {
  const calls = [];
  const client = clientFor(() => assert.fail('Unexpected read'), {
    bulkCreate: async records => { calls.push('create'); return records.map((r, i) => ({ ...r, id: `new-${i}` })); },
    deleteMany: async query => { calls.push('delete'); assert.deepEqual(query, { id: { $in: ['old-1'] } }); },
  });
  const entries = entriesFor(1);
  await writeStored(client, '1', { entries: entries.join('\n'), itemCount: entries.length, generatedAt: Date.now(), total: 21622 }, [{ id: 'old-1' }]);
  assert.deepEqual(calls, ['create', 'delete']);
});

test('static item sitemaps exist in public/, are valid and allowed by robots', async () => {
  const robots = await readFile(new URL('../public/robots.txt', import.meta.url), 'utf8');
  const seen = new Set();
  for (let page = 1; page <= 5; page++) {
    assert.ok(robots.includes(`Allow: /sitemap-dofus-items-${page}.xml$`));
    const xml = await readFile(new URL(`../public/sitemap-dofus-items-${page}.xml`, import.meta.url), 'utf8');
    assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'));
    assert.ok(!/&(?!amp;|lt;|gt;|quot;|apos;)/.test(xml));
    const locs = [...xml.matchAll(/<loc>(https:\/\/matrix-hub\.app\/dofus\/items\/[a-z0-9-]+-\d+)<\/loc>/g)].map(m => m[1]);
    assert.ok(locs.length > 0 && locs.length <= 5000);
    assert.equal(xml.split('<loc>').length - 1, locs.length);
    for (const loc of locs) { assert.ok(!seen.has(loc)); seen.add(loc); }
  }
});

test('the index retains the exact five clean URLs and the warmup is monthly', async () => {
  const index = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
  assert.ok(index.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  for (let page = 1; page <= 5; page++) {
    assert.equal(index.split(`<loc>${origin}/sitemap-dofus-items-${page}.xml</loc>`).length - 1, 1);
    assert.ok(index.includes(`<loc>${origin}/functions/sitemapGames?page=${page}</loc>`));
  }
  const workflow = JSON.parse(await readFile(new URL('../base44/workflows/Dofus Sitemap Warmup.jsonc', import.meta.url), 'utf8'));
  assert.equal(workflow.trigger.config.cron_expression, '0 3 1 * *');
  assert.equal(workflow.trigger.config.timezone, 'UTC');
  assert.equal(workflow.trigger.config.interval_value, null);
  assert.equal(CACHE_TTL, 30 * 86400000);
  const steps = workflow.definition.do.map(step => Object.values(step)[0]);
  assert.deepEqual(steps.map(step => step.with.args.page ?? 'index'), [1, 2, 3, 4, 5, 'index']);
  assert.ok(steps.every(step => step.with.function_name === 'warmDofusSitemaps'));
});

test('the static Search Console control is valid and stays outside the main index', async () => {
  const control = await readFile(new URL('../public/sitemap-dofus-control.xml', import.meta.url), 'utf8');
  checkXml(control, 2);
  const index = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
  assert.ok(!index.includes('sitemap-dofus-control.xml'));
});