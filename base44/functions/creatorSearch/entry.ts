import { createClientFromRequest } from 'npm:@base44/sdk@0.8.52';
import { secrets } from 'base44:runtime';
import { resolveChannelMeta } from '../../shared/creatorMeta.ts';
import { countCycleVotes, evaluateSingleTarget, tierCycle, TIER_THRESHOLDS } from '../../shared/directoryTiers.ts';
import { parisPeriodBounds } from '../../shared/votePeriods.ts';
import { rateLimitByIp } from '../../shared/security.ts';
import { countVotesForTarget } from '../../shared/voteCounts.ts';

// Votes des chaînes Best Creator — mêmes règles que Best Serveur :
// 2h de cooldown pour chaque utilisateur, 3 chaînes maximum en Vote Auto.
const VOTE_COOLDOWN_MS = 2 * 60 * 60 * 1000;
const MAX_AUTO_CHANNELS = 3;
// Quota de publication : 3 chaînes maximum par plateforme et par utilisateur.
const MAX_CHANNELS_PER_PLATFORM = 3;

const slugify = (text: string) =>
  String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'chaine';

// Slug unique : deux chaînes de même nom obtiennent chacune leur propre page (suffixe plateforme puis numéro).
async function uniqueSlug(base44: any, name: string, platform: string, excludeId?: string) {
  const base = slugify(name);
  const taken = async (candidate: string) => {
    const page = await base44.asServiceRole.entities.CreatorChannel.filter({ slug: candidate }, '-created_date', 5);
    const items: any[] = page?.items || page || [];
    return items.some((c: any) => c.slug === candidate && c.id !== excludeId);
  };
  const candidates = [base, `${base}-${platform}`];
  for (const candidate of candidates) if (!(await taken(candidate))) return candidate;
  for (let n = 2; n < 1000; n += 1) {
    const candidate = `${base}-${platform}-${n}`;
    if (!(await taken(candidate))) return candidate;
  }
  return `${base}-${Date.now().toString(36)}`;
}

const monthKey = (date = new Date()) => `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`;

// Plateformes prises en charge (3 chaînes max par plateforme et par utilisateur).
const PLATFORM_URL_TESTS: Record<string, RegExp> = {
  youtube: /(youtube\.com|youtu\.be)/i,
  twitch: /twitch\.tv/i,
  tiktok: /tiktok\.com/i,
  instagram: /instagram\.com/i,
  snapchat: /(snapchat\.com|snap\.chat)/i,
};

const normalizePlatform = (value: any) => {
  const platform = String(value || '');
  return PLATFORM_URL_TESTS[platform] ? platform : 'youtube';
};

const isValidChannelUrl = (url: string, platform: string) =>
  /^https?:\/\//i.test(url) && (PLATFORM_URL_TESTS[platform] || PLATFORM_URL_TESTS.youtube).test(url);

async function countChannels(base44: any, email: string, platform: string, excludeId?: string) {
  const page = await base44.asServiceRole.entities.CreatorChannel.filter(
    { owner_email: email, platform },
    '-created_date',
    200
  );
  const items: any[] = page?.items || page || [];
  return items.filter((c: any) => c.owner_email === email && c.id !== excludeId).length;
}

const isAutoVoteActive = (u: any, now: number) =>
  !!(u?.has_vote_auto && (!u.vote_auto_until || new Date(u.vote_auto_until).getTime() > now));

function remainingTime(ms: number) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  return { h: Math.floor(total / 3600), m: Math.floor((total % 3600) / 60), s: total % 60 };
}

function firstOf(page: any) {
  return (page?.items || page || [])[0] || null;
}



async function lastVote(base44: any, creatorId: string, identity: any) {
  const page = await base44.asServiceRole.entities.CreatorVote.filter(
    { creator_id: creatorId, ...identity },
    '-last_voted_at',
    1
  );
  return firstOf(page);
}

