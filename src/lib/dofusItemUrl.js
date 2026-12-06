/** URL canonique d'une fiche objet Dofus : /dofus/items/:slug-:id */
export const dofusItemPath = (item) => {
  const id = Number(item?.id);
  const slug = String(item?.slug || "").trim();
  if (!Number.isSafeInteger(id) || id <= 0 || !slug) return null;
  return `/dofus/items/${slug}-${id}`;
};

/** Extrait l'ID depuis « coiffe-du-bouftou-2411 » ou « 2411 ». */
export function parseDofusItemId(value) {
  const match = String(value || "").match(/(?:^|-)(\d+)$/);
  if (!match) return 0;
  const id = Number(match[1]);
  return Number.isSafeInteger(id) && id > 0 ? id : 0;
}