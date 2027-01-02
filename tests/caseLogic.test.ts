import { test } from "node:test";
import assert from "node:assert/strict";
import {
  CASE_RARITIES, getCasePool, computeRates, validateWeights, weightedDraw, getOpenBlockReason,
} from "../base44/shared/caseLogic.ts";

const rewards = [
  { id: "c", rarity: "common", weight: 60, is_active: true },
  { id: "r", rarity: "rare", weight: 30, is_active: true },
  { id: "e", rarity: "epic", weight: 10, is_active: true },
  { id: "off", rarity: "common", weight: 50, is_active: false },
  { id: "zero", rarity: "rare", weight: 0, is_active: true },
];

test("5 raretés fixes", () => {
  assert.deepEqual(CASE_RARITIES, ["common", "rare", "epic", "legendary", "mythic"]);
});

test("le pool exclut inactifs, poids 0 et raretés supérieures à la caisse", () => {
  assert.deepEqual(getCasePool("rare", rewards).map((r) => r.id), ["c", "r"]);
  assert.deepEqual(getCasePool("epic", rewards).map((r) => r.id), ["c", "r", "e"]);
});

test("taux normalisés et tirage pondéré", () => {
  const pool = getCasePool("rare", rewards);
  const rates = computeRates(pool);
  assert.equal(Math.round(rates.reduce((s, r) => s + r.percent, 0)), 100);
  assert.equal(weightedDraw(pool, () => 0).id, "c");
  assert.equal(weightedDraw(pool, () => 0.95).id, "r");
  assert.equal(weightedDraw([], () => 0), null);
});

test("validation des poids", () => {
  assert.equal(validateWeights([10, 20]).valid, true);
  assert.equal(validateWeights([0, 0]).valid, false);
  assert.equal(validateWeights([-1, 5]).valid, false);
});

test("ouverture bloquée sans stock ou pendant l'animation", () => {
  assert.equal(getOpenBlockReason(0, false), "Aucune caisse en stock");
  assert.equal(getOpenBlockReason(3, true), "Ouverture en cours...");
  assert.equal(getOpenBlockReason(1, false), null);
});
