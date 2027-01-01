import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import {
  buildSnapshotAchievement,
  buildSnapshotChallenge,
  buildSnapshotHavenbag,
} from "../src/lib/dofusProgressionBuilders.js";
import {
  buildAchievementTree,
  challengeMaxPlayers,
  challengeTurnLimit,
  expandChallenge,
} from "../src/lib/dofusProgression.js";
import { mergeProgress, readLocalProgress, storageKey, toggleId, writeLocalProgress } from "../src/lib/dofusAchievementProgress.js";

const memoryStorage = () => {
  const data = new Map();
  return { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) };
};

test("les critères de challenge sont décodés et substitués dans la description", () => {
  assert.equal(challengeMaxPlayers("GN<4"), 3);
  assert.equal(challengeTurnLimit("ST<8"), 8);
  const raw = buildSnapshotChallenge({ id: 1, name: { fr: "Rapide" }, description: { fr: "Tuer {0} en {1} tours" }, categoryId: 17, completionCriterion: "ST<6", activationCriterion: "GN<2", targetMonsterId: 9 }, { 9: "Bouftou" });
  const challenge = expandChallenge(raw);
  assert.equal(challenge.description, "Tuer Bouftou en 6 tours");
  assert.equal(challenge.maxPlayers, 1);
  assert.equal(challenge.category, "Solo");
});

test("les succès gardent leur catégorie et l'arbre regroupe les sous-catégories", () => {
  assert.equal(buildSnapshotAchievement({ id: 5, categoryId: 4, name: { fr: "X" }, points: 10 }).c, 4);
  const tree = buildAchievementTree([{ i: 25, p: 0, n: "Monstres", o: 3 }, { i: 4, p: 25, n: "Dopeuls", o: 0 }]);
  assert.deepEqual(tree.roots[0].ids, [25, 4]);
});

test("un thème de Havre-sac prend l'image de sa popoche et relie ses variantes", () => {
  const themes = [{ id: 1, mapId: 1, name: { fr: "Almanax Vert" } }, { id: 2, mapId: 2, name: { fr: "Almanax Bleu" } }];
  const popoches = [{ id: 10, name: { fr: "Popoche de Havre-Sac Almanax Vert" }, description: { fr: "d" }, level: 1, img: "https://x/1.png" }];
  const [first, second] = buildSnapshotHavenbag(themes, popoches, [{ themeId: 1, gfxId: 3, blocksMovement: true }]);
  assert.deepEqual(first.e.gallery, ["https://x/1.png"]);
  assert.equal(first.e.variants[0].n, "Almanax Bleu");
  assert.equal(first.e.stats.blocking, 1);
  assert.ok(second);
});

test("la progression est isolée par utilisateur et fusionnée sans perte", () => {
  const storage = memoryStorage();
  writeLocalProgress("a", [3, 1, 1], storage);
  writeLocalProgress("b", [9], storage);
  assert.deepEqual(readLocalProgress("a", storage), [1, 3]);
  assert.deepEqual(readLocalProgress("b", storage), [9]);
  assert.notEqual(storageKey("a"), storageKey(null));
  assert.deepEqual(mergeProgress([1, 2], [2, 5]), [1, 2, 5]);
  assert.deepEqual(toggleId([1, 2], 2, false), [1]);
});

test("les snapshots publiés sont complets et la section Succès ne contient aucune simulation", () => {
  const read = (name) => JSON.parse(readFileSync(`public/data/dofus/${name}.json`, "utf8"));
  assert.ok(read("achievements").items.length >= 2800);
  assert.ok(read("challenges").items.length >= 860);
  assert.ok(read("havenbag").items.filter((theme) => theme.e?.gallery?.length).length >= 40);
  for (const file of ["src/components/tuto-gaming/DofusAchievementsPage.jsx", "src/lib/dofusAchievementProgress.js", "src/pages/tuto-gaming/DofusSectionPage.jsx"]) {
    assert.ok(existsSync(file));
    assert.doesNotMatch(readFileSync(file, "utf8"), /simul/i, file);
  }
});
