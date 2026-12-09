import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { secrets } from 'base44:runtime';
import { listOf } from '../../shared/botAuth.ts';
import { claimAccountLink } from '../../shared/accountLinks.ts';
import {
  DISCORD_API,
  OAUTH_SCOPES,
  botGuildIds,
  buildAdminGuilds,
  sanitizeRedirect,
  userGuilds,
} from '../../shared/discordApi.ts';

// OAuth2 du compte Discord (identify + guilds). Isolé de botDiscord pour que
// les salons, rôles et publications continuent de fonctionner sans ce secret.
const PROFILE_STATE_TTL_MS = 10 * 60 * 1000;

export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((error) => (error?.status === 401 ? null : Promise.reject(error)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json().catch(() => ({} as any));
    const action = String(body?.action || '');
    const now = new Date().toISOString();

    const clientId = secrets.get('DISCORD_CLIENT_ID') || '';
    const clientSecret = secrets.get('DISCORD_CLIENT_SECRET') || '';
    const botToken = secrets.get('DISCORD_BOT_TOKEN') || '';

    // Lecture paresseuse : la liaison du profil ne touche jamais BotConfig.
    let config: any = null;
    let configLoaded = false;
    const loadConfig = async () => {
      if (configLoaded) return config;
      configLoaded = true;
      config = listOf(
        await base44.entities.BotConfig.filter({ owner_email: user.email }, { limit: 1 }),
      )[0] || null;
      return config;
    };

    const saveConfig = async (patch: Record<string, any>) => {
      const payload = { ...patch, updated_at: now };
      const cfg = await loadConfig();
      if (cfg) return await base44.entities.BotConfig.update(cfg.id, payload);
      return await base44.entities.BotConfig.create({ owner_email: user.email, ...payload });
    };

    const syncGuilds = async (accessToken: string) => {
      const list = await userGuilds(accessToken);
      const present = botToken ? await botGuildIds(botToken).catch(() => new Set<string>()) : new Set<string>();
      return await buildAdminGuilds(list, botToken, present);
    };

    // State signe pour le profil : aucune ecriture en base n'est necessaire.
    const signState = async (value: string) => {
      const key = await crypto.subtle.importKey(
        'raw',
        new TextEncoder().encode(clientSecret),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign'],
      );
      const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(value));
      return btoa(String.fromCharCode(...new Uint8Array(signature)))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');
    };

    const verifyProfileState = async (state: string, userId: string) => {
      const parts = String(state || '').split('.');
      if (parts.length !== 5 || parts[0] !== 'profile') return false;
      const [, stateUserId, id, timestamp, signature] = parts;
      if (!stateUserId || stateUserId !== userId || !id || !timestamp || !signature) return false;
      if (!Number.isFinite(Number(timestamp)) || Date.now() - Number(timestamp) > PROFILE_STATE_TTL_MS) return false;
      const expected = await signState(`${stateUserId}.${id}.${timestamp}`);
      return expected === signature;
    };

    if (action === 'authUrl') {
      if (!clientId || !clientSecret) {
        return Response.json({ error: 'discord_oauth_non_configure' }, { status: 503 });
      }
      const redirectUri = sanitizeRedirect(body?.redirectUri);
      if (!redirectUri) return Response.json({ error: 'redirect_invalid' }, { status: 400 });
      const returnTo = String(body?.returnTo || '') === '/mon-profil' ? '/mon-profil' : '';

      let state: string;
      if (returnTo === '/mon-profil') {
        const id = crypto.randomUUID();
        const timestamp = String(Date.now());
        const signature = await signState(`${user.id}.${id}.${timestamp}`);
        state = `profile.${user.id}.${id}.${timestamp}.${signature}`;
      } else {
        state = `bot.${crypto.randomUUID()}`;
        try {
          await loadConfig();
          await saveConfig({ discord_oauth_state: state });
        } catch (error) {
          const message = error instanceof Error ? error.message : 'Unexpected error';
          const rateLimited = /rate limit/i.test(message);
          return Response.json(
            { error: rateLimited ? 'rate_limited' : 'discord_bot_config_failed', detail: message },
            { status: rateLimited ? 429 : 503 },
          );
        }
      }

      const url = `https://discord.com/oauth2/authorize?client_id=${clientId}&response_type=code&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${encodeURIComponent(OAUTH_SCOPES)}&state=${encodeURIComponent(state)}`;
      return Response.json({ url, redirectUri, state });
    }

    if (action === 'status') {
      try {
        await loadConfig();
      } catch {
        return Response.json({ connected: false, warning: 'config_unavailable' });
      }
      const connected = !!config?.discord_user_id;
      return Response.json({
        connected,
        user: connected
          ? {
              id: String(config.discord_user_id || ''),
              name: config.discord_user_name || '',
              avatar: config.discord_user_avatar || '',
            }
          : null,
      });
    }

    if (action === 'callback') {
      if (!clientId || !clientSecret) {
        return Response.json({ error: 'discord_oauth_non_configure' }, { status: 503 });
      }
      const code = String(body?.code || '').trim();
      const redirectUri = sanitizeRedirect(body?.redirectUri);
      const state = String(body?.state || '');
      if (!code || !redirectUri) return Response.json({ error: 'code_missing' }, { status: 400 });
      if (!state) return Response.json({ error: 'state_mismatch' }, { status: 400 });

      const isProfile = state.startsWith('profile.');
      if (isProfile) {
        if (!(await verifyProfileState(state, user.id))) {
          return Response.json({ error: 'state_mismatch' }, { status: 400 });
        }
      } else {
        try {
          await loadConfig();
        } catch (error) {
          const message = error instanceof Error ? error.message : 'Unexpected error';
          const rateLimited = /rate limit/i.test(message);
          return Response.json(
            { error: rateLimited ? 'rate_limited' : 'discord_bot_config_failed', detail: message },
            { status: rateLimited ? 429 : 503 },
          );
        }
        if (!config?.discord_oauth_state || !state || config.discord_oauth_state !== state) {
          return Response.json({ error: 'state_mismatch' }, { status: 400 });
        }
      }

      let tokenRes: Response;
      try {
        tokenRes = await fetch(`${DISCORD_API}/oauth2/token`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            client_id: clientId,
            client_secret: clientSecret,
            grant_type: 'authorization_code',
            code,
            redirect_uri: redirectUri,
          }).toString(),
          signal: AbortSignal.timeout(15000),
        });
      } catch {
        return Response.json({ error: 'discord_service_unavailable' }, { status: 503 });
      }
      const tokenData = await tokenRes.json().catch(() => ({}));
      if (!tokenRes.ok || !tokenData?.access_token) {
        return Response.json({ error: 'discord_oauth_refused', detail: tokenData?.error_description || '' }, { status: 502 });
      }

      let profileRes: Response;
      try {
        profileRes = await fetch(`${DISCORD_API}/users/@me`, {
          headers: { Authorization: `Bearer ${tokenData.access_token}` },
          signal: AbortSignal.timeout(15000),
        });
      } catch {
        return Response.json({ error: 'discord_service_unavailable' }, { status: 503 });
      }
      const profile = await profileRes.json().catch(() => ({}));
      if (!profileRes.ok) return Response.json({ error: 'discord_oauth_refused' }, { status: 502 });

      const avatar = profile.avatar
        ? `https://cdn.discordapp.com/avatars/${profile.id}/${profile.avatar}.${String(profile.avatar).startsWith('a_') ? 'gif' : 'png'}?size=128`
        : '';
      const returnTo = isProfile ? '/mon-profil' : '';
      const externalId = String(profile.id || '');
      const displayName = profile.global_name || profile.username || 'Compte Discord';
      if (!externalId) return Response.json({ error: 'discord_profile_missing' }, { status: 502 });

      // Liaison du profil : enregistree dans AccountLink, sans toucher a la
      // configuration du bot Discord (qui garde son propre compte).
      if (returnTo === '/mon-profil') {
        try {
          const result = await claimAccountLink(base44, user, 'discord', {
            external_id: externalId,
            username: displayName,
            avatar_url: avatar,
          });
          if (result.error) {
            return Response.json({ error: result.error }, { status: result.status || 400 });
          }
          return Response.json({ user: { id: externalId, name: displayName, avatar }, returnTo });
        } catch (error) {
          const message = error instanceof Error ? error.message : 'Unexpected error';
          const rateLimited = /rate limit/i.test(message);
          return Response.json(
            { error: rateLimited ? 'rate_limited' : 'account_link_failed', detail: message },
            { status: rateLimited ? 429 : 503 },
          );
        }
      }

      try {
        const guilds = await syncGuilds(tokenData.access_token);
        await saveConfig({
          discord_user_id: externalId,
          discord_user_name: displayName,
          discord_user_avatar: avatar,
          discord_access_token: tokenData.access_token,
          discord_refresh_token: tokenData.refresh_token || '',
          discord_token_expires_at: Date.now() + (Number(tokenData.expires_in) || 604800) * 1000,
          discord_oauth_state: '',
          discord_guilds: guilds,
        });
        return Response.json({
          user: { id: externalId, name: displayName, avatar },
          guilds,
          returnTo,
        });
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Unexpected error';
        const rateLimited = /rate limit/i.test(message);
        return Response.json(
          { error: rateLimited ? 'rate_limited' : 'discord_bot_config_failed', detail: message },
          { status: rateLimited ? 429 : 503 },
        );
      }
    }

    if (action === 'refresh') {
      try {
        await loadConfig();
      } catch {
        return Response.json({ error: 'discord_bot_config_failed' }, { status: 503 });
      }
      if (!config?.discord_refresh_token || !clientId || !clientSecret) {
        return Response.json({ error: 'user_token_expired' }, { status: 400 });
      }
      let refreshed: any = {};
      try {
        const res = await fetch(`${DISCORD_API}/oauth2/token`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            client_id: clientId,
            client_secret: clientSecret,
            grant_type: 'refresh_token',
            refresh_token: String(config.discord_refresh_token),
          }).toString(),
          signal: AbortSignal.timeout(15000),
        });
        refreshed = await res.json().catch(() => ({}));
      } catch {
        return Response.json({ error: 'discord_service_unavailable' }, { status: 503 });
      }

      if (!refreshed?.access_token) {
        try {
          await saveConfig({ discord_access_token: '', discord_token_expires_at: 0 });
        } catch {
          // Le jeton est de toute facon inutilisable.
        }
        return Response.json({ error: 'user_token_expired' }, { status: 400 });
      }

      try {
        await saveConfig({
          discord_access_token: refreshed.access_token,
          discord_refresh_token: refreshed.refresh_token || config.discord_refresh_token,
          discord_token_expires_at: Date.now() + (Number(refreshed.expires_in) || 604800) * 1000,
        });
      } catch {
        return Response.json({ error: 'discord_bot_config_failed' }, { status: 503 });
      }
      return Response.json({ refreshed: true });
    }

    if (action === 'disconnectUser') {
      try {
        await loadConfig();
      } catch {
        return Response.json({ error: 'discord_bot_config_failed' }, { status: 503 });
      }
      const hasDiscord = !!(config?.discord_user_id
        || config?.discord_user_name
        || config?.discord_user_avatar
        || config?.discord_access_token
        || config?.discord_refresh_token
        || (Array.isArray(config?.discord_guilds) && config.discord_guilds.length > 0)
        || config?.discord_oauth_state);
      if (!config || !hasDiscord) return Response.json({ success: true, connected: false });

      try {
        await saveConfig({
          discord_user_id: '',
          discord_user_name: '',
          discord_user_avatar: '',
          discord_access_token: '',
          discord_refresh_token: '',
          discord_token_expires_at: 0,
          discord_oauth_state: '',
          discord_guilds: [],
        });
        return Response.json({ success: true, connected: false });
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Unexpected error';
        const rateLimited = /rate limit/i.test(message);
        return Response.json(
          {
            success: false,
            connected: true,
            error: rateLimited ? 'rate_limited' : 'discord_clear_failed',
            detail: message,
          },
          { status: rateLimited ? 429 : 409 },
        );
      }
    }

    return Response.json({ error: `Unknown action: ${action}` }, { status: 400 });
  } catch (error) {
    return Response.json(
      { error: 'discord_service_unavailable', detail: error instanceof Error ? error.message : 'Unexpected error' },
      { status: 503 },
    );
  }
}