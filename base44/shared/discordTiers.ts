import { DISCORD_API } from './discordApi.ts';

// Appels Discord du bot pour les paliers Best Serveur / Best Creator.
// Aucune action ici ne touche aux annonces ni aux votes : uniquement roles, salons et messages.

const botHeaders = (token: string) => ({
  Authorization: `Bot ${token}`,
  'Content-Type': 'application/json',
});

export async function discordCall(token: string, path: string, init: any = {}) {
  try {
    const res = await fetch(`${DISCORD_API}${path}`, {
      ...init,
      headers: { ...botHeaders(token), ...(init.headers || {}) },
      signal: AbortSignal.timeout(12000),
    });
    const data = res.status === 204 ? null : await res.json().catch(() => null);
    return { ok: res.ok, status: res.status, data };
  } catch (error) {
    return { ok: false, status: 0, data: null, error: error instanceof Error ? error.message : 'discord_unreachable' };
  }
}

/**
 * Resout les roles et salons des paliers dans le serveur Discord.
 * Les elements absents sont crees une seule fois, puis leurs identifiants sont memorises.
 */
export async function resolveGuildResources({
  token,
  guildId,
  storedRoles = {},
  storedChannels = {},
  roleNames,
  channelNames,
  createMissing = true,
}: any) {
  const channelEntries = Object.entries(channelNames || {});
  const rolesRes = await discordCall(token, `/guilds/${guildId}/roles`);
  // Les salons de palier sont cibles par identifiant : inutile de les lire ici.
  const channelsRes = channelEntries.length
    ? await discordCall(token, `/guilds/${guildId}/channels`)
    : { ok: true, status: 200, data: [] };
  if (!rolesRes.ok || !channelsRes.ok) {
    return { error: 'discord_unavailable', status: rolesRes.status || channelsRes.status };
  }

  const roles: any[] = Array.isArray(rolesRes.data) ? rolesRes.data : [];
  const channels: any[] = Array.isArray(channelsRes.data) ? channelsRes.data : [];
  const errors: string[] = [];

  // Le bot ne peut attribuer que les roles places sous son role le plus haut.
  let botTop = -1;
  let botId = '';
  const me = await discordCall(token, '/users/@me');
  if (me.ok && me.data?.id) {
    botId = String(me.data.id);
    const member = await discordCall(token, `/guilds/${guildId}/members/${me.data.id}`);
    if (member.ok) {
      const ids = new Set(member.data?.roles || []);
      botTop = roles
        .filter((role: any) => ids.has(role.id))
        .reduce((max: number, role: any) => Math.max(max, Number(role.position) || 0), -1);
    }
  }

  const rolesOut: Record<string, string> = {};
  const roleMeta: Record<string, any> = {};
  for (const [key, name] of Object.entries(roleNames || {})) {
    let role = storedRoles[key] ? roles.find((item: any) => item.id === storedRoles[key]) : null;
    if (!role) {
      role = roles.find((item: any) => String(item.name || '').trim().toLowerCase() === String(name).trim().toLowerCase());
    }
    if (!role && createMissing) {
      const created = await discordCall(token, `/guilds/${guildId}/roles`, {
        method: 'POST',
        body: JSON.stringify({ name, permissions: '0', color: 0, hoist: false, mentionable: false }),
      });
      if (created.ok) {
        role = created.data;
        roles.push(role);
      } else {
        errors.push(`role_${key}_${created.status}`);
      }
    }
    if (!role) {
      errors.push(`role_missing_${key}`);
      continue;
    }
    rolesOut[key] = role.id;
    roleMeta[key] = {
      id: role.id,
      position: Number(role.position) || 0,
      assignable: botTop < 0 ? true : (Number(role.position) || 0) < botTop,
    };
  }

  const channelsOut: Record<string, string> = {};
  const categoryId = (target: string) => (
    channels.find((channel: any) => channel.type === 4 && String(channel.name || '').toUpperCase().includes(target))?.id || ''
  );

  for (const [key, name] of channelEntries) {
    let channel = storedChannels[key] ? channels.find((item: any) => item.id === storedChannels[key]) : null;
    if (!channel) {
      channel = channels.find((item: any) => item.type === 0 && String(item.name || '').toLowerCase() === String(name).toLowerCase());
    }
    if (!channel && createMissing) {
      const parent = key.startsWith('server_')
        ? categoryId('DROP TON SERVEUR')
        : key.startsWith('creator_')
          ? categoryId('DROP TA')
          : categoryId('INFOS');
      const body: any = {
        name,
        type: 0,
        permission_overwrites: key === 'notifications'
          ? []
          : [
              { id: guildId, type: 0, deny: '1024' },
              ...(botId ? [{ id: botId, type: 1, allow: '1024' }] : []),
            ],
      };
      if (parent) body.parent_id = parent;
      const created = await discordCall(token, `/guilds/${guildId}/channels`, { method: 'POST', body: JSON.stringify(body) });
      if (created.ok) {
        channel = created.data;
        channels.push(channel);
      } else {
        errors.push(`channel_${key}_${created.status}`);
      }
    }
    if (!channel) {
      errors.push(`channel_missing_${key}`);
      continue;
    }
    channelsOut[key] = channel.id;
  }

  return { guildId, roles: rolesOut, roleMeta, channels: channelsOut, errors, botTop };
}

