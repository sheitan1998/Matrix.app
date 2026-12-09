import {
  applyChannelAccess,
  applyRole,
  resolveGuildResources,
  sendTierNotification,
} from './discordTiers.ts';

// Paliers Best Serveur / Best Creator.
// Les votes de la quinzaine sont lus dans l'historique des votes : les compteurs
// affiches sur les annonces (votes / votes_month) ne sont jamais modifies ici.

export const TIER_GUILD_ID = '1537180085600133232';
export const SITE_URL = 'https://matrix-hub.app';
export const TIER_THRESHOLDS = { referenced: 5, notify: 10, active: 15 };

export const TIER_ROLE_NAMES = {
  server_referenced: 'Serveur Référencé',
  server_active: 'Serveur Actif',
  creator_referenced: 'Creator Référencé',
  creator_active: 'Créateur Actif',
};

export const TIER_CHANNEL_NAMES = {
  server_referenced: 'serveur-reference',
  server_active: 'serveur-actif',
  creator_referenced: 'createur-reference',
  creator_active: 'createur-actif',
  notifications: 'palier-notifications',
};

const CONFIG_KEY = 'matrix';

const firstOf = (page: any) => (page?.items || (Array.isArray(page) ? page : []))[0] || null;

/** Quinzaine en cours : du 1er au 14, puis du 15 a la fin du mois (UTC). */
export function tierCycle(date = new Date()) {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth();
  const day = date.getUTCDate();
  const startDay = day >= 15 ? 15 : 1;
  const start = new Date(Date.UTC(year, month, startDay));
  const end = startDay === 1
    ? new Date(Date.UTC(year, month, 15))
    : new Date(Date.UTC(year, month + 1, 1));
  const key = `${year}-${String(month + 1).padStart(2, '0')}-${startDay === 1 ? 'A' : 'B'}`;
  return { key, start, end, startIso: start.toISOString() };
}

/** Nombre de votes enregistres pour une fiche depuis le debut de la quinzaine. */
export async function countCycleVotes(base44: any, targetType: string, targetId: string, startIso: string) {
  const entity = targetType === 'server'
    ? base44.asServiceRole.entities.ServerVote
    : base44.asServiceRole.entities.CreatorVote;
  const field = targetType === 'server' ? 'server_ad_id' : 'creator_id';
  return await entity.count({ [field]: targetId, last_voted_at: { $gte: startIso } });
}

async function allPages(base44: any, entityName: string, query: any = {}, sort = '-created_date') {
  const entity = base44.asServiceRole.entities[entityName];
  const out: any[] = [];
  let cursor: string | undefined;
  for (let index = 0; index < 40; index += 1) {
    const page = await entity.filter(query, { limit: 500, sort, ...(cursor ? { cursor } : {}) });
    const items = page?.items || (Array.isArray(page) ? page : []);
    out.push(...items);
    if (!page?.has_more || !page?.next_cursor) break;
    cursor = page.next_cursor;
  }
  return out;
}

async function loadConfig(base44: any) {
  const page = await base44.asServiceRole.entities.DirectoryTierConfig.filter(
    { key: CONFIG_KEY },
    { limit: 1 },
  );
  const existing = firstOf(page);
  if (existing) return existing;
  return await base44.asServiceRole.entities.DirectoryTierConfig.create({
    key: CONFIG_KEY,
    guild_id: TIER_GUILD_ID,
    enabled: true,
    roles: {},
    channels: {},
    role_assignable: {},
  });
}

async function saveConfig(base44: any, config: any, patch: any) {
  if (!config?.id) return null;
  return await base44.asServiceRole.entities.DirectoryTierConfig.update(config.id, {
    ...patch,
    updated_at: new Date().toISOString(),
  });
}

async function ensureResources(base44: any, botToken: string, config: any, force = false) {
  const roleKeys = Object.keys(TIER_ROLE_NAMES);
  const channelKeys = Object.keys(TIER_CHANNEL_NAMES);
  const complete = roleKeys.every((key) => config?.roles?.[key])
    && channelKeys.every((key) => config?.channels?.[key])
    && config?.role_assignable
    && roleKeys.every((key) => config.role_assignable[key]);

  if (!force && complete) {
    return {
      guildId: config.guild_id || TIER_GUILD_ID,
      roles: config.roles,
      roleMeta: config.role_assignable,
      channels: config.channels,
      errors: [],
    };
  }

  const resolved = await resolveGuildResources({
    token: botToken,
    guildId: config?.guild_id || TIER_GUILD_ID,
    storedRoles: config?.roles || {},
    storedChannels: config?.channels || {},
    roleNames: TIER_ROLE_NAMES,
    channelNames: TIER_CHANNEL_NAMES,
    createMissing: true,
  });
  if (resolved.error) throw new Error(resolved.error);

  await saveConfig(base44, config, {
    guild_id: resolved.guildId,
    roles: resolved.roles,
    channels: resolved.channels,
    role_assignable: resolved.roleMeta,
    last_error: (resolved.errors || []).join(', ').slice(0, 500),
  });
  return resolved;
}

