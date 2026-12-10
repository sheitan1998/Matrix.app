import {
  applyRole,
  resolveGuildResources,
  sendTierEmbed,
} from './discordTiers.ts';

// Paliers Best Serveur / Best Creator.
// Les votes de la quinzaine sont lus dans l'historique des votes : les compteurs
// affiches sur les annonces (votes / votes_month) ne sont jamais modifies ici.
// Aucun salon Discord n'est cree, supprime ou modifie : seuls les roles sont
// attribues ou retires, et les embeds sont publies par identifiant de salon.

export const TIER_GUILD_ID = '1537180085600133232';
export const SITE_URL = 'https://matrix-hub.app';
export const TIER_THRESHOLDS = { referenced: 5, notify: 10, active: 15 };
export const RECENT_VOTE_WINDOW_MS = 2 * 60 * 60 * 1000;

export const TIER_ROLE_NAMES = {
  server_referenced: 'Serveur Référencé',
  server_active: 'Serveur Actif',
  creator_referenced: 'Creator Référencé',
  creator_active: 'Créateur Actif',
};

// Salons Discord cibles, uniquement par identifiant numerique.
// Les noms d'affichage (majuscules, tirets) ne servent jamais au ciblage.
export const SERVER_CATEGORY_CHANNELS: Record<string, string> = {
  discord: '1580226731011342418',
  communautaire: '1580226731011342418',
  gta: '1580227907811287232',
  fortnite: '1580228498910609448',
  minecraft: '1580228639038120106',
  'rocket league': '1580229097903358124',
  'farming simulator': '1580229184276537434',
  'farming simulateur': '1580229184276537434',
  'farming simulator 22': '1580229184276537434',
  'farming simulator 25': '1580229184276537434',
  'farming simulateur 25': '1580229184276537434',
  roblox: '1580229405114892432',
  palworld: '1580229651975118878',
  '7 days to die': '1580532889848651787',
  '7days to die': '1580532889848651787',
  'league of legends': '1580533044610338846',
  'league of legend': '1580533044610338846',
  'brawl stars': '1580533153074913290',
  nexus: '1580533847739858975',
};
export const SERVER_FALLBACK_CHANNEL = '1580226731011342418';
export const SERVER_ACTIVE_CHANNEL = '1580237507155730574';

export const CREATOR_PLATFORM_CHANNELS: Record<string, string> = {
  youtube: '1580229943839686857',
  twitch: '1580231482603995166',
  tiktok: '1580231734211903570',
  'tik tok': '1580231734211903570',
  snapchat: '1580231896120426639',
  snachat: '1580231896120426639',
  instagram: '1580232086487433406',
};
export const CREATOR_ACTIVE_CHANNEL = '1580237940133732472';

const PLATFORM_LABELS: Record<string, string> = {
  youtube: 'YouTube',
  twitch: 'Twitch',
  tiktok: 'TikTok',
  instagram: 'Instagram',
  snapchat: 'Snapchat',
};

const normalizeChannelKey = (value: any) => String(value || '')
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[-_]+/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

/** Salon serveur : categorie principale de la fiche, repli sur le salon Discord. */
export function serverChannelFor(record: any) {
  const candidates = [
    record?.category_slug,
    ...(Array.isArray(record?.category_slugs) ? record.category_slugs : []),
    record?.category,
    ...(Array.isArray(record?.categories) ? record.categories : []),
  ].filter(Boolean);
  for (const candidate of candidates) {
    const key = normalizeChannelKey(candidate);
    if (!key) continue;
    if (SERVER_CATEGORY_CHANNELS[key]) return SERVER_CATEGORY_CHANNELS[key];
    if (key.startsWith('gta')) return SERVER_CATEGORY_CHANNELS.gta;
    if (key.startsWith('farming')) return SERVER_CATEGORY_CHANNELS['farming simulator'];
    if (key === '7days to die' || key === '7dtd') return SERVER_CATEGORY_CHANNELS['7 days to die'];
    if (key === 'league of legend' || key === 'lol') return SERVER_CATEGORY_CHANNELS['league of legends'];
  }
  return SERVER_FALLBACK_CHANNEL;
}

/** Salon createur : plateforme de la fiche. */
export function creatorChannelFor(record: any) {
  const key = normalizeChannelKey(record?.platform);
  return CREATOR_PLATFORM_CHANNELS[key] || '';
}

