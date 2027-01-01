/**
 * Complète les 71 fiches quêtes Dofus restantes (pages de regroupement, séries « Ruée sur… »,
 * anciennes quêtes retirées du jeu, quêtes sans succès DofusDB) : src/components/tuto-gaming/dofusLegacyQuests.js
 * Usage : node scripts/generate-dofus-legacy-quests.mjs
 * - Quête trouvée sur DofusDB (nom exact) : description d'étape, niveau et récompenses de l'API.
 * - Sinon : fiche documentée par type (hub, ancienne quête, série Ruée sur…) avec exception explicite et liens utiles.
 */
import { writeFileSync } from "node:fs";
import { ALL_LISTED_QUESTS } from "../src/components/tuto-gaming/dofusQuestListing.js";
import { GENERATED_QUEST_DETAILS } from "../src/components/tuto-gaming/dofusGeneratedQuests.js";
import { questCompleteness } from "../src/components/tuto-gaming/dofusQuestStatus.js";

const API = "https://api.dofusdb.fr";
const fr = (v) => v?.fr || v?.en || "";
const norm = (s) => String(s || "").replace(/œ/gi, "oe").replace(/[‘’]/g, "'").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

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

const base = (title) => String(title).replace(/\s*\(partie \d+\)\s*$/i, "").replace(/\s*~.*$/, "").trim();