async function findDiscordLink(base44: any, email: string) {
  if (!email) return null;
  const page = await base44.asServiceRole.entities.AccountLink.filter(
    { platform: 'discord', user_email: email },
    { limit: 1 },
  );
  return firstOf(page);
}

async function loadDiscordLinks(base44: any) {
  const rows = await allPages(base44, 'AccountLink', { platform: 'discord' });
  return new Map(
    rows
      .filter((row: any) => row?.user_email && row?.external_id)
      .map((row: any) => [row.user_email, String(row.external_id)]),
  );
}

async function voteMapOrNull(base44: any, entityName: string, field: string, startIso: string) {
  try {
    const res = await base44.asServiceRole.entities[entityName].aggregate({
      query: { last_voted_at: { $gte: startIso } },
      groupBy: field,
    });
    // Un agregat tronque ne permet pas de conclure : on repasse en comptage fiche par fiche.
    if (res?.truncated) return null;
    return new Map((res?.rows || []).map((row: any) => [row[field], Number(row.count) || 0]));
  } catch {
    return null;
  }
}

async function applyTargetState({
  base44,
  botToken,
  targetType,
  targetId,
  cycle,
  config,
  resources,
  record,
  ownerEmail,
  discordId,
  votes,
  existing,
  previous,
}: any) {
  const stateEntity = base44.asServiceRole.entities.DirectoryTierState;
  const stateKey = `${targetType}:${targetId}:${cycle.key}`;

  let current = existing;
  if (current === undefined) {
    current = firstOf(await stateEntity.filter({ key: stateKey }, { limit: 1 }));
  }
  let previousState = previous;
  if (previousState === undefined) {
    previousState = current
      ? null
      : firstOf(await stateEntity.filter(
          { target_type: targetType, target_id: targetId },
          { sort: '-synced_at', limit: 1 },
        ));
  }

  const referenced = votes >= TIER_THRESHOLDS.referenced;
  const active = votes >= TIER_THRESHOLDS.active;
  const shouldNotify = votes >= TIER_THRESHOLDS.notify;
  const errors: string[] = [];

  const roleRef = resources.roles?.[`${targetType}_referenced`] || '';
  const roleAct = resources.roles?.[`${targetType}_active`] || '';
  const channelRef = resources.channels?.[`${targetType}_referenced`] || '';
  const channelAct = resources.channels?.[`${targetType}_active`] || '';

  const hadAccess = !!(previousState?.referenced || previousState?.active || current?.referenced || current?.active);
  const alreadySynced = !!current
    && current.discord_id === (discordId || '')
    && !!current.referenced === referenced
    && !!current.active === active;

  if ((referenced || active) && !discordId) errors.push('discord_not_linked');

  // Compte Discord remplace ou delie : l'ancien identifiant perd ses acces.
  const previousDiscordId = current?.discord_id || previousState?.discord_id || '';
  if (previousDiscordId && previousDiscordId !== (discordId || '')) {
    const oldId = previousDiscordId;
    errors.push(await applyRole(botToken, resources.guildId, oldId, roleRef, false));
    errors.push(await applyRole(botToken, resources.guildId, oldId, roleAct, false));
    errors.push(await applyChannelAccess(botToken, channelRef, oldId, false));
    errors.push(await applyChannelAccess(botToken, channelAct, oldId, false));
  }

  if (discordId && !alreadySynced && (referenced || active || hadAccess || !!current)) {
    const refMeta = resources.roleMeta?.[`${targetType}_referenced`] || {};
    const actMeta = resources.roleMeta?.[`${targetType}_active`] || {};

    if (referenced && refMeta.assignable === false) errors.push('role_hierarchy_referenced');
    else errors.push(await applyRole(botToken, resources.guildId, discordId, roleRef, referenced));

    if (active && actMeta.assignable === false) errors.push('role_hierarchy_active');
    else errors.push(await applyRole(botToken, resources.guildId, discordId, roleAct, active));

    errors.push(await applyChannelAccess(botToken, channelRef, discordId, referenced));
    errors.push(await applyChannelAccess(botToken, channelAct, discordId, active));
  }

  let notified = !!current?.notified;
  if (shouldNotify && !notified) {
    const channelId = resources.channels?.notifications || '';
    const title = targetType === 'server' ? (record.title || 'Serveur') : (record.name || 'Créateur');
    const slug = record.slug || record.id;
    const url = targetType === 'server'
      ? `${SITE_URL}/servers/${slug}`
      : `${SITE_URL}/createur/${slug}`;
    const error = await sendTierNotification(botToken, channelId, { title, targetType, votes, url });
    if (error) errors.push(error);
    else notified = true;
  }

  const data = {
    key: stateKey,
    target_type: targetType,
    target_id: targetId,
    cycle_key: cycle.key,
    votes,
    discord_id: discordId || '',
    referenced,
    active,
    notified,
    roles: { referenced: roleRef, active: roleAct },
    channels: { referenced: channelRef, active: channelAct },
    last_error: errors.filter(Boolean).join(', ').slice(0, 500),
    synced_at: new Date().toISOString(),
  };

  if (current?.id) await stateEntity.update(current.id, data);
  else await stateEntity.create(data);

  return {
    targetType,
    targetId,
    ownerEmail,
    votes,
    referenced,
    active,
    notified,
    errors: errors.filter(Boolean),
  };
}

