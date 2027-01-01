import test from "node:test";
import assert from "node:assert/strict";
import { dofusSlug, buildSnapshotMonster, buildSnapshotSet } from "../src/lib/dofusSnapshotBuilders.js";
import { findBySlug, monsterPathById, expandHavenbagTheme, havenbagPath } from "../src/lib/dofusCatalogue.js";
import { questCompleteness } from "../src/components/tuto-gaming/dofusQuestStatus.js";

test("dofusSlug produit des slugs nom-id", () => {
  assert.equal(dofusSlug("Larve Bleue"), "larve-bleue");
});

test("findBySlug résout par id final", () => {
  const list = [{ i: 31, s: "larve-bleue-31" }];
  assert.equal(findBySlug(list, "larve-bleue-31")?.i, 31);
  assert.equal(findBySlug(list, "inconnu-999"), null);
});

test("monsterPathById gère les ids invalides", () => {
  assert.equal(monsterPathById(31, "Larve Bleue"), "/dofus/monstres/larve-bleue-31");
  assert.equal(monsterPathById(0, "x"), null);
});

test("builders tolèrent des données absentes", () => {
  assert.doesNotThrow(() => buildSnapshotMonster({ id: 1, name: { fr: "A" } }));
  assert.doesNotThrow(() => buildSnapshotSet({ id: 1, name: { fr: "B" } }));
});

test("thème havre-sac sans enrichissement", () => {
  const theme = expandHavenbagTheme({ i: 3, n: "Test", s: "test-3" });
  assert.equal(havenbagPath(theme), "/dofus/havresac/test-3");
});

test("questCompleteness: draft sans données, verified si complète", () => {
  assert.equal(questCompleteness("x", { beginner: {}, legacy: {} }).status, "draft");
  const full = { x: { prerequisites: ["a"], steps: ["b"], reward: "c" } };
  assert.equal(questCompleteness("x", { beginner: full, legacy: {} }).status, "verified");
});
