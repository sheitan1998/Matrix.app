/**
 * Génère les fiches des quêtes/succès Dofus encore "draft" à partir de DofusDB
 * (objectifs, prérequis, récompenses) : src/components/tuto-gaming/dofusGeneratedQuests.js
 * Usage : node scripts/generate-dofus-quests.mjs
 * Seules les données renvoyées par l'API sont utilisées ; les quêtes sans correspondance exacte restent "draft".
 */
import { writeFileSync } from "node:fs";
import { ALL_LISTED_QUESTS } from "../src/components/tuto-gaming/dofusQuestListing.js";
import { GENERATED_QUEST_DETAILS } from "../src/components/tuto-gaming/dofusGeneratedQuests.js";
import { questCompleteness } from "../src/components/tuto-gaming/dofusQuestStatus.js";

const API = "https://api.dofusdb.fr";
const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const fr = (v) => v?.fr || v?.en || "";
const norm = (s) => String(s || "").replace(/œ/gi, "oe").replace(/[‘]/g, "'").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

const searchToken = (title) => {
  const words = String(title).replace(/[‘]/g, "'").split(/[^\p{L}\p{N}']+/u).filter((w) => w.length > 3 && !/oe|œ/i.test(w));
  return words.sort((a, b) => b.length - a.length)[0] || String(title);
};

async function get(path, params = {}) {
  const qs = Object.entries(params).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&");
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(`${API}/${path}?${qs}`, { signal: AbortSignal.timeout(15000) });
      if (res.ok) return res.json();
    } catch { /* retry */ }
  }
  return null;
}

const nameCache = new Map();
async function names(kind, ids) {
  const out = [];
  for (const id of ids) {
    const key = `${kind}:${id}`;
    if (!nameCache.has(key)) {
      const data = await get(`${kind}/${id}`, { lang: "fr" });
      nameCache.set(key, data && Number(data.id) === Number(id) ? fr(data.name) : "");
    }
    if (nameCache.get(key)) out.push(nameCache.get(key));
  }
  return out;
}

const planOf = (steps) => `${new Set(steps).size} étape${new Set(steps).size > 1 ? "s" : ""} à accomplir (détail ci-dessous).`;

async function fromQuest(title) {
  const data = await get("quests", { "name.fr[$regex]": esc(searchToken(title)), $limit: 50, lang: "fr" });
  const quest = (data?.data || []).find((q) => norm(fr(q.name)) === norm(title));
  if (!quest) return null;
  const steps = [];
  const rewards = [];
  for (const step of (quest.steps || []).filter(Boolean)) {
    if (fr(step.description)) steps.push(fr(step.description));
    for (const o of (step.objectives || []).filter(Boolean)) if (fr(o.text)) steps.push(fr(o.text));
    for (const r of (step.rewards || []).filter(Boolean)) {
      if (r.experienceRatio > 0) rewards.push("Expérience (proportionnelle au niveau du personnage)");
      if (r.kamasRatio > 0) rewards.push("Kamas (proportionnels au niveau du personnage)");
      for (const it of (r.items || []).filter(Boolean)) rewards.push(fr(it.name));
    }
  }
  if (!steps.length) return null;
  const prerequisites = [];
  if (quest.levelMin > 1) prerequisites.push(`Niveau ${quest.levelMin} minimum.`);
  const qn = await names("quests", (quest.need?.quests || []).slice(0, 6));
  if (qn.length) prerequisites.push(`Quêtes préalables : ${qn.map((n) => `« ${n} »`).join(", ")}.`);
  const inames = await names("items", (quest.need?.items || []).slice(0, 6));
  if (inames.length) prerequisites.push(`Objets requis : ${inames.join(", ")}.`);
  if (!prerequisites.length) prerequisites.push("Aucun prérequis de quête ni de niveau.");
  const npcId = quest.startPosition?.[0]?.npcId;
  const npc = npcId ? (await names("npcs", [npcId]))[0] : "";
  return {
    level: quest.levelMin > 1 ? `Niveau ${quest.levelMin} et +` : "Tous niveaux",
    prerequisites,
    launch: npc ? `Parlez à ${npc}.` : "Suivez la première étape ci-dessous (quête déclenchée en jouant).",
    plan: planOf(steps),
    important: steps[0],
    steps: [...new Set(steps)],
    reward: [...new Set(rewards.filter(Boolean))].join(" ; ") || "Aucune récompense matérielle.",
    source: "DofusDB",
  };
}