export function targetChannelFor(record: any, targetType: string) {
  return targetType === 'server' ? serverChannelFor(record) : creatorChannelFor(record);
}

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
  const complete = roleKeys.every((key) => config?.roles?.[key])
    && config?.role_assignable
    && roleKeys.every((key) => config.role_assignable[key]);

  if (!force && complete) {
    return {
      guildId: config.guild_id || TIER_GUILD_ID,
      roles: config.roles,
      roleMeta: config.role_assignable,
      channels: config.channels || {},
      errors: [],
    };
  }

  // Seuls les roles sont resolus ; les salons sont cibles par identifiant
  // numerique dans SERVER_CATEGORY_CHANNELS / CREATOR_PLATFORM_CHANNELS.
  const resolved = await resolveGuildResources({
    token: botToken,
    guildId: config?.guild_id || TIER_GUILD_ID,
    storedRoles: config?.roles || {},
    roleNames: TIER_ROLE_NAMES,
    channelNames: {},
    createMissing: false,
  });
  if (resolved.error) throw new Error(resolved.error);

  await saveConfig(base44, config, {
    guild_id: resolved.guildId,
    roles: resolved.roles,
    channels: config?.channels || {},
    role_assignable: resolved.roleMeta,
    last_error: (resolved.errors || []).join(', ').slice(0, 500),
  });
  return {
    ...resolved,
    channels: config?.channels || {},
  };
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

