import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { rateLimitByIp } from '../../shared/security.ts';

const MAX_PAGES = 20;
const PAGE_SIZE = 500;
const WEEK_ALL_LIMIT = 500;
const TOP_SIZE = 5;

const dayLabel = (date) =>
  date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', timeZone: 'UTC' });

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
    const daysFromMonday = (now.getUTCDay() + 6) % 7;
    const weekStart = new Date(Date.UTC(
      now.getUTCFullYear(),
      now.getUTCMonth(),
      now.getUTCDate() - daysFromMonday,
    ));
    const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
    const weekEnd = new Date(weekStart.getTime() + 6 * 86_400_000);
    const since = new Date(Math.min(weekStart.getTime(), monthStart.getTime()));

    // Tous les votes enregistrés sur la fiche, depuis le début de la période
    // la plus ancienne nécessaire (semaine ou mois en cours).
    const records = [];
    let cursor;
    for (let pageIndex = 0; pageIndex < MAX_PAGES; pageIndex += 1) {
      const page = await base44.asServiceRole.entities.ServerVote.filter(
        { server_ad_id: serverId, last_voted_at: { $gte: since.toISOString() } },
        { limit: PAGE_SIZE, sort: '-last_voted_at', ...(cursor ? { cursor } : {}) },
      );
      const items = page?.items || (Array.isArray(page) ? page : []);
      records.push(...items);
      if (!page?.has_more || !page?.next_cursor) break;
      cursor = page.next_cursor;
    }

    const aggregate = (startMs) => {
      const voters = new Map();
      for (const vote of records) {
        const at = new Date(vote.last_voted_at || vote.created_date || 0).getTime();
        if (!at || at < startMs) continue;

        const pseudo = String(vote.voter_pseudo || '').trim();
        const email = String(vote.user_email || '').trim().toLowerCase();
        const ip = String(vote.ip_address || '').trim();
        // Regroupement strict par pseudo saisi au moment du vote : un même
        // compte qui vote sous deux pseudos apparaît deux fois. Les votes
        // sans pseudo restent distingués par compte / IP.
        const key = pseudo
          ? `pseudo:${pseudo}`
          : email
            ? `email:${email}`
            : ip && ip !== 'unknown'
              ? `ip:${ip}`
              : 'anonymous';

        const current = voters.get(key) || {
          key,
          email,
          name: pseudo || 'Anonyme',
          avatar_url: null,
          votes: 0,
          lastAt: 0,
        };
        current.votes += 1;
        if (at >= current.lastAt) {
          current.lastAt = at;
          if (email) current.email = email;
          if (pseudo) current.name = pseudo;
        }
        voters.set(key, current);
      }

      return [...voters.values()].sort(
        (a, b) => b.votes - a.votes || a.name.localeCompare(b.name, 'fr'),
      );
    };

    const weekRows = aggregate(weekStart.getTime());
    const monthRows = aggregate(monthStart.getTime());

    // Avatars publics des votants identifiés (jamais l'email ni l'IP).
    // L'entité User n'accepte pas $in : on interroge uniquement le top affiché.
    const avatarTargets = [...weekRows.slice(0, TOP_SIZE), ...monthRows.slice(0, TOP_SIZE)];
    const emails = [...new Set(avatarTargets.map((row) => row.email).filter(Boolean))];
    if (emails.length > 0) {
      const usersByEmail = new Map();
      for (let index = 0; index < emails.length; index += 6) {
        const batch = emails.slice(index, index + 6);
        const results = await Promise.allSettled(
          batch.map((email) =>
            base44.asServiceRole.entities.User.filter({ email }, null, 1).catch(() => null),
          ),
        );
        for (const result of results) {
          if (result.status !== 'fulfilled' || !result.value) continue;
          const page = result.value;
          const user = (page?.items || (Array.isArray(page) ? page : []))[0];
          if (user?.email) {
            usersByEmail.set(String(user.email).toLowerCase(), user);
          }
        }
      }
      for (const row of [...weekRows, ...monthRows]) {
        if (!row.email) continue;
        const user = usersByEmail.get(row.email);
        row.avatar_url = user && !user.is_private ? user.avatar_url || null : null;
      }
    }

    const toPublicRow = (row, index) => ({
      rank: index + 1,
      name: row.name || 'Anonyme',
      avatar_url: row.avatar_url || null,
      votes: row.votes,
    });

    const monthRaw = monthStart.toLocaleDateString('fr-FR', {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    });
    const monthLabel = monthRaw.charAt(0).toUpperCase() + monthRaw.slice(1);

    return Response.json({
      week: {
        rows: weekRows.slice(0, TOP_SIZE).map(toPublicRow),
        label: `Semaine du ${dayLabel(weekStart)} au ${dayLabel(weekEnd)}`,
        start: weekStart.toISOString(),
      },
      month: {
        rows: monthRows.slice(0, TOP_SIZE).map(toPublicRow),
        label: monthLabel,
        start: monthStart.toISOString(),
      },
      week_all: weekRows.slice(0, WEEK_ALL_LIMIT).map(toPublicRow),
      week_total: weekRows.length,
      month_total: monthRows.length,
      generated_at: now.toISOString(),
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}