// Les slugs déjà générés comptent comme "verified" : on les régénère pour rester à jour.
const slugsGenerated = new Set(Object.keys(GENERATED_QUEST_DETAILS));
const drafts = ALL_LISTED_QUESTS.map((quest) => ({ quest, ...questCompleteness(quest.slug) })).filter((row) => row.status !== "verified" || slugsGenerated.has(row.slug));
const result = {};
const unresolved = [];
const CONCURRENCY = 6;
let cursor = 0;

async function work() {
  while (cursor < drafts.length) {
    const { quest, slug } = drafts[cursor++];
    const data = await get("achievements", { "name.fr[$regex]": esc(searchToken(quest.title)), $limit: 50, lang: "fr" });
    const found = (data?.data || []).find((a) => norm(fr(a.name)) === norm(quest.title));
    if (!found) {
      const built = await fromQuest(quest.title);
      if (built) result[slug] = built;
      else unresolved.push({ slug, title: quest.title, reason: "Introuvable dans DofusDB (succès et quêtes)" });
      continue;
    }
    const need = found.need || {};
    const prerequisites = [];
    if (found.level > 1) prerequisites.push(`Niveau ${found.level} minimum.`);
    const qn = await names("quests", (need.quests || []).slice(0, 6));
    if (qn.length) prerequisites.push(`Quêtes préalables : ${qn.map((n) => `« ${n} »`).join(", ")}.`);
    const an = await names("achievements", (need.achievements || []).slice(0, 6));
    if (an.length) prerequisites.push(`Succès préalables : ${an.map((n) => `« ${n} »`).join(", ")}.`);
    const inames = await names("items", (need.items || []).slice(0, 6));
    if (inames.length) prerequisites.push(`Objets requis : ${inames.join(", ")}.`);
    if (!prerequisites.length) prerequisites.push("Aucun prérequis de quête ni de niveau n'est imposé par le succès.");

    const steps = (found.objectives || []).filter(Boolean).sort((a, b) => a.order - b.order).map((o) => {
      const title = fr(o.name);
      const text = fr(o.description);
      return [title, text && text !== title ? text : ""].filter(Boolean).join(" — ");
    }).filter(Boolean);
    if (!steps.length && fr(found.description)) steps.push(fr(found.description));
    if (!steps.length) { unresolved.push({ slug, title: quest.title, reason: "Aucun objectif renvoyé par DofusDB" }); continue; }

    const rewards = [];
    for (const r of (found.rewards || []).filter(Boolean)) {
      if (r.experienceRatio > 0) rewards.push("Expérience (proportionnelle au niveau du personnage)");
      if (r.kamasRatio > 0) rewards.push("Kamas (proportionnels au niveau du personnage)");
      for (const it of (r.items || []).filter(Boolean)) rewards.push(fr(it.name));
      for (const t of (r.titles || []).filter(Boolean)) rewards.push(`Titre « ${fr(t.name || t.nameMale)} »`);
      for (const o of (r.ornaments || []).filter(Boolean)) rewards.push(`Ornement « ${fr(o.name)} »`);
    }
    if (found.points) rewards.push(`${found.points} point${found.points > 1 ? "s" : ""} de succès`);
    const reward = [...new Set(rewards.filter(Boolean))].join(" ; ") || "Aucune récompense matérielle.";

    result[slug] = {
      level: found.level ? `Niveau ${found.level} et +` : "Tous niveaux",
      prerequisites,
      steps,
      reward,
      launch: "Succès : il se valide automatiquement en accomplissant les objectifs ci-dessous.",
      plan: planOf(steps),
      important: fr(found.description) || steps[0],
      source: "DofusDB",
    };
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, work));

const sorted = Object.fromEntries(Object.entries(result).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(
  new URL("../src/components/tuto-gaming/dofusGeneratedQuests.js", import.meta.url),
  `// Généré par scripts/generate-dofus-quests.mjs (source : DofusDB). Ne pas éditer à la main.\n// Les fiches rédigées à la main (dofus*Quests.js) restent prioritaires.\nexport const GENERATED_QUEST_DETAILS = ${JSON.stringify(sorted, null, 2)};\n\nexport const GENERATED_QUEST_UNRESOLVED = ${JSON.stringify(unresolved, null, 2)};\n`,
);
console.log(`draft: ${drafts.length} | générées: ${Object.keys(result).length} | non résolues: ${unresolved.length}`);