async function applyVote(base44: any, creatorId: string, identity: any, pseudo: string, source: string) {
  const nowIso = new Date().toISOString();
  await base44.asServiceRole.entities.CreatorVote.create({
    creator_id: creatorId,
    ...identity,
    voter_pseudo: pseudo,
    last_voted_at: nowIso,
    vote_source: source,
  });
  await base44.asServiceRole.entities.CreatorChannel.updateMany(
    { id: creatorId },
    { $inc: { votes: 1, votes_month: 1 } }
  );

  const fresh = await base44.asServiceRole.entities.CreatorChannel.get(creatorId);

  // Paliers Best Creator : evaluation uniquement au franchissement d'un seuil.
  // Les compteurs affiches sur la fiche ne sont jamais modifies par cette etape.
  const cycleVotes = await countCycleVotes(base44, 'creator', creatorId, tierCycle().startIso).catch(() => null);
  if (cycleVotes !== null && [
    TIER_THRESHOLDS.referenced,
    TIER_THRESHOLDS.notify,
    TIER_THRESHOLDS.active,
  ].includes(cycleVotes)) {
    const botToken = secrets.get('DISCORD_BOT_TOKEN') || '';
    if (botToken) {
      await evaluateSingleTarget({
        base44,
        botToken,
        targetType: 'creator',
        targetId: creatorId,
        votes: cycleVotes,
      }).catch(() => {});
    }
  }

  return fresh;
}

