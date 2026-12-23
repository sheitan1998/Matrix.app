const PAGE_SIZE = 500;
const MAX_PAGES = 200;

/**
 * Compte les votes d'une fiche : total historique complet et votes du mois
 * courant, sur la même source que les classements.
 */
export async function countVotesForTarget({
  base44,
  entityName,
  targetField,
  targetId,
  monthStartIso,
  monthEndIso,
}: {
  base44: any;
  entityName: string;
  targetField: string;
  targetId: string;
  monthStartIso: string;
  monthEndIso: string;
}) {
  const entity = base44.asServiceRole.entities[entityName];
  const startMs = new Date(monthStartIso).getTime();
  const endMs = new Date(monthEndIso).getTime();
  let total = 0;
  let month = 0;
  let cursor: string | undefined;

  for (let pageIndex = 0; pageIndex < MAX_PAGES; pageIndex += 1) {
    const page = await entity.filter(
      { [targetField]: targetId },
      { limit: PAGE_SIZE, sort: '-created_date', ...(cursor ? { cursor } : {}) },
    );
    const items = page?.items || (Array.isArray(page) ? page : []);
    total += items.length;
    for (const vote of items) {
      const at = new Date(vote.last_voted_at || vote.created_date || 0).getTime();
      if (at >= startMs && at < endMs) month += 1;
    }
    if (!page?.has_more || !page?.next_cursor) break;
    cursor = page.next_cursor;
  }

  return { total, month };
}