/** Evalue une seule fiche (appele apres un vote qui franchit un seuil). */
export async function evaluateSingleTarget({
  base44,
  botToken,
  targetType,
  targetId,
  votes,
}: any) {
  const cycle = tierCycle();
  const config = await loadConfig(base44);
  if (config?.enabled === false) return { skipped: 'disabled', cycle: cycle.key };
  const resources = await ensureResources(base44, botToken, config, false);

  const entity = targetType === 'server'
    ? base44.asServiceRole.entities.ServerAd
    : base44.asServiceRole.entities.CreatorChannel;
  const record = await entity.get(targetId);
  if (!record) return { skipped: 'not_found', cycle: cycle.key };

  const ownerEmail = targetType === 'server' ? record.author_email : record.owner_email;
  const link = await findDiscordLink(base44, ownerEmail);
  const count = typeof votes === 'number'
    ? votes
    : await countCycleVotes(base44, targetType, targetId, cycle.startIso);

  return await applyTargetState({
    base44,
    botToken,
    targetType,
    targetId,
    cycle,
    config,
    resources,
    record,
    ownerEmail,
    discordId: link?.external_id || '',
    votes: count,
  });
}

/** Evalue toutes les fiches : appele le 1er et le 15 pour attribuer ou revoquer les acces. */
export async function evaluateAllTargets({ base44, botToken, force = true }: any) {
  const cycle = tierCycle();
  const config = await loadConfig(base44);
  if (config?.enabled === false) return { skipped: 'disabled', cycle: cycle.key };

  const resources = await ensureResources(base44, botToken, config, force);
  const links = await loadDiscordLinks(base44);
  const states = await allPages(base44, 'DirectoryTierState', {}, '-synced_at');

  const currentByKey = new Map(
    states.filter((state: any) => state?.cycle_key === cycle.key).map((state: any) => [state.key, state]),
  );
  const previousByTarget = new Map<string, any>();
  for (const state of states) {
    const key = `${state?.target_type}:${state?.target_id}`;
    if (!previousByTarget.has(key)) previousByTarget.set(key, state);
  }

  const [servers, creators] = await Promise.all([
    allPages(base44, 'ServerAd', { type: 'server' }),
    allPages(base44, 'CreatorChannel'),
  ]);

  const serverVotes = await voteMapOrNull(base44, 'ServerVote', 'server_ad_id', cycle.startIso);
  const creatorVotes = await voteMapOrNull(base44, 'CreatorVote', 'creator_id', cycle.startIso);

  const results: any[] = [];

  for (const record of servers) {
    let votes = serverVotes ? (serverVotes.get(record.id) || 0) : null;
    if (votes === null) {
      try {
        votes = await countCycleVotes(base44, 'server', record.id, cycle.startIso);
      } catch {
        results.push({ targetType: 'server', targetId: record.id, error: 'count_failed' });
        continue;
      }
    }
    results.push(await applyTargetState({
      base44,
      botToken,
      targetType: 'server',
      targetId: record.id,
      cycle,
      config,
      resources,
      record,
      ownerEmail: record.author_email,
      discordId: links.get(record.author_email) || '',
      votes,
      existing: currentByKey.get(`server:${record.id}:${cycle.key}`) || null,
      previous: previousByTarget.get(`server:${record.id}`) || null,
    }));
  }

  for (const record of creators) {
    let votes = creatorVotes ? (creatorVotes.get(record.id) || 0) : null;
    if (votes === null) {
      try {
        votes = await countCycleVotes(base44, 'creator', record.id, cycle.startIso);
      } catch {
        results.push({ targetType: 'creator', targetId: record.id, error: 'count_failed' });
        continue;
      }
    }
    results.push(await applyTargetState({
      base44,
      botToken,
      targetType: 'creator',
      targetId: record.id,
      cycle,
      config,
      resources,
      record,
      ownerEmail: record.owner_email,
      discordId: links.get(record.owner_email) || '',
      votes,
      existing: currentByKey.get(`creator:${record.id}:${cycle.key}`) || null,
      previous: previousByTarget.get(`creator:${record.id}`) || null,
    }));
  }

  return {
    cycle: cycle.key,
    guildId: resources.guildId,
    servers: servers.length,
    creators: creators.length,
    resourceErrors: resources.errors || [],
    errors: results.filter((result) => result?.errors?.length).length,
    results: results.slice(0, 30),
  };
}