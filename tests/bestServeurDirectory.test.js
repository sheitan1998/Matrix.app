import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {
  parseDirectoryParams,
  buildDirectoryQuery,
  parseCategoryParams,
  buildCategoryQuery,
  filterServers,
  sortServers,
  isServerIndexable,
  isExpiredAd,
  serverCategoryLinks,
} from "../src/lib/bestServeurDirectory.js";

const SERVER = {
  title: "SkyCubs",
  slug: "skycubs",
  description: "Communauté Minecraft francophone autour d'un skyblock chill et actif.",
  games: ["Minecraft"],
  categories: ["MINECRAFT", "DISCORD"],
  category_slugs: ["minecraft", "discord"],
  tags: ["Skyblock", "FR"],
  votes: 12,
  votes_month: 4,
  created_date: "2026-11-01T10:00:00.000000",
};

test("les paramètres de l'annuaire font un aller-retour URL propre", () => {
  const params = parseDirectoryParams("?view=list&tag=Chill&q=mine&sort=newest");
  assert.deepEqual(params, {view: "list", q: "mine", tag: "Chill", sort: "newest"});
  assert.equal(buildDirectoryQuery(params), "?view=list&q=mine&tag=Chill&sort=newest");
  assert.equal(buildDirectoryQuery({view: "categories"}), "");
  // Un tag seul suffit à ouvrir la liste.
  assert.equal(parseDirectoryParams("?tag=Chill").view, "list");
  // Un tri inconnu retombe sur le tri par défaut, sans polluer l'URL.
  assert.equal(buildDirectoryQuery({sort: "inconnu"}), "");
  assert.equal(buildCategoryQuery({q: "pvp", sort: "votes_month"}), "?q=pvp");
  assert.deepEqual(parseCategoryParams("?tag=FR"), {q: "", tag: "FR", sort: "votes_month"});
});

test("la recherche et l'étiquette filtrent sans perdre les serveurs", () => {
  const other = {
    ...SERVER,
    title: "Rust Arena",
    slug: "rust-arena",
    description: "Serveur Rust PvP compétitif avec des raids hebdomadaires.",
    games: ["Rust"],
    categories: ["RUST"],
    category_slugs: ["rust"],
    tags: ["PvP"],
    votes_month: 9,
  };
  assert.equal(filterServers([SERVER, other]).length, 2);
  assert.deepEqual(filterServers([SERVER, other], {tag: "skyblock"}).map((s) => s.slug), ["skycubs"]);
  assert.deepEqual(filterServers([SERVER, other], {search: "rust"}).map((s) => s.slug), ["rust-arena"]);
  assert.deepEqual(filterServers([SERVER, other], {search: "minecraft"}).map((s) => s.slug), ["skycubs"]);
  assert.equal(filterServers([SERVER, other], {search: "zzzz"}).length, 0);
});

test("le tri reste stable et respecte les trois modes", () => {
  const a = {...SERVER, slug: "a", votes_month: 2, votes: 50, created_date: "2026-11-01T00:00:00Z"};
  const b = {...SERVER, slug: "b", votes_month: 7, votes: 10, created_date: "2026-11-05T00:00:00Z"};
  assert.deepEqual(sortServers([a, b], "votes_month").map((s) => s.slug), ["b", "a"]);
  assert.deepEqual(sortServers([a, b], "general").map((s) => s.slug), ["a", "b"]);
  assert.deepEqual(sortServers([a, b], "newest").map((s) => s.slug), ["b", "a"]);
});

test("une fiche expirée ou vide n'est pas indexable (même règle que le sitemap)", () => {
  assert.equal(isServerIndexable(SERVER), true);
  assert.equal(isServerIndexable({...SERVER, expires_at: "2020-01-01T00:00:00Z"}), false);
  assert.equal(isExpiredAd({...SERVER, expires_at: "2999-01-01T00:00:00Z"}), false);
  assert.equal(
    isServerIndexable({title: "Vide", slug: "vide", description: "Court", games: [], categories: [], tags: []}),
    false
  );
});

test("les liens de catégorie ne pointent que vers des catégories publiées", () => {
  assert.deepEqual(serverCategoryLinks(SERVER, ["minecraft", "dofus"]), [
    {name: "MINECRAFT", slug: "minecraft"},
  ]);
  // Les marqueurs de plateforme et les catégories inconnues sont ignorés.
  assert.deepEqual(serverCategoryLinks(SERVER, ["discord"]), []);
  // Sans liste publiée (chargement en cours), aucun lien n'est produit.
  assert.deepEqual(serverCategoryLinks(SERVER, null), []);
});

test("les pages Best Serveur distinguent erreur et état vide", async () => {
  const directory = await readFile(new URL("../src/pages/prospecteurs/Prospecteurs.jsx", import.meta.url), "utf8");
  const category = await readFile(new URL("../src/pages/prospecteurs/CategoryServers.jsx", import.meta.url), "utf8");
  const profile = await readFile(new URL("../src/pages/prospecteurs/ServerProfile.jsx", import.meta.url), "utf8");
  for (const page of [directory, category, profile]) {
    assert.match(page, /DirectoryError/);
  }
  assert.match(category, /noindex: !loading/);
  assert.match(profile, /status === "notfound"/);
  // Une catégorie vide ne rend pas de bloc SEO.
  assert.match(category, /category && servers\.length > 0 &&/);
});

test("le sitemap applique la même exclusion des annonces expirées", async () => {
  const sitemap = await readFile(new URL("../base44/functions/sitemapDynamic/entry.ts", import.meta.url), "utf8");
  assert.match(sitemap, /function isExpiredAd/);
  assert.match(sitemap, /!isExpiredAd\(server\)/);
});