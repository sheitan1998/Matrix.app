import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { rateLimitByIp } from '../../shared/security.ts';
import { parisPeriodBounds } from '../../shared/votePeriods.ts';
import { buildVoteLeaderboard } from '../../shared/voteLeaderboard.ts';

const MAX_PAGES = 60;
const PAGE_SIZE = 500;

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));
    const serverId = String(body?.serverId || '').trim();

    if (!serverId || serverId.length > 128) {
      return Response.json({ error: 'Missing serverId' }, { status: 400 });
    }
    if (!rateLimitByIp(req, 'serverVoteLeaderboard', 90, 60_000)) {
      return Response.json({ error: 'Too many requests' }, { status: 429 });
    }

    const now = new Date();
    const bounds = parisPeriodBounds(now);

    // Une seule source : les votes réellement enregistrés sur la fiche.
    // La semaine étant intersectée avec le mois, la requête du mois suffit.
    const records = [];
    let cursor;
    for (let pageIndex = 0; pageIndex < MAX_PAGES; pageIndex += 1) {
      const page = await base44.asServiceRole.entities.ServerVote.filter(
        {
          server_ad_id: serverId,
          last_voted_at: { $gte: bounds.monthStartIso, $lt: bounds.monthEndIso },
        },
        { limit: PAGE_SIZE, sort: '-last_voted_at', ...(cursor ? { cursor } : {}) },
      );
      const items = page?.items || (Array.isArray(page) ? page : []);
      records.push(...items);
      if (!page?.has_more || !page?.next_cursor) break;
      cursor = page.next_cursor;
    }

    const payload = await buildVoteLeaderboard({ base44, records, bounds, now });
    return Response.json(payload);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}