import { BEGINNER_QUESTS } from "./dofusBeginnerQuests.js";
import { QUEST_DETAILS } from "./dofusQuestDetails.js";

const filled = (value) => (Array.isArray(value) ? value.length > 0 : Boolean(String(value || "").trim()));

// Champs attendus pour une fiche "verified" : prérequis, étapes et récompenses.
export const QUEST_REQUIRED_FIELDS = ["prerequisites", "steps", "reward"];

export function questCompleteness(slug, { beginner = BEGINNER_QUESTS, legacy = QUEST_DETAILS } = {}) {
  const details = beginner[slug] || null;
  const fallback = legacy[slug] || null;
  const source = details || fallback || {};
  const missing = QUEST_REQUIRED_FIELDS.filter((field) => !filled(source[field]));
  let status = "draft";
  if (details && !missing.length) status = "verified";
  return { slug, status, missing, hasDetails: Boolean(details), hasLegacy: Boolean(fallback) };
}