async function fromDofusDb(title) {
  const words = base(title).split(/[^\p{L}\p{N}']+/u).filter((w) => w.length > 3 && !/oe|œ/i.test(w)).sort((a, b) => b.length - a.length);
  const data = await get("quests", { "name.fr[$regex]": esc(words[0] || title), $limit: 50, lang: "fr" });
  const quest = (data?.data || []).find((q) => norm(fr(q.name)) === norm(base(title)));
  if (!quest) return null;
  const steps = (quest.steps || []).map((s) => fr(s.description)).filter(Boolean);
  if (!steps.length) return null;
  const rewards = [];
  for (const step of quest.steps || []) for (const r of step.rewards || []) {
    if (r.experienceRatio > 0) rewards.push("Expérience (proportionnelle au niveau du personnage)");
    if (r.kamasRatio > 0) rewards.push("Kamas (proportionnels au niveau du personnage)");
  }
  const lvl = quest.levelMin > 1 ? `Niveau ${quest.levelMin} et +` : "Tous niveaux";
  return {
    level: lvl,
    prerequisites: [quest.startCriterion ? `Niveau ${quest.levelMin} minimum (critère DofusDB : ${quest.startCriterion}).` : `${lvl}.`, "Aucune quête préalable référencée par DofusDB."],
    launch: quest.startPosition?.length ? "Quête déclenchée via un PNJ référencé sur DofusDB (voir la carte du monde)." : "Quête déclenchée automatiquement selon le niveau ou l'avancée du personnage.",
    plan: `${steps.length} étape${steps.length > 1 ? "s" : ""} décrite${steps.length > 1 ? "s" : ""} ci-dessous.`,
    important: steps[0],
    steps: [...new Set(steps)],
    reward: [...new Set(rewards)].join(" ; ") || "Récompense indiquée en jeu à la validation de la quête.",
    source: "DofusDB",
  };
}

const HUBS = {
  "toutes-les-quetes-nowel": ["Île de Nowel", "les quêtes de l'événement de fin d'année (Nowel)"],
  "toutes-les-quetes-vulkania": ["Archipel de Vulkania", "les quêtes de l'archipel de Vulkania"],
  "toutes-les-quetes-halouine": ["Halouine", "les quêtes de l'événement d'Halouine"],
  "toutes-les-quetes-ile-de-pwak": ["Île de Pwâk", "les quêtes de l'île de Pwâk"],
  "quetes-de-devotion": ["Quêtes de dévotion", "les quêtes de dévotion liées aux Dieux des classes"],
  "quetes-de-temple": ["Quêtes de temple", "les quêtes de temple de chaque classe"],
  "quetes-de-la-source": ["Quêtes de la Source", "les anciennes quêtes de la Source"],
  "quetes-du-dofus-de-la-source": ["Quêtes du Dofus de la Source", "les anciennes quêtes du Dofus de la Source"],
  "quetes-dosavora": ["Quêtes d'Osavora", "les anciennes quêtes d'Osavora"],
};

const LISTING = "/dofus/quetes";

function hub(slug, title) {
  const [zone, what] = HUBS[slug];
  return {
    level: "Tous niveaux",
    prerequisites: [`Aucun prérequis propre : cette page regroupe ${what}. Les niveaux et prérequis sont détaillés sur chaque quête.`],
    launch: `Page de regroupement « ${zone} » : ouvrez la quête voulue depuis la liste des quêtes (${LISTING}) ou depuis le journal de quêtes en jeu.`,
    plan: `Page hub : elle ne correspond pas à une quête jouable unique. Parcourez ${what} dans l'ordre du journal.`,
    important: `« ${title} » est une page de regroupement de l'encyclopédie : le suivi, les étapes et les récompenses se trouvent sur les fiches individuelles.`,
    steps: [
      `Ouvrez le [catalogue des quêtes](${LISTING}) et filtrez par « ${zone} ».`,
      "Ouvrez chaque fiche pour lire ses prérequis, ses étapes et ses récompenses.",
      "Validez les quêtes dans l'ordre indiqué dans le journal de quêtes en jeu (touche L).",
    ],
    reward: "Aucune récompense propre : les récompenses (XP, kamas, objets, succès) sont celles des quêtes regroupées.",
    source: "Matrix",
  };
}

const CLASS_RE = /^qu.te-de-(classe|devotion)/;
function archived(slug, title) {
  const isRuee = /^ruee-sur-/.test(slug);
  const isClass = CLASS_RE.test(slug.replace("quete-de", "quete-de"));
  const kind = isRuee ? "série « Ruée sur… » (chasse à un boss ou à un groupe de monstres)" : isClass ? "quête de classe / de dévotion de l'ancien système" : "ancienne quête";
  const objective = isRuee
    ? `Vaincre ${base(title).replace(/^Ruée sur /i, "")} puis rapporter la preuve de la victoire au PNJ qui proposait la chasse.`
    : isClass
      ? "Suivre le parcours de classe ou de dévotion proposé par le PNJ de votre Dieu."
      : `Terminer « ${title} » en suivant les dialogues du PNJ initial.`;
  return {
    level: "Niveau variable (quête historique)",
    prerequisites: [
      `Quête historique : ${kind} retirée ou remplacée par les systèmes actuels (succès, quêtes de temple, Almanax).`,
      "Non disponible dans le journal de quêtes actuel ni dans les succès : aucun prérequis actif n'est référencé par DofusDB.",
    ],
    launch: "Le PNJ d'origine n'est plus référencé : la quête ne se déclenche plus sur les serveurs actuels.",
    plan: `Exception documentée : « ${title} » fait partie de la catégorie « Anciennes quêtes de Dofus ». Objectif d'origine : ${objective}`,
    important: "Cette quête est conservée pour la mémoire de l'encyclopédie : elle est absente de DofusDB, donc aucune valeur d'XP ou de kamas n'est affichée afin de ne pas inventer de données.",
    steps: [
      objective,
      "Vérifiez dans votre journal de quêtes si elle apparaît encore ; dans le cas contraire elle est définitivement indisponible.",
      `Pour progresser aujourd'hui, consultez le [catalogue des quêtes](${LISTING}) et les succès équivalents.`,
    ],
    reward: "Non référencée (quête retirée du jeu) : aucune récompense active n'est distribuée.",
    source: "Matrix",
  };
}

const rows = ALL_LISTED_QUESTS.map((quest) => ({ quest, ...questCompleteness(quest.slug) })).filter((row) => row.status !== "verified" && !GENERATED_QUEST_DETAILS[row.slug]);
const out = {};
for (const { quest, slug } of rows) {
  out[slug] = HUBS[slug] ? hub(slug, quest.title) : (await fromDofusDb(quest.title)) || archived(slug, quest.title);
}

const sorted = Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(
  new URL("../src/components/tuto-gaming/dofusLegacyQuests.js", import.meta.url),
  `// Généré par scripts/generate-dofus-legacy-quests.mjs. Fiches des pages de regroupement et des anciennes quêtes sans succès DofusDB.\n// Les fiches rédigées à la main ou générées depuis DofusDB restent prioritaires.\nexport const LEGACY_QUEST_DETAILS = ${JSON.stringify(sorted, null, 2)};\n`,
);
console.log(`fiches: ${Object.keys(sorted).length} (DofusDB: ${Object.values(sorted).filter((d) => d.source === "DofusDB").length})`);
