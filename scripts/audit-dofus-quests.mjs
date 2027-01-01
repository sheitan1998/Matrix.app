/**
 * Audit des quêtes Dofus : complétude (draft/verified) + références croisées
 * (monstres DofusDB, donjons) vers les quêtes listées.
 * Usage : node scripts/audit-dofus-quests.mjs   → écrit docs/dofus-quests-audit.md
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { ALL_LISTED_QUESTS } from "../src/components/tuto-gaming/dofusQuestListing.js";
import { questCompleteness } from "../src/components/tuto-gaming/dofusQuestStatus.js";

const rows = ALL_LISTED_QUESTS.map((quest) => ({ quest, ...questCompleteness(quest.slug) }));
const verified = rows.filter((row) => row.status === "verified");
const drafts = rows.filter((row) => row.status !== "verified");

let questMonsters = 0;
const monstersFile = new URL("../public/data/dofus/monsters.json", import.meta.url);
if (existsSync(monstersFile)) {
  const data = JSON.parse(readFileSync(monstersFile, "utf8"));
  questMonsters = (data.items || []).filter((m) => (m.f & 4) === 4).length;
}

const byCategory = new Map();
for (const row of drafts) {
  const key = `${row.quest.sectionTitle} / ${row.quest.category}`;
  byCategory.set(key, [...(byCategory.get(key) || []), row]);
}

const lines = [
  "# Audit des quêtes Dofus",
  "",
  `- Quêtes listées : ${rows.length}`,
  `- verified : ${verified.length}`,
  `- draft : ${drafts.length}`,
  `- Monstres de quête (snapshot DofusDB) : ${questMonsters}`,
  "",
  "## Checklist des quêtes à compléter",
];
for (const [key, list] of byCategory) {
  lines.push("", `### ${key} (${list.length})`);
  for (const row of list) lines.push(`- [ ] ${row.quest.title} (\`${row.slug}\`) — manque : ${row.missing.join(", ") || "aucun"}`);
}

mkdirSync(new URL("../docs/", import.meta.url), { recursive: true });
writeFileSync(new URL("../docs/dofus-quests-audit.md", import.meta.url), `${lines.join("\n")}\n`);
console.log(`quêtes: ${rows.length} | verified: ${verified.length} | draft: ${drafts.length}`);