/**
 * Met a jour l'etat d'une fiche.
 * mode = grant  : attribue les roles atteints, ne retire jamais de role, publie les embeds.
 * mode = revoke : retire les roles non atteints et remet a zero les drapeaux de la quinzaine.
 * mode = full   : synchronisation complete manuelle (attribution, retrait et publications).
 * Dans tous les cas, aucun salon Discord n'est cree, supprime ou modifie.
 */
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
  mode = 'full',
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
  const tier10 = Math.floor(votes / TIER_THRESHOLDS.notify);
  const tier15 = Math.floor(votes / TIER_THRESHOLDS.active);
  const errors: string[] = [];

  const roleRef = resources.roles?.[`${targetType}_referenced`] || '';
  const roleAct = resources.roles?.[`${targetType}_active`] || '';
  const categoryChannel = targetChannelFor(record, targetType);
  const activeChannel = targetType === 'server' ? SERVER_ACTIVE_CHANNEL : CREATOR_ACTIVE_CHANNEL;

  // Derniers paliers deja traites pour cette quinzaine. L'ancien drapeau
  // "notified" vaut au moins le palier 10 pour les etats crees avant la
  // separation des paliers 10 et 15.
  let lastTier10 = Number(current?.last_tier10) || (current?.notified ? 1 : 0);
  let lastTier15 = Number(current?.last_tier15) || 0;
  let publishedReferenced = !!current?.published_referenced;

  const alreadySynced = !!current
    && current.discord_id === (discordId || '')
    && !!current.referenced === referenced
    && !!current.active === active;

  if (mode !== 'revoke' && (referenced || active) && !discordId) {
    errors.push('discord_not_linked');
  }

  if (mode === 'revoke') {
    // Retrait uniquement : les roles des identifiants Discord connus sont
    // retires lorsque le seuil de la nouvelle quinzaine n'est pas atteint.
    // Les drapeaux de la nouvelle periode sont remis a zero.
    lastTier10 = 0;
    lastTier15 = 0;
    publishedReferenced = false;
    const ids = new Set<string>();
    if (current?.discord_id) ids.add(String(current.discord_id));
    if (previousState?.discord_id) ids.add(String(previousState.discord_id));
    if (discordId) ids.add(String(discordId));
    for (const id of ids) {
      if (!referenced && roleRef) errors.push(await applyRole(botToken, resources.guildId, id, roleRef, false));
      if (!active && roleAct) errors.push(await applyRole(botToken, resources.guildId, id, roleAct, false));
    }
  } else if (mode === 'grant') {
    // Attribution uniquement : cette verification ne retire jamais de role.
    // Le PUT est idempotent : il garantit que le role est bien present, meme
    // si une attribution precedente avait echoue.
    if (discordId && (referenced || active)) {
      const refMeta = resources.roleMeta?.[`${targetType}_referenced`] || {};
      const actMeta = resources.roleMeta?.[`${targetType}_active`] || {};

      if (referenced) {
        if (refMeta.assignable === false) errors.push('role_hierarchy_referenced');
        else if (roleRef) errors.push(await applyRole(botToken, resources.guildId, discordId, roleRef, true));
      }
      if (active) {
        if (actMeta.assignable === false) errors.push('role_hierarchy_active');
        else if (roleAct) errors.push(await applyRole(botToken, resources.guildId, discordId, roleAct, true));
      }
    }
  } else {
    // Synchronisation complete manuelle (admin) : attribution et retrait.
    const hadAccess = !!(previousState?.referenced || previousState?.active || current?.referenced || current?.active);
    const previousDiscordId = current?.discord_id || previousState?.discord_id || '';
    if (previousDiscordId && previousDiscordId !== (discordId || '')) {
      const oldId = previousDiscordId;
      if (roleRef) errors.push(await applyRole(botToken, resources.guildId, oldId, roleRef, false));
      if (roleAct) errors.push(await applyRole(botToken, resources.guildId, oldId, roleAct, false));
    }

    if (discordId && !alreadySynced && (referenced || active || hadAccess || !!current)) {
      const refMeta = resources.roleMeta?.[`${targetType}_referenced`] || {};
      const actMeta = resources.roleMeta?.[`${targetType}_active`] || {};

      if (referenced && refMeta.assignable === false) errors.push('role_hierarchy_referenced');
      else if (roleRef) errors.push(await applyRole(botToken, resources.guildId, discordId, roleRef, referenced));

      if (active && actMeta.assignable === false) errors.push('role_hierarchy_active');
      else if (roleAct) errors.push(await applyRole(botToken, resources.guildId, discordId, roleAct, active));
    }
  }

  if (mode !== 'revoke') {
    const title = targetType === 'server' ? (record.title || 'Serveur') : (record.name || 'Créateur');
    const category = targetType === 'server'
      ? (record.category || (Array.isArray(record.categories) ? record.categories[0] : '') || 'Serveur')
      : (PLATFORM_LABELS[record.platform] || record.platform || 'Créateur');
    const shortDescription = String(record.description || '').replace(/\s+/g, ' ').trim().slice(0, 280)
      || (targetType === 'server' ? 'Découvrez ce serveur sur MATRIX.' : 'Découvrez ce créateur sur MATRIX.');
    const slug = record.slug || record.id;
    const url = targetType === 'server'
      ? `${SITE_URL}/servers/${slug}`
      : `${SITE_URL}/createur/${slug}`;
    const thumbnail = record.profile_image || record.avatar_url || record.cover_image || record.banner_url || '';
    // Lien principal de la fiche : Discord pour un serveur, chaine pour un createur.
    // Ajoute a l'embed seulement s'il existe, comme le lien du site web.
    const primaryLink = targetType === 'server'
      ? (record.discord_link || '')
      : (record.channel_url || '');
    const websiteLink = targetType === 'server' ? (record.website_url || '') : '';
    const embedBase = { title, category, description: shortDescription, url, thumbnail, targetType, primaryLink, websiteLink };

    // 5 votes : embed de presentation une seule fois par quinzaine.
    if (referenced && !publishedReferenced) {
      const error = await sendTierEmbed(botToken, categoryChannel, { ...embedBase, kind: 'referenced', votes });
      if (error) errors.push(error);
      else publishedReferenced = true;
    }

    // 10, 20, 30... votes : une mise en avant par nouveau palier de 10.
    if (tier10 > lastTier10) {
      for (let tier = lastTier10 + 1; tier <= tier10; tier += 1) {
        const error = await sendTierEmbed(botToken, categoryChannel, {
          ...embedBase,
          kind: 'milestone',
          title: `🔥 ${title} · palier ${tier * 10} votes`,
          votes: tier * 10,
        });
        if (error) { errors.push(error); break; }
        lastTier10 = tier;
      }
    }

    // 15, 30, 45... votes : embed de la fiche dans le salon actif.
    if (tier15 > lastTier15) {
      for (let tier = lastTier15 + 1; tier <= tier15; tier += 1) {
        const error = await sendTierEmbed(botToken, activeChannel, {
          ...embedBase,
          kind: 'active',
          title: `⚡ ${title} · palier ${tier * 15} votes`,
          votes: tier * 15,
        });
        if (error) { errors.push(error); break; }
        lastTier15 = tier;
      }
    }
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
    notified: lastTier10 > 0,
    published_referenced: publishedReferenced,
    last_tier10: lastTier10,
    last_tier15: lastTier15,
    roles: { referenced: roleRef, active: roleAct },
    channels: { referenced: categoryChannel, active: activeChannel, notifications: categoryChannel },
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
    notified: lastTier10 > 0,
    publishedReferenced,
    lastTier10,
    lastTier15,
    errors: errors.filter(Boolean),
  };
}

/** Evalue une seule fiche (apres une liaison Discord ou un vote). Attribution et publications uniquement. */
export async function evaluateSingleTarget({
  base44,
  botToken,
  targetType,
  targetId,
  votes,
  mode = 'grant',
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
    mode,
  });
}