export default async function (req: Request): Promise<Response> {
  try {
    const body = await req.json().catch(() => ({} as any));
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch(() => null);
    const action = String(body?.action || '');
    const now = Date.now();
    const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || null;
    const identity: any = user?.email ? { user_email: user.email } : (ip ? { ip_address: ip } : null);

    // ---- Récupération automatique du logo / de la bannière ----
    if (action === 'fetchChannelMeta') {
      if (!user) return Response.json({ error: 'unauthorized' }, { status: 401 });
      const url = String(body?.url || '').trim();
      const platform = normalizePlatform(body?.platform);
      if (!isValidChannelUrl(url, platform)) return Response.json({ error: 'invalid_url' }, { status: 400 });
      const meta = await resolveChannelMeta(url, platform).catch(() => null);
      return Response.json({ success: !!meta, meta: meta || null });
    }

    // ---- Fiche publique : cumul historique et votes du mois courant ----
    if (action === 'getCreatorBySlug') {
      if (!rateLimitByIp(req, 'creatorProfile', 90, 60_000)) {
        return Response.json({ error: 'Too many requests' }, { status: 429 });
      }
      const slug = String(body?.slug || '').trim();
      if (!slug || slug.length > 128) {
        return Response.json({ error: 'Invalid slug' }, { status: 400 });
      }
      let page = await base44.asServiceRole.entities.CreatorChannel.filter({ slug }, null, 1);
      let found = firstOf(page);
      if (!found) {
        found = await base44.asServiceRole.entities.CreatorChannel.get(slug).catch(() => null);
      }
      if (!found) return Response.json({ error: 'Not found' }, { status: 404 });

      // Même source (CreatorVote) et mêmes bornes Europe/Paris que les classements.
      const bounds = parisPeriodBounds(new Date());
      const counts = await countVotesForTarget({
        base44,
        entityName: 'CreatorVote',
        targetField: 'creator_id',
        targetId: found.id,
        monthStartIso: bounds.monthStartIso,
        monthEndIso: bounds.monthEndIso,
      }).catch(() => null);

      return Response.json({
        ...found,
        votes: counts ? counts.total : (found.votes || 0),
        votes_month: counts ? counts.month : (found.votes_month || 0),
        is_owner: !!user && user.email === found.owner_email,
      });
    }

    // ---- Publication / édition d'une chaîne (quota 3 par plateforme) ----
    if (action === 'saveChannel') {
      if (!user) return Response.json({ error: 'unauthorized' }, { status: 401 });

      const platform = normalizePlatform(body?.platform);
      let name = String(body?.name || '').trim().slice(0, 60);
      let channelUrl = String(body?.channel_url || '').trim();
      const description = String(body?.description || '').trim().slice(0, 1000);
      const rawTags = Array.isArray(body?.tags) ? body.tags : [];
      const tags: string[] = [];
      for (const raw of rawTags) {
        const tag = String(raw || '').replace(/^#+/, '').replace(/\s+/g, ' ').trim().slice(0, 24);
        if (tag && !tags.some((t) => t.toLowerCase() === tag.toLowerCase())) tags.push(tag);
        if (tags.length >= 5) break;
      }
      const gallery_images = (Array.isArray(body?.gallery_images) ? body.gallery_images : [])
        .map((u: any) => String(u || '').trim())
        .filter((u: string) => /^https:\/\//i.test(u) && u.length <= 1000)
        .filter((u: string, i: number, arr: string[]) => arr.indexOf(u) === i)
        .slice(0, 5);
      const avatarUrl = String(body?.avatar_url || '').trim();
      const bannerUrl = String(body?.banner_url || '').trim();
      const channelId = body?.id ? String(body.id) : '';

      // Snapchat : identité par pseudo + lien direct ou QR code.
      let snapUsername = '';
      let snapLink = '';
      if (platform === 'snapchat') {
        snapUsername = String(body?.snapchat_username || name || '')
          .replace(/^@/, '')
          .trim()
          .slice(0, 30);
        snapLink = String(body?.snapchat_link || '').trim().slice(0, 500);
        if (!/^[a-z0-9._-]{2,30}$/i.test(snapUsername)) {
          return Response.json({ error: 'snapchat_username_invalid' }, { status: 400 });
        }
        const linkIsImage = /^https?:\/\/[^\s]+\.(png|jpe?g|webp|gif|avif)(\?|$)/i.test(snapLink);
        if (snapLink && !/^https?:\/\//i.test(snapLink)) {
          return Response.json({ error: 'invalid_url' }, { status: 400 });
        }
        if (!snapLink || linkIsImage) {
          channelUrl = `https://www.snapchat.com/add/${snapUsername}`;
        } else {
          channelUrl = snapLink;
        }
        if (!name) name = snapUsername;
      }

      if (name.length < 2) return Response.json({ error: 'name_invalid' }, { status: 400 });
      if (!isValidChannelUrl(channelUrl, platform)) return Response.json({ error: 'invalid_url' }, { status: 400 });

      const visuals: any = {};
      if (avatarUrl) visuals.avatar_url = avatarUrl;
      if (bannerUrl) visuals.banner_url = bannerUrl;

      if (channelId) {
        const existing = await base44.asServiceRole.entities.CreatorChannel.get(channelId).catch(() => null);
        if (!existing) return Response.json({ error: 'not_found' }, { status: 404 });
        const isOwner = existing.owner_email === user.email;
        if (!isOwner && user.role !== 'admin') return Response.json({ error: 'forbidden' }, { status: 403 });

        if (existing.platform !== platform) {
          const used = await countChannels(base44, existing.owner_email, platform, channelId);
          if (used >= MAX_CHANNELS_PER_PLATFORM) {
            return Response.json({
              error: 'quota_reached',
              quota: { platform, used, max: MAX_CHANNELS_PER_PLATFORM },
            }, { status: 409 });
          }
        }

        const sameIdentity = existing.name === name && existing.platform === platform && existing.slug;
        const updated = await base44.asServiceRole.entities.CreatorChannel.update(channelId, {
          name,
          slug: sameIdentity ? existing.slug : await uniqueSlug(base44, name, platform, channelId),
          platform,
          channel_url: channelUrl,
          description,
          tags,
          gallery_images,
          snapchat_username: snapUsername,
          snapchat_link: snapLink,
          ...visuals,
        });
        return Response.json({ success: true, channel: updated });
      }

      const ownerEmail = user.email;
      const used = await countChannels(base44, ownerEmail, platform);
      if (used >= MAX_CHANNELS_PER_PLATFORM) {
        return Response.json({
          error: 'quota_reached',
          quota: { platform, used, max: MAX_CHANNELS_PER_PLATFORM },
        }, { status: 409 });
      }

      const created = await base44.asServiceRole.entities.CreatorChannel.create({
        name,
        slug: await uniqueSlug(base44, name, platform),
        platform,
        channel_url: channelUrl,
        description,
        tags,
        gallery_images,
        snapchat_username: snapUsername,
        snapchat_link: snapLink,
        ...visuals,
        votes_month_key: monthKey(),
        owner_email: ownerEmail,
        owner_name: user.full_name || ownerEmail.split('@')[0],
        votes: 0,
        votes_month: 0,
        votes_last_month: 0,
        boosts: 0,
        is_active: true,
      });
      return Response.json({ success: true, channel: created, quota: { platform, used: used + 1, max: MAX_CHANNELS_PER_PLATFORM } });
    }

    // ---- Complète les logos / bannières manquants (anciennes chaînes) ----
    if (action === 'syncVisuals') {
      if (!user) return Response.json({ error: 'unauthorized' }, { status: 401 });
      const ids = (Array.isArray(body?.ids) ? body.ids : []).map(String).slice(0, 40);
      const updated: any[] = [];

      for (const id of ids) {
        const channel = await base44.asServiceRole.entities.CreatorChannel.get(id).catch(() => null);
        if (!channel || (channel.avatar_url && channel.banner_url)) continue;
        const meta = await resolveChannelMeta(channel.channel_url, channel.platform).catch(() => null);
        if (!meta) continue;
        const visuals: any = {};
        if (meta.avatar_url) visuals.avatar_url = meta.avatar_url;
        if (meta.banner_url) visuals.banner_url = meta.banner_url;
        if (!Object.keys(visuals).length) continue;
        const saved = await base44.asServiceRole.entities.CreatorChannel.update(id, visuals);
        updated.push(saved);
      }

      return Response.json({ success: true, updated });
    }

    // ---- Vote manuel ----
    if (action === 'vote') {
      const creatorId = String(body?.creatorId || '');
      const pseudo = String(body?.voterPseudo || '').trim().slice(0, 30);
      if (!creatorId) return Response.json({ error: 'creatorId manquant' }, { status: 400 });
      if (!pseudo) return Response.json({ error: 'pseudo_required' }, { status: 400 });
      if (!identity) return Response.json({ error: 'anonymous_blocked' }, { status: 400 });

      const creator = await base44.asServiceRole.entities.CreatorChannel.get(creatorId).catch(() => null);
      if (!creator) return Response.json({ error: 'not_found' }, { status: 404 });

      const cooldown = VOTE_COOLDOWN_MS;
      const previous = await lastVote(base44, creatorId, identity);
      const elapsed = previous?.last_voted_at ? now - new Date(previous.last_voted_at).getTime() : Infinity;
      if (previous && elapsed < cooldown) {
        return Response.json({
          error: 'cooldown',
          remainingTime: remainingTime(cooldown - elapsed),
          effective_cooldown_hours: cooldown / 3600000,
        });
      }

      const fresh = await applyVote(base44, creatorId, identity, pseudo, 'manual');
      return Response.json({
        success: true,
        votes: fresh?.votes || 0,
        votes_month: fresh?.votes_month || 0,
        effective_cooldown_hours: cooldown / 3600000,
      });
    }

    // ---- Statut du cooldown pour une chaîne ----
    if (action === 'getVoteStatus') {
      const creatorId = String(body?.creatorId || '');
      if (!creatorId || !identity) return Response.json({ canVote: true, remainingTime: null });
      const cooldown = VOTE_COOLDOWN_MS;
      const previous = await lastVote(base44, creatorId, identity);
      if (!previous?.last_voted_at) return Response.json({ canVote: true, remainingTime: null });
      const elapsed = now - new Date(previous.last_voted_at).getTime();
      if (elapsed >= cooldown) return Response.json({ canVote: true, remainingTime: null });
      return Response.json({
        canVote: false,
        remainingTime: remainingTime(cooldown - elapsed),
        effective_cooldown_hours: cooldown / 3600000,
      });
    }

    // ---- Reset mensuel des votes Best Creator (cron le 1er du mois à 00:00 UTC, ou admin) ----
    if (action === 'resetMonthly') {
      const apiKey = req.headers.get('x-api-key');
      const isAuthorized = (apiKey && apiKey === process.env.CRON_SECRET) || user?.role === 'admin';
      if (!isAuthorized) return Response.json({ error: 'Forbidden' }, { status: 403 });
      const currentKey = monthKey(new Date(now));
      let reset = 0;
      for (;;) {
        // Les chaînes déjà remises à zéro pour ce mois sont exclues : le reset est idempotent et reprenable.
        const page = await base44.asServiceRole.entities.CreatorChannel.filter(
          { votes_month_key: { $ne: currentKey } },
          '-created_date',
          200
        );
        const items: any[] = page?.items || page || [];
        if (!items.length) break;
        for (const c of items) {
          await base44.asServiceRole.entities.CreatorChannel.update(c.id, {
            votes_last_month: c.votes_month || 0,
            votes_month: 0,
            votes_month_key: currentKey,
          });
          reset += 1;
        }
      }
      // Historique CreatorVote conservé : le cumul « votes » n'est jamais remis
      // à zéro, seuls le compteur mensuel et son archive sont mis à jour.
      return Response.json({ success: true, month: currentKey, reset });
    }

    // ---- Réparation des slugs en doublon (admin) ----
    if (action === 'repairSlugs') {
      if (user?.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });
      const page = await base44.asServiceRole.entities.CreatorChannel.list('created_date', 1000);
      const items: any[] = page?.items || page || [];
      const seen = new Set<string>();
      let fixed = 0;
      for (const c of items) {
        if (c.slug && !seen.has(c.slug)) { seen.add(c.slug); continue; }
        const slug = await uniqueSlug(base44, c.name, c.platform || 'youtube', c.id);
        await base44.asServiceRole.entities.CreatorChannel.update(c.id, { slug });
        seen.add(slug);
        fixed += 1;
      }
      return Response.json({ success: true, fixed });
    }

    // ---- Traitement horaire du Vote Auto ----
    if (action === 'processAutoVotes') {
      const configsPage = await base44.asServiceRole.entities.CreatorAutoVote.list('-created_date', 500);
      const configs = configsPage?.items || configsPage || [];
      const results: any[] = [];

      for (const config of configs) {
        if (config?.paused) continue;
        const pseudo = String(config?.pseudo || '').trim().slice(0, 30);
        const ids = (Array.isArray(config?.creator_ids) ? config.creator_ids : [])
          .filter(Boolean)
          .slice(0, MAX_AUTO_CHANNELS);
        if (!pseudo || ids.length === 0) continue;

        const usersPage = await base44.asServiceRole.entities.User.filter({ email: config.user_email }, null, 1);
        const subscriber = firstOf(usersPage);
        if (!isAutoVoteActive(subscriber, now)) continue;

        const cooldown = VOTE_COOLDOWN_MS;

        for (const creatorId of ids) {
          const creator = await base44.asServiceRole.entities.CreatorChannel.get(creatorId).catch(() => null);
          if (!creator) continue;
          const previous = await lastVote(base44, creatorId, { user_email: config.user_email });
          const elapsed = previous?.last_voted_at ? now - new Date(previous.last_voted_at).getTime() : Infinity;
          // Marge d'une minute : le cron peut partir quelques secondes avant l'heure pleine.
          if (previous && elapsed < cooldown - 60 * 1000) {
            results.push({ creator_id: creatorId, status: 'cooldown' });
            continue;
          }
          await applyVote(base44, creatorId, { user_email: config.user_email }, pseudo, 'auto');
          results.push({ creator_id: creatorId, status: 'voted' });
        }
      }

      return Response.json({ success: true, processed: results.length, results });
    }

    return Response.json({ error: 'Unknown action' }, { status: 400 });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : 'Unexpected error' },
      { status: 500 }
    );
  }
}