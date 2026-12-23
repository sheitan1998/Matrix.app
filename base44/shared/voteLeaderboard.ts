const dayLabel = (date: Date) =>
  date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', timeZone: 'Europe/Paris' });

/**
 * Regroupe les votes par pseudo exact. Les votes sans pseudo sont réunis
 * dans une seule entrée « Anonyme » afin que les deux blocs et leurs vues
 * complètes restent cohérents avec les compteurs.
 */
function aggregateVotes(records: any[], startMs: number, endMs: number) {
  const voters = new Map();
  for (const vote of records) {
    const at = new Date(vote.last_voted_at || vote.created_date || 0).getTime();
    if (!at || at < startMs || at >= endMs) continue;

    const pseudo = String(vote.voter_pseudo || '').trim();
    const email = String(vote.user_email || '').trim().toLowerCase();
    const key = pseudo ? `pseudo:${pseudo}` : 'anonymous';

    const current = voters.get(key) || {
      key,
      email: '',
      name: pseudo || 'Anonyme',
      avatar_url: null,
      votes: 0,
      lastAt: 0,
    };
    current.votes += 1;
    if (at >= current.lastAt) {
      current.lastAt = at;
      if (pseudo && email) current.email = email;
      if (pseudo) current.name = pseudo;
    }
    voters.set(key, current);
  }

  return [...voters.values()].sort(
    (a, b) => b.votes - a.votes || a.name.localeCompare(b.name, 'fr'),
  );
}

async function attachPublicAvatars(base44: any, weekRows: any[], monthRows: any[], topSize: number) {
  const avatarTargets = [...weekRows.slice(0, topSize), ...monthRows.slice(0, topSize)];
  const emails = [...new Set(avatarTargets.map((row) => row.email).filter(Boolean))];
  if (emails.length === 0) return;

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

const toPublicRow = (row: any, index: number) => ({
  rank: index + 1,
  name: row.name || 'Anonyme',
  avatar_url: row.avatar_url || null,
  votes: row.votes,
});

export async function buildVoteLeaderboard({
  base44,
  records,
  bounds,
  topSize = 5,
  allLimit = 500,
  now = new Date(),
}: {
  base44: any;
  records: any[];
  bounds: any;
  topSize?: number;
  allLimit?: number;
  now?: Date;
}) {
  const weekRows = aggregateVotes(records, bounds.weekStart.getTime(), bounds.weekEnd.getTime());
  const monthRows = aggregateVotes(records, bounds.monthStart.getTime(), bounds.monthEnd.getTime());

  await attachPublicAvatars(base44, weekRows, monthRows, topSize);

  const weekVotes = weekRows.reduce((sum, row) => sum + row.votes, 0);
  const monthVotes = monthRows.reduce((sum, row) => sum + row.votes, 0);

  const weekLabel = `Semaine du ${dayLabel(bounds.weekStart)} au ${dayLabel(new Date(bounds.weekEnd.getTime() - 86_400_000))}`;
  const monthRaw = bounds.monthStart.toLocaleDateString('fr-FR', {
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Paris',
  });
  const monthLabel = monthRaw.charAt(0).toUpperCase() + monthRaw.slice(1);

  return {
    week: {
      rows: weekRows.slice(0, topSize).map(toPublicRow),
      label: weekLabel,
      start: bounds.weekStartIso,
      votes: weekVotes,
    },
    month: {
      rows: monthRows.slice(0, topSize).map(toPublicRow),
      label: monthLabel,
      start: bounds.monthStartIso,
      votes: monthVotes,
    },
    week_all: weekRows.slice(0, allLimit).map(toPublicRow),
    month_all: monthRows.slice(0, allLimit).map(toPublicRow),
    week_total: weekRows.length,
    month_total: monthRows.length,
    week_votes: weekVotes,
    month_votes: monthVotes,
    generated_at: now.toISOString(),
  };
}