/** Ajoute ou retire un role. Un role hors hierarchie est ignore sans bloquer le reste. */
export async function applyRole(token: string, guildId: string, userId: string, roleId: string, shouldHave: boolean) {
  if (!token || !guildId || !userId || !roleId) return null;
  const res = await discordCall(token, `/guilds/${guildId}/members/${userId}/roles/${roleId}`, {
    method: shouldHave ? 'PUT' : 'DELETE',
  });
  if (res.ok || res.status === 404) return null;
  return `role_${res.status}`;
}

/** Donne ou retire l'acces au salon via une permission nominative (VIEW_CHANNEL). */
export async function applyChannelAccess(token: string, channelId: string, userId: string, shouldHave: boolean) {
  if (!token || !channelId || !userId) return null;
  const res = shouldHave
    ? await discordCall(token, `/channels/${channelId}/permissions/${userId}`, {
        method: 'PUT',
        body: JSON.stringify({ type: 1, allow: '1024' }),
      })
    : await discordCall(token, `/channels/${channelId}/permissions/${userId}`, { method: 'DELETE' });
  if (res.ok || res.status === 404) return null;
  return `channel_${res.status}`;
}

export async function sendTierNotification(
  token: string,
  channelId: string,
  { title, targetType, votes, url }: any,
) {
  if (!token || !channelId) return 'notification_channel_missing';
  const kind = targetType === 'server' ? 'serveur' : 'chaîne';
  const content = [
    `🎉 **${title}** a atteint **${votes} votes** sur cette quinzaine.`,
    `La fiche ${kind} débloque le palier de notification Best ${targetType === 'server' ? 'Serveur' : 'Creator'}.`,
    url,
  ].join('\n');
  const res = await discordCall(token, `/channels/${channelId}/messages`, {
    method: 'POST',
    body: JSON.stringify({ content, allowed_mentions: { parse: [] } }),
  });
  if (res.ok) return null;
  return `notify_${res.status}`;
}

/**
 * Publie un embed de fiche dans un salon cible (par identifiant numerique).
 * kind = referenced : presentation au palier 5 votes.
 * kind = milestone  : mise en avant d'un palier de 10 votes.
 * kind = active     : publication dans le salon actif a chaque multiple de 15.
 */
export async function sendTierEmbed(
  token: string,
  channelId: string,
  { title, description, url, category, votes, targetType, thumbnail, kind, primaryLink, websiteLink }: any,
) {
  if (!token || !channelId) return 'tier_channel_missing';
  const isServer = targetType === 'server';
  const color = kind === 'active' ? 0x22c55e : kind === 'milestone' ? 0xf59e0b : isServer ? 0x5865f2 : 0xa855f7;
  const embed: any = {
    title: String(title || (isServer ? 'Serveur' : 'Créateur')).slice(0, 256),
    url,
    color,
    fields: [
      { name: isServer ? 'Catégorie' : 'Plateforme', value: String(category || '—').slice(0, 1024), inline: true },
      { name: 'Votes de la période', value: String(votes ?? 0), inline: true },
    ],
    footer: {
      text: kind === 'active'
        ? 'MATRIX · Palier Actif'
        : kind === 'milestone'
          ? 'MATRIX · Palier de 10 votes'
          : 'MATRIX · Fiche référencée',
    },
    timestamp: new Date().toISOString(),
  };
  const externalLink = (value: any) => {
    const text = String(value || '').trim();
    if (!text) return '';
    if (/^https?:\/\//i.test(text)) return text;
    if (/^[a-z][a-z0-9+.-]*:/i.test(text)) return '';
    return `https://${text.replace(/^\/+/, '')}`;
  };
  const primary = externalLink(primaryLink);
  if (primary) {
    embed.fields.push({
      name: isServer ? 'Serveur Discord' : 'Chaîne',
      value: isServer ? `[Rejoindre le serveur](${primary})` : `[Voir la chaîne](${primary})`,
      inline: true,
    });
  }
  const website = externalLink(websiteLink);
  if (website) embed.fields.push({ name: 'Site web', value: `[Visiter le site](${website})`, inline: true });
  if (description) embed.description = String(description).slice(0, 4096);
  if (thumbnail && /^https?:\/\//i.test(String(thumbnail))) {
    embed.thumbnail = { url: String(thumbnail) };
  }
  const res = await discordCall(token, `/channels/${channelId}/messages`, {
    method: 'POST',
    body: JSON.stringify({ embeds: [embed], allowed_mentions: { parse: [] } }),
  });
  if (res.ok) return null;
  return `publish_${res.status}`;
}