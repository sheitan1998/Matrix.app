import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createResponseCache } from "../base44/functions/sitemapGames/responseCache.js";

async function loadHandler(entities) {
  const key = `sitemap-test-${crypto.randomUUID()}`;
  globalThis[key] = { asServiceRole: { entities: { NexusCatalogGame: entities } } };
  const source = (await readFile(new URL("../base44/functions/sitemapGames/entry.ts", import.meta.url), "utf8"))
    .replace("import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';", `const client = globalThis[${JSON.stringify(key)}]; const createClientFromRequest = () => client;`)
    .replace('"./responseCache.js"', JSON.stringify(new URL("../base44/functions/sitemapGames/responseCache.js", import.meta.url).href));
  try {
    return (await import(`data:text/javascript;base64,${Buffer.from(source).toString("base64")}`)).default;
  } finally {
    delete globalThis[key];
  }
}

function request(page, method = "GET") {
  return new Request(`https://example.test/functions/sitemapGames${page == null ? "" : `?page=${page}`}`, { method });
}

test("GET public : chacune des huit pages utilise sa propre tranche et des champs légers", async () => {
  const reads = [];
  const handler = await loadHandler({ filter: async (query, options) => {
    reads.push({ query, options });
    return { items: [{ slug: `jeu-${query.sort_index.$gte}` }], has_more: false };
  } });
  for (let page = 1; page <= 8; page++) {
    const response = await handler(request(page));
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type"), "application/xml; charset=utf-8");
    assert.equal(response.headers.get("x-sitemap-page"), String(page));
    const xml = await response.text();
    assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
    assert.match(xml, /<urlset xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9">/);
    assert.ok(xml.endsWith("</urlset>"));
    assert.ok(xml.includes(`/nexus-game/jeu-${(page - 1) * 5000}`));
    assert.deepEqual(reads.at(-1).query, { sort_index: { $gte: (page - 1) * 5000, $lte: page * 5000 - 1 } });
    assert.deepEqual(reads.at(-1).options.fields, ["slug", "sort_index"]);
  }
  assert.equal(reads.length, 8);
});

test("POST SDK : page=2 est réellement testé, pas l'index par erreur", async () => {
  const handler = await loadHandler({ filter: async (query) => {
    assert.equal(query.sort_index.$gte, 5000);
    return { items: [{ slug: "jeu-deux" }] };
  } });
  const response = await handler(new Request("https://example.test/functions/sitemapGames", { method: "POST", body: JSON.stringify({ page: 2 }) }));
  assert.equal(response.status, 200);
  assert.match(await response.text(), /<urlset/);
});

test("index : tous les fichiers sont déclarés, sans chargement complet du catalogue", async () => {
  const handler = await loadHandler({ list: async (options) => {
    assert.deepEqual(options.fields, ["sort_index"]);
    assert.equal(options.limit, 1);
    return { items: [{ sort_index: 38821 }] };
  } });
  const response = await handler(request());
  const xml = await response.text();
  assert.equal(response.status, 200);
  assert.equal((xml.match(/<sitemap>/g) || []).length, 8);
  assert.ok(xml.includes("?page=8"));
});

test("HEAD : même statut et type XML, sans corps ni nouvelle lecture après GET", async () => {
  let reads = 0;
  const handler = await loadHandler({ filter: async () => { reads++; return { items: [{ slug: "jeu" }] }; } });
  await handler(request(1));
  const response = await handler(request(1, "HEAD"));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-type"), "application/xml; charset=utf-8");
  assert.equal(response.headers.get("x-sitemap-cache"), "HIT");
  assert.equal(await response.text(), "");
  assert.equal(reads, 1);
});

test("pagination : continuation par curseur, échappement XML et dédoublonnage", async () => {
  let reads = 0;
  const handler = await loadHandler({ filter: async (_, options) => {
    reads++;
    if (!options.cursor) return { items: [{ slug: "a&b" }, { slug: "a&b" }], has_more: true, next_cursor: "suite" };
    assert.equal(options.cursor, "suite");
    return { items: [{ slug: "c" }], has_more: false };
  } });
  const xml = await (await handler(request(1))).text();
  assert.equal(reads, 2);
  assert.equal((xml.match(/<url>/g) || []).length, 2);
  assert.ok(xml.includes("a&amp;b"));
});

test("une page invalide ne déclenche aucune requête", async () => {
  const handler = await loadHandler({ filter: async () => { assert.fail("Lecture inattendue"); } });
  for (const page of ["0", "-1", "1abc", "1.5", "9007199254740992"]) {
    assert.equal((await handler(request(page))).status, 400);
  }
});

test("une erreur amont 429 n'est ni masquée en 500 ni remplacée par un sitemap vide", async () => {
  let reads = 0;
  const handler = await loadHandler({ filter: async () => { reads++; throw Object.assign(new Error("Rate limit exceeded"), { status: 429 }); } });
  const response = await handler(request(1));
  assert.equal(response.status, 429);
  assert.equal(response.headers.get("retry-after"), "60");
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(reads, 1);
  assert.ok(!(await response.text()).includes("<urlset"));
});

test("cache : les récupérations concurrentes sont regroupées", async () => {
  let reads = 0;
  const cached = createResponseCache();
  const load = async () => { reads++; await new Promise(resolve => setTimeout(resolve, 5)); return "<urlset/>"; };
  const results = await Promise.all([cached("1", load), cached("1", load), cached("1", load)]);
  assert.equal(reads, 1);
  assert.ok(results.every(result => result.body === "<urlset/>"));
});

test("cache : conserve le dernier vrai XML sur erreur temporaire, sans prolongation illimitée", async () => {
  let time = 0;
  const cached = createResponseCache({ now: () => time, ttlMs: 10, staleMs: 100 });
  await cached("1", async () => "<urlset/>");
  time = 11;
  const failure = async () => { throw Object.assign(new Error("Upstream unavailable"), { status: 503 }); };
  const stale = await cached("1", failure);
  assert.equal(stale.cache, "STALE");
  assert.equal(stale.body, "<urlset/>");
  time = 101;
  await assert.rejects(cached("1", failure), /Upstream unavailable/);
});