/** Evalue toutes les fiches : le 1er et le 15 (mode revoke) ou manuellement (mode full). */
export async function evaluateAllTargets({ base44, botToken, force = true, mode = 'full' }: any) {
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
      mode,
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
      mode,
    }));
  }

  return {
    cycle: cycle.key,
    mode,
    guildId: resources.guildId,
    servers: servers.length,
    creators: creators.length,
    resourceErrors: resources.errors || [],
    errors: results.filter((result) => result?.errors?.length).length,
    results: results.slice(0, 30),
  };
}

/** Identifiants des fiches ayant recu au moins un vote depuis la date donnee. */
async function recentTargetIds(base44: any, entityName: string, field: string, sinceIso: string) {
  try {
    const res = await base44.asServiceRole.entities[entityName].aggregate({
      query: { last_voted_at: { $gte: sinceIso } },
      groupBy: field,
    });
    if (!res?.truncated) {
      return [...new Set((res?.rows || []).map((row: any) => String(row[field] || '')).filter(Boolean))];
    }
  } catch {
    // Le filtrage pagine prend le relais.
  }
  const rows = await allPages(base44, entityName, { last_voted_at: { $gte: sinceIso } }, '-last_voted_at');
  return [...new Set(rows.map((row: any) => String(row[field] || '')).filter(Boolean))];
}

/**
 * Verification horaire : seules les fiches ayant recu un vote recent sont
 * reevaluees, pour eviter toute consommation inutile de credits d'integration.
 * Attribution des roles, embed 5 votes, paliers de 10 et embeds actifs de 15.
 */
export async function grantRecentTargets({ base44, botToken }: any) {
  const cycle = tierCycle();
  const config = await loadConfig(base44);
  if (config?.enabled === false) return { skipped: 'disabled', cycle: cycle.key };
  const resources = await ensureResources(base44, botToken, config, false);

  const sinceIso = new Date(Math.max(
    Date.now() - RECENT_VOTE_WINDOW_MS,
    cycle.start.getTime(),
  )).toISOString();

  const [serverIds, creatorIds] = await Promise.all([
    recentTargetIds(base44, 'ServerVote', 'server_ad_id', sinceIso),
    recentTargetIds(base44, 'CreatorVote', 'creator_id', sinceIso),
  ]);

  if (!serverIds.length && !creatorIds.length) {
    return { cycle: cycle.key, since: sinceIso, servers: 0, creators: 0, results: [] };
  }

  const [serverRecords, creatorRecords] = await Promise.all([
    serverIds.length
      ? allPages(base44, 'ServerAd', { id: { $in: serverIds }, type: 'server' })
      : [],
    creatorIds.length
      ? allPages(base44, 'CreatorChannel', { id: { $in: creatorIds } })
      : [],
  ]);

  const emails = [...new Set([
    ...serverRecords.map((record: any) => record.author_email).filter(Boolean),
    ...creatorRecords.map((record: any) => record.owner_email).filter(Boolean),
  ])];
  let linkMap = new Map<string, string>();
  if (emails.length) {
    const links = await allPages(base44, 'AccountLink', {
      platform: 'discord',
      user_email: { $in: emails },
    });
    linkMap = new Map(
      links
        .filter((row: any) => row?.user_email && row?.external_id)
        .map((row: any) => [row.user_email, String(row.external_id)]),
    );
  }

  const results: any[] = [];

  for (const record of serverRecords) {
    try {
      const votes = await countCycleVotes(base44, 'server', record.id, cycle.startIso);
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
        discordId: linkMap.get(record.author_email) || '',
        votes,
        mode: 'grant',
      }));
    } catch (error) {
      results.push({
        targetType: 'server',
        targetId: record.id,
        error: error instanceof Error ? error.message : 'grant_failed',
      });
    }
  }

  for (const record of creatorRecords) {
    try {
      const votes = await countCycleVotes(base44, 'creator', record.id, cycle.startIso);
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
        discordId: linkMap.get(record.owner_email) || '',
        votes,
        mode: 'grant',
      }));
    } catch (error) {
      results.push({
        targetType: 'creator',
        targetId: record.id,
        error: error instanceof Error ? error.message : 'grant_failed',
      });
    }
  }

  return {
    cycle: cycle.key,
    since: sinceIso,
    servers: serverRecords.length,
    creators: creatorRecords.length,
    resourceErrors: resources.errors || [],
    errors: results.filter((result) => result?.errors?.length || result?.error).length,
    results: results.slice(0, 30),
  };
}