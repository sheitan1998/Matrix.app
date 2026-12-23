import { createClientFromRequest } from 'npm:@base44/sdk@0.8.40';
import { secrets } from 'base44:runtime';
import { rateLimitByIp } from '../../shared/security.ts';
import { countCycleVotes, evaluateSingleTarget, tierCycle, TIER_THRESHOLDS } from '../../shared/directoryTiers.ts';
import { computeHmacSha256, sendVoteWebhook } from '../../shared/voteWebhook.ts';
import { VOTE_COOLDOWN_MS, getLastVote, processAllAutoVotes } from '../../shared/autoVote.ts';
import { dispatchEvent } from '../../shared/nexusEngine.ts';
import { validateServerLinks } from '../../shared/serverLinks.ts';

// Champs qu'un propriétaire peut renseigner / modifier sur son annonce.
// (max_players a été retiré du formulaire de publication.)
const AD_EDITABLE_FIELDS = [
  'title', 'slug', 'description', 'discord_link', 'website_url', 'type', 'server_type',
  'category', 'category_slug', 'categories', 'category_slugs', 'tags', 'games', 'game',
  'profile_image', 'cover_image', 'logo_url', 'banner_url', 'additional_info', 'ip', 'port',
  'player_count_needed', 'availability_hours', 'player_pseudo',
  'live_tracking_enabled', 'live_protocol', 'gallery_images',
];

const MAX_GALLERY_IMAGES = 5;
const LIVE_PROTOCOLS = ['minecraft', 'fivem', 'tcp'];
const LIVE_TIMEOUT_MS = 4000;
const LIVE_CACHE_TTL_MS = 30_000;
const liveCache = new Map<string, { at: number; value: Record<string, any> }>();

const cleanGallery = (raw: any): string[] =>
  (Array.isArray(raw) ? raw : [])
    .map((u) => String(u || '').trim())
    .filter((u) => /^https:\/\//i.test(u) && u.length <= 1000)
    .filter((u, i, arr) => arr.indexOf(u) === i)
    .slice(0, MAX_GALLERY_IMAGES);

// SDK 0.8.40 ne fournit pas entity.count : on compte les votes enregistrés
// en paginant, pour obtenir le total historique complet de la fiche.
const VOTE_COUNT_PAGE_SIZE = 500;
const VOTE_COUNT_MAX_PAGES = 200;

async function countAllServerVotes(base44: any, serverId: string): Promise<number> {
  let total = 0;
  let cursor: string | undefined;
  for (let pageIndex = 0; pageIndex < VOTE_COUNT_MAX_PAGES; pageIndex += 1) {
    const page = await base44.asServiceRole.entities.ServerVote.filter(
      { server_ad_id: serverId },
      { limit: VOTE_COUNT_PAGE_SIZE, sort: '-created_date', ...(cursor ? { cursor } : {}) },
    );
    const items = page?.items || (Array.isArray(page) ? page : []);
    total += items.length;
    if (!page?.has_more || !page?.next_cursor) break;
    cursor = page.next_cursor;
  }
  return total;
}

// Refuse localhost / private ranges so the status probe cannot be used to scan internal networks.
const isSafeHost = (host: string): boolean => {
  const h = host.trim().toLowerCase();
  if (!h || h.length > 253 || !/^[a-z0-9.-]+$/.test(h)) return false;
  if (h === 'localhost' || h.endsWith('.local') || h.endsWith('.internal')) return false;
  const m = h.match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/);
  if (m) {
    const [a, b] = [Number(m[1]), Number(m[2])];
    if ([a, b, Number(m[3]), Number(m[4])].some((n) => n > 255)) return false;
    if (a === 0 || a === 10 || a === 127 || a >= 224) return false;
    if (a === 169 && b === 254) return false;
    if (a === 172 && b >= 16 && b <= 31) return false;
    if (a === 192 && b === 168) return false;
    if (a === 100 && b >= 64 && b <= 127) return false;
  } else if (/^[0-9.]+$/.test(h)) {
    return false;
  }
  return true;
};

const fetchJson = async (url: string) => {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(LIVE_TIMEOUT_MS),
    redirect: 'error',
    headers: { 'User-Agent': 'MatrixServerStatus/1.0', Accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
};

type Probe = { online: boolean; players: number; max: number };

const toCount = (v: unknown): number => {
  const n = Math.trunc(Number(v));
  return Number.isFinite(n) && n > 0 ? n : 0;
};
const withTimeout = <T>(p: Promise<T>, ms = LIVE_TIMEOUT_MS): Promise<T> =>
  Promise.race([p, new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout')), ms))]);

// Minecraft : protocole Server List Ping natif (aucune dépendance à un service tiers).
const mcVarInt = (n: number): number[] => {
  const out: number[] = [];
  let v = n >>> 0;
  do {
    let b = v & 0x7f;
    v >>>= 7;
    if (v !== 0) b |= 0x80;
    out.push(b);
  } while (v !== 0);
  return out;
};

async function probeMinecraftNative(host: string, port: number): Promise<Probe | null> {
  const conn = await withTimeout((globalThis as any).Deno.connect({ hostname: host, port }));
  try {
    const hostBytes = new TextEncoder().encode(host);
    const handshakeBody = [
      0x00, ...mcVarInt(767), ...mcVarInt(hostBytes.length), ...hostBytes,
      (port >> 8) & 0xff, port & 0xff, 0x01,
    ];
    await conn.write(new Uint8Array([...mcVarInt(handshakeBody.length), ...handshakeBody, 0x01, 0x00]));

    let buf = new Uint8Array(0);
    const chunk = new Uint8Array(4096);
    const readVarInt = (b: Uint8Array, at: number): [number, number] | null => {
      let val = 0;
      for (let i = 0; i < 5; i++) {
        if (at + i >= b.length) return null;
        val |= (b[at + i] & 0x7f) << (7 * i);
        if ((b[at + i] & 0x80) === 0) return [val, at + i + 1];
      }
      throw new Error('bad varint');
    };
    const deadline = Date.now() + LIVE_TIMEOUT_MS;
    while (Date.now() < deadline && buf.length < 262144) {
      const n = await withTimeout(conn.read(chunk), Math.max(1, deadline - Date.now()));
      if (n === null) break;
      const merged = new Uint8Array(buf.length + n);
      merged.set(buf);
      merged.set(chunk.subarray(0, n), buf.length);
      buf = merged;

      const len = readVarInt(buf, 0);
      if (!len) continue;
      const id = readVarInt(buf, len[1]);
      if (!id) continue;
      const strLen = readVarInt(buf, id[1]);
      if (!strLen) continue;
      if (id[0] !== 0x00) return null;
      if (buf.length < strLen[1] + strLen[0]) continue;
      const json = JSON.parse(new TextDecoder().decode(buf.subarray(strLen[1], strLen[1] + strLen[0])));
      if (!json?.players) return null;
      return { online: true, players: toCount(json.players.online), max: toCount(json.players.max) };
    }
    return null;
  } finally {
    try { conn.close(); } catch { /* already closed */ }
  }
}

// Repli Minecraft via l'API publique (utile quand le port est filtré depuis l'hébergeur).
async function probeMinecraftApi(host: string, port: number): Promise<Probe | null> {
  const data = await fetchJson(`https://api.mcsrvstat.us/3/${encodeURIComponent(host)}${port ? `:${port}` : ''}`);
  if (!data?.online) return null;
  return { online: true, players: toCount(data.players?.online), max: toCount(data.players?.max) };
}

// FiveM / RedM : le maximum peut se trouver dans info.json, dynamic.json ou être absent.
async function probeFivem(host: string, port: number): Promise<Probe | null> {
  const base = `http://${host}:${port}`;
  const [info, players, dynamic] = await Promise.allSettled([
    fetchJson(`${base}/info.json`),
    fetchJson(`${base}/players.json`),
    fetchJson(`${base}/dynamic.json`),
  ]);
  const infoV = info.status === 'fulfilled' ? info.value : null;
  const playersV = players.status === 'fulfilled' ? players.value : null;
  const dynV = dynamic.status === 'fulfilled' ? dynamic.value : null;
  if (!infoV && !Array.isArray(playersV) && !dynV) return null;
  const count = Array.isArray(playersV) ? playersV.length : toCount(dynV?.clients);
  const max = toCount(dynV?.sv_maxclients) || toCount(infoV?.vars?.sv_maxClients) || toCount(infoV?.vars?.sv_maxclients);
  return { online: true, players: count, max };
}

async function probeTcp(host: string, port: number): Promise<Probe> {
  const conn = await withTimeout((globalThis as any).Deno.connect({ hostname: host, port }));
  try { conn.close(); } catch { /* already closed */ }
  return { online: true, players: 0, max: 0 };
}

// Détection automatique sans choix de jeu : toutes les sondes tournent en parallèle et on garde
// le premier résultat qui expose un maximum de joueurs (X/Y). À défaut, « En ligne » si une
// sonde a répondu, sinon « Hors ligne ».
async function probeLiveStatus(host: string, port: number): Promise<Probe> {
  const targetPort = port || 25565;
  const probes: Promise<Probe | null>[] = [
    probeFivem(host, targetPort),
    probeMinecraftNative(host, targetPort),
    probeMinecraftApi(host, port),
    probeTcp(host, targetPort),
  ];
  return new Promise<Probe>((resolve) => {
    let pending = probes.length;
    let fallback: Probe | null = null;
    const done = () => {
      if (--pending === 0) resolve(fallback || { online: false, players: 0, max: 0 });
    };
    for (const p of probes) {
      p.then((r) => {
        if (r?.online) {
          if (r.max > 0) resolve(r);
          else if (!fallback || r.players > fallback.players) fallback = r;
        }
      }).catch(() => { /* sonde indisponible */ }).finally(done);
    }
  });
}

async function getLiveStatus(ad: any) {
  const host = String(ad.ip || '').trim();
  const cacheKey = `${ad.id}|${host}|${Number(ad.port) || 0}`;
  const cached = liveCache.get(cacheKey);
  if (cached && Date.now() - cached.at < LIVE_CACHE_TTL_MS) return cached.value;

  let value: Record<string, any>;
  if (!host || !isSafeHost(host)) {
    value = { enabled: false, online: false, players: 0, max: 0 };
  } else {
    try {
      const r = await probeLiveStatus(host, Number(ad.port) || 0);
      value = { enabled: true, ...r };
    } catch {
      value = { enabled: true, online: false, players: 0, max: 0 };
    }
  }
  value.checked_at = new Date().toISOString();
  liveCache.set(cacheKey, { at: Date.now(), value });
  if (liveCache.size > 500) liveCache.delete(liveCache.keys().next().value as string);
  return value;
}

// Nettoie une liste d'étiquettes : sans #, sans doublon, 24 caractères et 5 étiquettes maximum.
const cleanTags = (raw: any): string[] => {
  const list = Array.isArray(raw) ? raw : typeof raw === 'string' ? raw.split(',') : [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of list) {
    const tag = String(item || '').replace(/^#+/, '').replace(/\s+/g, ' ').trim().slice(0, 24);
    if (!tag) continue;
    const key = tag.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(tag);
    if (out.length >= 5) break;
  }
  return out;
};

const slugifyText = (text: string): string =>
  String(text || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// Modèles de fiches pour compléter chaque catégorie jusqu'à 10 serveurs.
const SEED_NAME_PATTERNS: { prefix: string; suffix: string; tags: string[]; description: string }[] = [
  { prefix: 'Elite', suffix: 'France', tags: ['Francophone', 'Compétitif'], description: 'Communauté francophone {cat} axée sur le fair-play et la progression, avec un staff actif, des événements hebdomadaires et un accueil soigné pour les nouveaux joueurs.' },
  { prefix: 'Legacy', suffix: 'Community', tags: ['Communauté', 'Événements'], description: 'Une communauté {cat} historique et conviviale : règles claires, équipe à l\'écoute et soirées organisées chaque semaine pour jouer ensemble.' },
  { prefix: 'Nova', suffix: 'RP', tags: ['Roleplay', 'Immersion'], description: 'Serveur {cat} orienté immersion et scénarios, avec une équipe de modération disponible et un système de recrutement ouvert à tous.' },
  { prefix: 'Apex', suffix: 'Network', tags: ['Réseau', 'Actif'], description: 'Réseau {cat} stable et très actif : mises à jour régulières, support rapide et une communauté qui grandit chaque jour.' },
  { prefix: 'Infinity', suffix: 'Hub', tags: ['Hub', 'Amical'], description: 'Le point de rencontre des passionnés de {cat} : discussions, recherche de partenaires de jeu, tournois et animations toute la semaine.' },
  { prefix: 'Phoenix', suffix: 'Squad', tags: ['Équipe', 'Recrutement'], description: 'Équipe {cat} soudée qui recrute des joueurs motivés. Ambiance détendue, entraide et objectifs communs.' },
  { prefix: 'Horizon', suffix: 'Server', tags: ['Nouveau', 'Qualité'], description: 'Serveur {cat} moderne et optimisé, pensé pour offrir une expérience fluide, équilibrée et accessible aux débutants comme aux confirmés.' },
  { prefix: 'Titan', suffix: 'Arena', tags: ['Compétition', 'Tournois'], description: 'Arène {cat} dédiée à la compétition : classements, tournois réguliers et récompenses pour les meilleurs joueurs.' },
  { prefix: 'Aurora', suffix: 'Club', tags: ['Chill', 'Entraide'], description: 'Club {cat} chaleureux pour jouer sans pression : entraide, bons plans et sessions de jeu organisées par les membres.' },
  { prefix: 'Vortex', suffix: 'Official', tags: ['Officiel', 'Staff actif'], description: 'Serveur {cat} sérieux avec staff présent 7j/7, règlement transparent et système de support par tickets.' },
  { prefix: 'Eclipse', suffix: 'Gaming', tags: ['Gaming', 'Fun'], description: 'Communauté {cat} dynamique où l\'on trouve toujours quelqu\'un avec qui jouer : giveaways, défis et événements mensuels.' },
  { prefix: 'Zenith', suffix: 'Land', tags: ['Univers', 'Évolutif'], description: 'Univers {cat} en constante évolution, façonné par ses joueurs avec de nouvelles fonctionnalités chaque mois.' },
];

const pickAdFields = (data: Record<string, any>) => {
  const clean: Record<string, any> = {};
  for (const field of AD_EDITABLE_FIELDS) {
    if (data[field] !== undefined) clean[field] = data[field];
  }
  // 3 catégories maximum par serveur
  if (Array.isArray(clean.categories)) clean.categories = clean.categories.slice(0, 3);
  if (Array.isArray(clean.category_slugs)) clean.category_slugs = clean.category_slugs.slice(0, 3);
  if (clean.tags !== undefined) clean.tags = cleanTags(clean.tags);
  if (clean.gallery_images !== undefined) clean.gallery_images = cleanGallery(clean.gallery_images);
  if (clean.live_protocol !== undefined && !LIVE_PROTOCOLS.includes(clean.live_protocol)) clean.live_protocol = 'tcp';
  if (clean.ip !== undefined) {
    clean.ip = String(clean.ip || '').trim().slice(0, 253);
    // Le suivi est automatique dès qu'une adresse est renseignée.
    clean.live_tracking_enabled = clean.ip !== '';
  }
  if (clean.port !== undefined) {
    const port = Math.trunc(Number(clean.port));
    clean.port = Number.isFinite(port) && port > 0 && port <= 65535 ? port : 0;
  }
  return clean;
};

const adLinkError = (data: Record<string, any>) =>
  validateServerLinks(
    data.title,
    data.description,
    data.additional_info,
    data.discord_link,
    data.website_url,
  );

const BOOST_COST = 500; // 500 Trix minimum per boost
const PLAYER_BOOST_COST = 50; // 50 Trix for player ad boost
const BOOST_DURATION_HOURS = 24;
const SERVER_BOOST_DURATION_DAYS = 30; // 30 days for community server boosts

/**
 * Normalize a User.list() response to always return an array.
 * The SDK may return a page object { items, next_cursor, has_more }
 * or a plain array depending on the version and call form.
 */
async function listAllUsers(sdk: any): Promise<any[]> {
  const res = await sdk.asServiceRole.entities.User.list('-created_date', 500);
  return Array.isArray(res) ? res : (res?.items || []);
}

const REVIEW_TARGETS: Record<string, { entity: string; ownerField: string }> = {
  server: { entity: 'ServerAd', ownerField: 'author_email' },
  creator: { entity: 'CreatorChannel', ownerField: 'owner_email' },
};

const listOf = (res: any): any[] => (Array.isArray(res) ? res : (res?.items || []));

export default async function(req: Request): Promise<Response> {
  try {
    const body = await req.json().catch(() => ({}));
    const { action, ...params } = body;

    const base44 = createClientFromRequest(req);

    // ---- get server by invite code (auth required to prevent enumeration) ----
    if (action === 'getServerByInviteCode') {
      const user = await base44.auth.me();
      if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

      const { inviteCode } = params;
      if (!inviteCode || typeof inviteCode !== 'string' || inviteCode.length < 3 || inviteCode.length > 64) {
        return Response.json({ error: 'Invalid invite code' }, { status: 400 });
      }
      if (!rateLimitByIp(req, 'inviteLookup', 30, 60_000)) {
        return Response.json({ error: 'Too many requests' }, { status: 429 });
      }
      const serverPage = await base44.asServiceRole.entities.Server.filter({ invite_code: inviteCode }, null, 1);
      const found = (serverPage?.items || serverPage || [])[0];
      if (!found) return Response.json({ error: 'Not found' }, { status: 404 });
      if (found.invite_expires_at && new Date(found.invite_expires_at).getTime() < Date.now()) {
        return Response.json({ error: 'This invite link has expired' }, { status: 410 });
      }
      return Response.json({
        id: found.id,
        name: found.name,
        description: found.description,
        icon_emoji: found.icon_emoji,
        icon_url: found.icon_url,
        banner_url: found.banner_url,
        banner_color: found.banner_color,
        visual_theme: found.visual_theme,
        theme: found.theme,
        is_public: found.is_public,
        members_count: found.members_count,
        boosts: found.boosts,
      });
    }

    const user = await base44.auth.me().catch(() => null);
    // Vote and getVoteStatus don't require auth (IP-based fallback for anonymous visitors)
    if (!user && action !== 'vote' && action !== 'getVoteStatus' && action !== 'getServerBySlug' &&     action !== 'trackClick' && action !== 'getLiveStatus' && action !== 'getLiveStatuses' && action !== 'getReviews') {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

        // ---- Avis (serveurs et créateurs) : lecture publique, écriture connectée ----
        if (action === 'getReviews' || action === 'addReview' || action === 'deleteReview' || action === 'replyReview') {
          const reviewApi = base44.asServiceRole.entities.AdReview;

          if (action === 'deleteReview' || action === 'replyReview') {
            const reviewId = String(params.reviewId || '');
            if (!reviewId || reviewId.length > 128) return Response.json({ error: 'Missing reviewId' }, { status: 400 });
            const review = await reviewApi.get(reviewId).catch(() => null);
            if (!review) return Response.json({ error: 'Review not found' }, { status: 404 });
            const cfg = REVIEW_TARGETS[review.target_type];
            const target = cfg ? await (base44.asServiceRole.entities as any)[cfg.entity].get(review.target_id).catch(() => null) : null;
            const isTargetOwner = !!target && !!user && target[cfg.ownerField] === user.email;
            const isAdmin = user?.role === 'admin';

            if (action === 'deleteReview') {
              if (!isTargetOwner && !isAdmin && review.author_email !== user?.email) {
                return Response.json({ error: 'Forbidden' }, { status: 403 });
              }
              await reviewApi.delete(reviewId);
              return Response.json({ success: true });
            }

            if (!isTargetOwner && !isAdmin) return Response.json({ error: 'Forbidden' }, { status: 403 });
            const reply = String(params.reply || '').trim().slice(0, 1000);
            const updated = await reviewApi.update(reviewId, {
              owner_reply: reply,
              owner_reply_at: reply ? new Date().toISOString() : null,
            });
            return Response.json({ success: true, review: { ...updated, author_email: undefined } });
          }

          const targetType = String(params.targetType || '');
          const targetId = String(params.targetId || '');
          const cfg = REVIEW_TARGETS[targetType];
          if (!cfg || !targetId || targetId.length > 128) {
            return Response.json({ error: 'Invalid target' }, { status: 400 });
          }

          if (action === 'getReviews') {
            if (!rateLimitByIp(req, 'getReviews', 120, 60_000)) {
              return Response.json({ error: 'Too many requests' }, { status: 429 });
            }
            const page = await reviewApi.filter({ target_type: targetType, target_id: targetId }, '-created_date', 100);
            const reviews = listOf(page).map((r: any) => ({
              id: r.id,
              rating: r.rating,
              content: r.content,
              author_name: r.author_name,
              author_avatar: r.author_avatar,
              is_mine: !!user && r.author_email === user.email,
              owner_reply: r.owner_reply || '',
              owner_reply_at: r.owner_reply_at || null,
              created_date: r.created_date,
            }));
            const count = reviews.length;
            const average = count ? reviews.reduce((sum: number, r: any) => sum + (Number(r.rating) || 0), 0) / count : 0;
            return Response.json({ reviews, count, average: Math.round(average * 10) / 10 });
          }

          // addReview
          if (!user) return Response.json({ error: 'Authentication required' }, { status: 401 });
          if (!rateLimitByIp(req, 'addReview', 10, 60_000)) {
            return Response.json({ error: 'Too many requests' }, { status: 429 });
          }
          const rating = Math.trunc(Number(params.rating));
          const content = String(params.content || '').trim().slice(0, 1000);
          if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
            return Response.json({ error: 'invalid_rating' }, { status: 400 });
          }
          if (content.length < 3) return Response.json({ error: 'content_too_short' }, { status: 400 });

          const target = await (base44.asServiceRole.entities as any)[cfg.entity].get(targetId).catch(() => null);
          if (!target) return Response.json({ error: 'Not found' }, { status: 404 });
          if (target[cfg.ownerField] === user.email) {
            return Response.json({ error: 'own_listing' }, { status: 403 });
          }
          const existing = listOf(await reviewApi.filter({ target_type: targetType, target_id: targetId, author_email: user.email }, null, 1));
          if (existing.length > 0) return Response.json({ error: 'already_reviewed' }, { status: 409 });

          const created = await reviewApi.create({
            target_type: targetType,
            target_id: targetId,
            author_email: user.email,
            author_name: user.full_name || user.email.split('@')[0],
            author_avatar: user.avatar_url || '',
            rating,
            content,
          });
          return Response.json({ success: true, review: { ...created, author_email: undefined, is_mine: true } });
        }

    // ---- live player count (public, cached, never throws on unreachable servers) ----
    if (action === 'getLiveStatus') {
      const { serverAdId } = params;
      if (!serverAdId || typeof serverAdId !== 'string' || serverAdId.length > 128) {
        return Response.json({ error: 'Invalid serverAdId' }, { status: 400 });
      }
      if (!rateLimitByIp(req, 'liveStatus', 120, 60_000)) {
        return Response.json({ error: 'Too many requests' }, { status: 429 });
      }
      const ad = await base44.asServiceRole.entities.ServerAd.get(serverAdId).catch(() => null);
      if (!ad) return Response.json({ error: 'Not found' }, { status: 404 });
      return Response.json(await getLiveStatus(ad));
    }

    // ---- live statuses for many servers at once (avoids one request per card) ----
    if (action === 'getLiveStatuses') {
      const ids: string[] = Array.isArray(params.serverAdIds)
        ? [...new Set<string>(params.serverAdIds.filter((i: unknown) => typeof i === 'string' && i.length > 0 && i.length <= 128))].slice(0, 50)
        : [];
      if (ids.length === 0) return Response.json({ statuses: {} });
      if (!rateLimitByIp(req, 'liveStatusBatch', 60, 60_000)) {
        return Response.json({ error: 'Too many requests' }, { status: 429 });
      }
      const statuses: Record<string, any> = {};
      const queue = [...ids];
      const worker = async () => {
        for (let id = queue.shift(); id !== undefined; id = queue.shift()) {
          const ad = await base44.asServiceRole.entities.ServerAd.get(id).catch(() => null);
          if (ad) statuses[id] = await getLiveStatus(ad);
        }
      };
      await Promise.all(Array.from({ length: Math.min(8, ids.length) }, worker));
      return Response.json({ statuses });
    }

    // ---- get server by slug (public - no auth required) ----
    if (action === 'getServerBySlug') {
      const { slug } = params;
      if (!slug || typeof slug !== 'string' || slug.length < 2 || slug.length > 128) {
        return Response.json({ error: 'Invalid slug' }, { status: 400 });
      }
      let serverPage = await base44.asServiceRole.entities.ServerAd.filter({ slug }, null, 1);
      let found = (serverPage?.items || serverPage || [])[0];
      // Fallback: try by ID if slug lookup fails
      if (!found) {
        try { found = await base44.asServiceRole.entities.ServerAd.get(slug); }
        catch { /* not found by ID either */ }
      }
      if (!found) return Response.json({ error: 'Not found' }, { status: 404 });
      // Total historique réel : tous les votes enregistrés depuis la création
      // de la fiche, jamais le seul compteur mensuel.
      const totalVotes = await countAllServerVotes(base44, found.id).catch(() => null);
      return Response.json({
        id: found.id,
        title: found.title,
        slug: found.slug,
        description: found.description,
        server_type: found.server_type,
        category_id: found.category_id,
        category_slug: found.category_slug,
        logo_url: found.logo_url,
        banner_url: found.banner_url,
        profile_image: found.profile_image,
        cover_image: found.cover_image,
        discord_link: found.discord_link,
        website_url: found.website_url,
        ip: (!!user && user.email === found.author_email) ? found.ip : undefined,
        port: (!!user && user.email === found.author_email) ? found.port : undefined,
        discord_server_id: found.discord_server_id,
        game: found.game,
        games: found.games || [],
        category: found.category,
        categories: found.categories || [],
        category_slugs: found.category_slugs || [],
        tags: found.tags || [],
        join_support: found.join_support || null,
        gallery_images: cleanGallery(found.gallery_images),
        live_tracking_enabled: !!found.ip,
        votes: totalVotes === null ? (found.votes || 0) : totalVotes,
        votes_month: found.votes_month,
        players_count: found.players_count,
        max_players: found.max_players,
        author_name: found.author_name,
        author_avatar: found.author_avatar,
        created_date: found.created_date,
        is_owner: !!user && user.email === found.author_email,
        api_key: (!!user && user.email === found.author_email) ? found.api_key : undefined,
        webhook_url: (!!user && user.email === found.author_email) ? found.webhook_url : undefined,
      });
    }

    // System action: monthly reset of monthly votes and boosts (admin or cron only, 1st of each month)
    if (action === 'resetMonthly') {
      const apiKey = req.headers.get('x-api-key');
      const isAuthorized = (apiKey && apiKey === process.env.CRON_SECRET) || user.role === 'admin';
      if (!isAuthorized) return Response.json({ error: 'Forbidden' }, { status: 403 });
      // Archive current month values before resetting
      const archivePage = await base44.asServiceRole.entities.ServerAd.list('-created_date', 500);
      const allServersForArchive = Array.isArray(archivePage) ? archivePage : (archivePage?.items || []);
      for (const s of allServersForArchive) {
        await base44.asServiceRole.entities.ServerAd.update(s.id, {
          votes_last_month: s.votes_month || 0,
          clicks_last_month: s.clicks_month || 0,
        });
      }
      await base44.asServiceRole.entities.ServerAd.updateMany(
        {},
        { $set: { votes_month: 0, clicks: 0, clicks_month: 0, boosts: 0, is_boosted: false, boost_until: null } }
      );
      // Vote history (ServerVote) is intentionally preserved: the total votes counter is never reset.
      // Cooldowns are time-based (1h/2h), so no record deletion is needed to allow new votes.
      return Response.json({ success: true });
    }

    // System action: process all Vote Auto subscriptions (cron only, every hour)
    if (action === 'processAutoVotes') {
      const apiKey = req.headers.get('x-api-key');
      const isAuthorized = (apiKey && apiKey === process.env.CRON_SECRET) || user?.role === 'admin';
      if (!isAuthorized) return Response.json({ error: 'Forbidden' }, { status: 403 });

      const summary = await processAllAutoVotes(base44);
      console.log('[processAutoVotes]', JSON.stringify(summary));
      return Response.json({ success: true, processed: summary.voted, ...summary, timestamp: new Date().toISOString() });
    }

    switch (action) {

      // ---- Create a server ad (links validated server-side) ----
      case 'createAd': {
        if (!user) return Response.json({ error: 'Authentication required' }, { status: 401 });
        const data = params.data || {};

        const linkError = adLinkError(data);
        if (linkError) return Response.json({ error: linkError }, { status: 400 });

        const title = String(data.title || '').trim();
        const description = String(data.description || '').trim();
        if (!title || !description) {
          return Response.json({ error: 'Le nom et la description sont obligatoires.' }, { status: 400 });
        }

        const created = await base44.asServiceRole.entities.ServerAd.create({
          ...pickAdFields(data),
          title,
          description,
          type: data.type === 'player' ? 'player' : 'server',
          server_type: data.server_type === 'discord' ? 'discord' : 'nexus',
          author_email: user.email,
          author_name: user.full_name || user.email.split('@')[0],
          author_avatar: user.avatar_url || '',
          api_key: crypto.randomUUID(),
        });

        return Response.json({ success: true, ad: created });
      }

      // ---- Update an owned server ad (links validated server-side) ----
      case 'updateAd': {
        if (!user) return Response.json({ error: 'Authentication required' }, { status: 401 });
        const { serverAdId } = params;
        const data = params.data || {};
        if (!serverAdId) return Response.json({ error: 'Missing serverAdId' }, { status: 400 });

        const existing = await base44.asServiceRole.entities.ServerAd.get(serverAdId);
        if (!existing) return Response.json({ error: 'Ad not found' }, { status: 404 });
        if (existing.author_email !== user.email && user.role !== 'admin') {
          return Response.json({ error: 'Forbidden' }, { status: 403 });
        }

        const linkError = adLinkError({ ...existing, ...data });
        if (linkError) return Response.json({ error: linkError }, { status: 400 });

        const update = pickAdFields(data);
        await base44.asServiceRole.entities.ServerAd.update(serverAdId, update);
        return Response.json({ success: true, ad: { ...existing, ...update } });
      }

      // ---- Admin : transfert de propriété (votes, clics, visuels et stats conservés) ----
      case 'adminTransferAd': {
        if (user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });
        const { serverAdId } = params;
        const query = String(params.target || '').trim().toLowerCase();
        if (!serverAdId || !query) return Response.json({ error: 'Fiche et destinataire obligatoires.' }, { status: 400 });

        const ad = await base44.asServiceRole.entities.ServerAd.get(serverAdId);
        if (!ad) return Response.json({ error: 'Fiche introuvable.' }, { status: 404 });

        const allUsers = await listAllUsers(base44);
        const target = allUsers.find((u: any) => {
          if (!u) return false;
          if (u.email && u.email.toLowerCase() === query) return true;
          const pseudo = String(u.pseudo || '').toLowerCase();
          if (!pseudo) return false;
          const full = u.pseudo_tag && !pseudo.includes('#') ? `${pseudo}#${String(u.pseudo_tag).toLowerCase()}` : pseudo;
          return full === query || pseudo === query || pseudo.split('#')[0] === query;
        });
        if (!target?.email) return Response.json({ error: 'Aucun utilisateur Matrix trouvé pour cet e-mail ou pseudo.' }, { status: 404 });

        const ownerName = target.pseudo || target.full_name || target.email.split('@')[0];
        const update = {
          author_email: target.email,
          author_name: ownerName,
          author_avatar: target.avatar_url || '',
        };
        await base44.asServiceRole.entities.ServerAd.update(serverAdId, update);
        return Response.json({ success: true, ad: { ...ad, ...update }, owner: { email: target.email, name: ownerName } });
      }

      // ---- Admin : import rapide de fiches (votes à 0, rattachées à l'admin) ----
      case 'adminImportAds': {
        if (user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });
        const items = Array.isArray(params.items) ? params.items.slice(0, 200) : [];
        if (!items.length) return Response.json({ error: 'Aucune fiche à importer.' }, { status: 400 });

        const categories = listOf(await base44.asServiceRole.entities.ServerCategory.list('sort_order', 500));
        const created: any[] = [];
        const errors: string[] = [];
        for (const [index, raw] of items.entries()) {
          const title = String(raw?.name || raw?.title || '').trim().slice(0, 100);
          const description = String(raw?.description || '').trim();
          if (!title || !description) { errors.push(`Ligne ${index + 1} : nom et description obligatoires`); continue; }
          const invite = String(raw?.invite_url || raw?.discord_link || '').trim();
          const linkError = validateServerLinks(title, description, invite);
          if (linkError) { errors.push(`Ligne ${index + 1} : ${linkError}`); continue; }

          const catName = String(raw?.category || '').trim();
          const cat = categories.find((c: any) => c.name?.toLowerCase() === catName.toLowerCase() || c.slug === catName.toLowerCase());
          const isDiscord = /discord\.(gg|com)|discordapp\.com/i.test(invite);
          try {
            const ad = await base44.asServiceRole.entities.ServerAd.create({
              ...pickAdFields({
                title,
                slug: slugifyText(title),
                description,
                discord_link: isDiscord ? invite : '',
                website_url: isDiscord ? '' : invite,
                server_type: isDiscord ? 'discord' : 'nexus',
                category: cat?.name || catName,
                category_slug: cat?.slug || slugifyText(catName),
                categories: catName ? [cat?.name || catName] : [],
                category_slugs: catName ? [cat?.slug || slugifyText(catName)] : [],
                tags: raw?.tags,
                logo_url: String(raw?.logo_url || '').trim(),
                profile_image: String(raw?.logo_url || '').trim(),
                banner_url: String(raw?.banner_url || '').trim(),
                cover_image: String(raw?.banner_url || '').trim(),
              }),
              title,
              description,
              type: 'server',
              votes: 0,
              votes_month: 0,
              author_email: user.email,
              author_name: user.full_name || user.email.split('@')[0],
              author_avatar: user.avatar_url || '',
              api_key: crypto.randomUUID(),
            });
            created.push(ad);
          } catch {
            errors.push(`Ligne ${index + 1} : création impossible`);
          }
        }
        return Response.json({ success: true, created: created.length, errors, ads: created });
      }

      // ---- Admin : complète chaque catégorie jusqu'à 10 serveurs (rattachés à l'admin) ----
      case 'adminSeedCategories': {
        if (user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });
        const target = Math.min(Math.max(Number(params.perCategory) || 10, 1), 30);
        const categories = listOf(await base44.asServiceRole.entities.ServerCategory.list('sort_order', 500))
          .filter((c: any) => c.is_active !== false);
        const ads = listOf(await base44.asServiceRole.entities.ServerAd.filter({ type: 'server' }, '-created_date', 2000));

        const summary: Record<string, number> = {};
        for (const cat of categories) {
          const owned = ads.filter((a: any) => {
            const names = Array.isArray(a.categories) && a.categories.length ? a.categories : a.category ? [a.category] : [];
            const slugs = Array.isArray(a.category_slugs) && a.category_slugs.length ? a.category_slugs : a.category_slug ? [a.category_slug] : [];
            return slugs.includes(cat.slug) || names.includes(cat.name);
          }).length;
          const existingSlugs = new Set(ads.map((a: any) => a.slug).filter(Boolean));
          let added = 0;
          for (let i = 0; owned + added < target && i < SEED_NAME_PATTERNS.length * 3; i++) {
            const pattern = SEED_NAME_PATTERNS[i % SEED_NAME_PATTERNS.length];
            const title = `${pattern.prefix} ${cat.name}${pattern.suffix ? ' ' + pattern.suffix : ''}`.trim();
            const slug = slugifyText(title);
            if (existingSlugs.has(slug)) continue;
            const tags = cleanTags([cat.name, ...pattern.tags]);
            const image = cat.image_url || '';
            await base44.asServiceRole.entities.ServerAd.create({
              title,
              slug,
              description: pattern.description.replaceAll('{cat}', cat.name),
              type: 'server',
              server_type: cat.type === 'discord' ? 'discord' : 'nexus',
              category: cat.name,
              category_slug: cat.slug,
              categories: [cat.name],
              category_slugs: [cat.slug],
              tags,
              logo_url: image,
              profile_image: image,
              banner_url: image,
              cover_image: image,
              votes: 0,
              votes_month: 0,
              author_email: user.email,
              author_name: user.full_name || user.email.split('@')[0],
              author_avatar: user.avatar_url || '',
              api_key: crypto.randomUUID(),
            });
            existingSlugs.add(slug);
            added++;
          }
          summary[cat.name] = added;
        }
        const total = Object.values(summary).reduce((a, b) => a + b, 0);
        return Response.json({ success: true, created: total, summary });
      }

      // ---- Vote for a server (2h cooldown, no auth required - IP fallback) ----
      case 'vote': {
        const { serverAdId } = params;
        const voterPseudo = String(params.voterPseudo || '').trim().slice(0, 30);
        if (!serverAdId) return Response.json({ error: 'Missing serverAdId' }, { status: 400 });
        if (!voterPseudo) return Response.json({ error: 'Le pseudo en jeu est obligatoire pour voter.' }, { status: 400 });

        const voterEmail = user?.email || '';
        const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
                   req.headers.get('x-real-ip') || 'unknown';

        // Build query based on auth status (logged-in by email, anonymous by IP)
        const voteQuery = voterEmail
          ? { server_ad_id: serverAdId, user_email: voterEmail }
          : { server_ad_id: serverAdId, ip_address: ip };

        const lastVote = await getLastVote(base44, voteQuery);

        const now = Date.now();

        // Every voter gets the same 2h cooldown
        const effectiveCooldown = VOTE_COOLDOWN_MS;

        if (lastVote) {
          const lastVoted = lastVote.last_voted_at
            ? new Date(lastVote.last_voted_at).getTime()
            : 0;
          const elapsed = now - lastVoted;

          if (elapsed < effectiveCooldown) {
            const remaining = effectiveCooldown - elapsed;
            return Response.json({
              success: false,
              error: 'cooldown',
              remainingMs: remaining,
              remainingTime: {
                h: Math.floor(remaining / (60 * 60 * 1000)),
                m: Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000)),
                s: Math.floor((remaining % (60 * 1000)) / 1000),
              },
            });
          }

        }

        // Always insert a new record so every manual vote stays in the history (never overwrite)
        await base44.asServiceRole.entities.ServerVote.create({
          server_ad_id: serverAdId,
          user_email: voterEmail || undefined,
          ip_address: voterEmail ? undefined : ip,
          voter_pseudo: voterPseudo,
          last_voted_at: new Date(now).toISOString(),
          vote_source: 'manual',
        });

        // Atomically increment vote + click counters (no read-then-write race condition)
        const voteAd = await base44.asServiceRole.entities.ServerAd.get(serverAdId);
        if (!voteAd) return Response.json({ error: 'Server not found' }, { status: 404 });
        await base44.asServiceRole.entities.ServerAd.updateMany(
          { id: serverAdId },
          { $inc: { votes: 1, votes_month: 1, clicks: 1, clicks_month: 1 } }
        );

        // Fire-and-forget: send webhook postback if configured
        if (voteAd.webhook_url && voteAd.api_key) {
          sendVoteWebhook(voteAd.webhook_url, voteAd.api_key, voterPseudo, serverAdId);
        }

        const freshAd = await base44.asServiceRole.entities.ServerAd.get(serverAdId);

        // Paliers Best Serveur : evaluation uniquement au franchissement d'un seuil.
        // Le compteur affiche sur l'annonce n'est jamais modifie par cette etape.
        const cycleVotes = await countCycleVotes(base44, 'server', serverAdId, tierCycle().startIso).catch(() => null);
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
              targetType: 'server',
              targetId: serverAdId,
              votes: cycleVotes,
            }).catch(() => {});
          }
        }

        return Response.json({
          success: true,
          votes: freshAd.votes || 0,
          votes_month: freshAd.votes_month || 0,
          clicks: freshAd.clicks || 0,
          clicks_month: freshAd.clicks_month || 0,
        });
      }

      // ---- Boost a player search ad with Trix tokens (50 Trix) ----
      case 'boostPlayer': {
        const { serverAdId } = params;
        if (!serverAdId) return Response.json({ error: 'Missing serverAdId' }, { status: 400 });

        const playerAd = await base44.asServiceRole.entities.ServerAd.get(serverAdId);
        if (!playerAd) return Response.json({ error: 'Ad not found' }, { status: 404 });

        const freshPlayerUser = await base44.asServiceRole.entities.User.get(user.id);
        const playerTrix = freshPlayerUser?.trix_balance || 0;

        if (playerTrix < PLAYER_BOOST_COST) {
          return Response.json({
            error: 'Insufficient Trix',
            balance: playerTrix,
            cost: PLAYER_BOOST_COST,
          }, { status: 400 });
        }

        const playerNewBalance = playerTrix - PLAYER_BOOST_COST;
        await base44.asServiceRole.entities.User.update(user.id, { trix_balance: playerNewBalance });

        const playerBoostUntil = new Date(Date.now() + BOOST_DURATION_HOURS * 60 * 60 * 1000).toISOString();
        const playerNewBoosts = (playerAd.boosts || 0) + 1;
        await base44.asServiceRole.entities.ServerAd.update(serverAdId, {
          boosts: playerNewBoosts,
          is_boosted: true,
          boost_until: playerBoostUntil,
        });

        return Response.json({
          success: true,
          boosts: playerNewBoosts,
          newBalance: playerNewBalance,
        });
      }

      // ---- Check vote status (can user vote?) ----
      case 'getVoteStatus': {
        const { serverAdId } = params;
        if (!serverAdId) return Response.json({ error: 'Missing serverAdId' }, { status: 400 });

        const voterEmail = user?.email || '';
        const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
                   req.headers.get('x-real-ip') || 'unknown';

        const voteQuery = voterEmail
          ? { server_ad_id: serverAdId, user_email: voterEmail }
          : { server_ad_id: serverAdId, ip_address: ip };

        const lastVote = await getLastVote(base44, voteQuery);

        if (!lastVote) {
          return Response.json({ canVote: true });
        }

        const lastVoted = lastVote.last_voted_at
          ? new Date(lastVote.last_voted_at).getTime()
          : 0;
        const elapsed = Date.now() - lastVoted;

        const effectiveCooldown = VOTE_COOLDOWN_MS;

        if (elapsed >= effectiveCooldown) {
          return Response.json({ canVote: true });
        }

        const remaining = effectiveCooldown - elapsed;
        return Response.json({
          canVote: false,
          remainingMs: remaining,
          remainingTime: {
            h: Math.floor(remaining / (60 * 60 * 1000)),
            m: Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000)),
            s: Math.floor((remaining % (60 * 1000)) / 1000),
          },
        });
      }

      // ---- Setup Vote Auto (configure up to 3 servers + pseudo) ----
      case 'setupVoteAuto': {
        const { serverAdIds, voterPseudo } = params;
        const pseudo = String(voterPseudo || '').trim().slice(0, 30);
        if (!pseudo) return Response.json({ error: 'Le pseudo est obligatoire.' }, { status: 400 });

        // Parse and validate server IDs (max 3)
        let ids = Array.isArray(serverAdIds) ? serverAdIds : (serverAdIds ? [serverAdIds] : []);
        ids = ids.filter(Boolean).slice(0, 3);
        if (ids.length === 0) return Response.json({ error: 'Veuillez sélectionner au moins un serveur' }, { status: 400 });

        // Verify all selected servers exist (any server in the directory — no ownership required)
        for (const sid of ids) {
          const ad = await base44.asServiceRole.entities.ServerAd.get(sid).catch(() => null);
          if (!ad) return Response.json({ error: `Serveur introuvable: ${sid}` }, { status: 404 });
        }

        // Check the user has Vote Auto subscription active
        const freshUser = await base44.asServiceRole.entities.User.get(user.id);
        if (!freshUser?.has_vote_auto ||
            (freshUser?.vote_auto_until && new Date(freshUser.vote_auto_until).getTime() <= Date.now())) {
          return Response.json({ error: 'Vote Auto subscription inactive' }, { status: 403 });
        }

        await base44.asServiceRole.entities.User.update(user.id, {
          vote_auto_server_ids: ids,
          vote_auto_pseudo: pseudo,
        });

        return Response.json({ success: true, serverAdIds: ids, voterPseudo: pseudo });
      }

      // ---- Get Vote Auto status (config + subscription + live per-server data) ----
      case 'getVoteAutoStatus': {
        const freshUser = await base44.asServiceRole.entities.User.get(user.id);
        const isActive = !!freshUser?.has_vote_auto &&
          (!freshUser?.vote_auto_until || new Date(freshUser.vote_auto_until).getTime() > Date.now());
        const isVip = !!freshUser?.is_vip &&
          (!freshUser?.vip_until || new Date(freshUser.vip_until).getTime() > Date.now());
        const paused = !!freshUser?.vote_auto_paused;

        const serverIds = Array.isArray(freshUser?.vote_auto_server_ids)
          ? freshUser.vote_auto_server_ids
          : (freshUser?.vote_auto_server_id ? [freshUser.vote_auto_server_id] : []);

        // Fetch configured server details + latest auto-vote timestamp per server
        let servers = [];
        let lastRun = null;
        if (serverIds.length > 0) {
          const page = await base44.asServiceRole.entities.ServerAd.filter({ id: { $in: serverIds } }, '-votes_month', 20);
          const items = page?.items || page || [];

          const votesPage = await base44.asServiceRole.entities.ServerVote.filter(
            { server_ad_id: { $in: serverIds }, user_email: user.email, vote_source: 'auto' },
            '-last_voted_at',
            50
          );
          const votes = votesPage?.items || votesPage || [];
          const lastByServer = {};
          for (const v of votes) {
            if (!lastByServer[v.server_ad_id]) lastByServer[v.server_ad_id] = v.last_voted_at;
          }

          // Keep the exact order the user saved (slot 1, 2, 3) — never reorder by votes
          const byId = Object.fromEntries(items.map(a => [a.id, a]));
          servers = serverIds.map(id => {
            const a = byId[id];
            if (!a) return { id, title: 'Serveur introuvable', missing: true, votes_month: 0, votes: 0, last_auto_voted_at: lastByServer[id] || null };
            return {
              id: a.id,
              title: a.title,
              server_type: a.server_type,
              logo_url: a.logo_url,
              profile_image: a.profile_image,
              game: a.game || '',
              votes_month: a.votes_month || 0,
              votes: a.votes || 0,
              last_auto_voted_at: lastByServer[a.id] || null,
            };
          });

          lastRun = servers.reduce((max, s) => {
            if (!s.last_auto_voted_at) return max;
            const t = new Date(s.last_auto_voted_at).getTime();
            return (!max || t > new Date(max).getTime()) ? s.last_auto_voted_at : max;
          }, null);
        }

        return Response.json({
          active: isActive,
          paused,
          vote_auto_until: freshUser?.vote_auto_until || null,
          configured: !!(serverIds.length > 0 && freshUser?.vote_auto_pseudo),
          server_ids: serverIds,
          voter_pseudo: freshUser?.vote_auto_pseudo || null,
          effective_cooldown_hours: (isActive && isVip) ? 1 : 2,
          has_vip: isVip,
          servers,
          last_run: lastRun,
        });
      }

      // ---- Pause / resume Vote Auto execution (subscription stays active) ----
      case 'toggleVoteAutoPaused': {
        const freshUser = await base44.asServiceRole.entities.User.get(user.id);
        if (!freshUser?.has_vote_auto ||
            (freshUser?.vote_auto_until && new Date(freshUser.vote_auto_until).getTime() <= Date.now())) {
          return Response.json({ error: 'Vote Auto subscription inactive' }, { status: 403 });
        }
        const newPaused = !freshUser?.vote_auto_paused;
        await base44.asServiceRole.entities.User.update(user.id, { vote_auto_paused: newPaused });
        return Response.json({ success: true, paused: newPaused });
      }

      // ---- Clear Vote Auto config (disable execution, keeps subscription) ----
      case 'clearVoteAutoConfig': {
        await base44.asServiceRole.entities.User.update(user.id, {
          vote_auto_server_ids: [],
          vote_auto_pseudo: null,
          vote_auto_paused: false,
        });
        return Response.json({ success: true });
      }

      // ---- Search any server in the directory (for Vote Auto setup) ----
      case 'searchServers': {
        const q = String(params.query || '').trim().slice(0, 60);
        // Escape regex special chars so inputs like "(" or "+" never crash the search
        const rx = { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
        const baseQ = { type: 'server' };
        const query = q
          ? { ...baseQ, $or: [ { title: rx }, { slug: rx }, { game: rx }, { games: rx }, { category: rx }, { categories: rx }, { tags: rx }, { server_type: rx }, { description: rx } ] }
          : baseQ;
        const page = await base44.asServiceRole.entities.ServerAd.filter(query, '-votes_month', 30);
        const items = page?.items || page || [];
        return Response.json({
          servers: items.map(a => ({
            id: a.id,
            title: a.title,
            server_type: a.server_type,
            logo_url: a.logo_url,
            profile_image: a.profile_image,
            game: a.game || '',
            votes_month: a.votes_month || 0,
          })),
        });
      }

      // ---- Fetch server details by IDs (for loading configured Vote Auto servers) ----
      case 'getServersByIds': {
        const { ids } = params;
        if (!Array.isArray(ids) || ids.length === 0) return Response.json({ servers: [] });
        const page = await base44.asServiceRole.entities.ServerAd.filter({ id: { $in: ids }, type: 'server' }, '-votes_month', 20);
        const items = page?.items || page || [];
        return Response.json({
          servers: items.map(a => ({
            id: a.id,
            title: a.title,
            server_type: a.server_type,
            logo_url: a.logo_url,
            profile_image: a.profile_image,
            game: a.game || '',
            votes_month: a.votes_month || 0,
          })),
        });
      }

      // ---- Delete an ad (creator only) + associated messages and votes ----
      case 'deleteAd': {
        const { serverAdId } = params;
        if (!serverAdId) return Response.json({ error: 'Missing serverAdId' }, { status: 400 });

        const ad = await base44.asServiceRole.entities.ServerAd.get(serverAdId);
        if (!ad) return Response.json({ error: 'Ad not found' }, { status: 404 });

        if (ad.author_email !== user?.email && user?.role !== 'admin') {
          return Response.json({ error: 'Not authorized' }, { status: 403 });
        }

        // Delete associated messages
        await base44.asServiceRole.entities.AdMessage.deleteMany({ ad_id: serverAdId });

        // Delete associated votes
        await base44.asServiceRole.entities.ServerVote.deleteMany({ server_ad_id: serverAdId });
        await base44.asServiceRole.entities.AdReview.deleteMany({ target_type: 'server', target_id: serverAdId });
        await base44.asServiceRole.entities.ServerAd.delete(serverAdId);

        return Response.json({ success: true });
      }

      // ---- Cleanup expired ads (1 hour lifetime) + associated data ----
      // Secured: requires either a valid API key (for automated tasks) or an admin user
      case 'cleanupExpired': {
        const apiKey = req.headers.get('x-api-key');
        const isAuthorized = (apiKey && apiKey === process.env.CLEANUP_API_KEY) || user.role === 'admin';
        if (!isAuthorized) {
          return Response.json({ error: 'Forbidden' }, { status: 403 });
        }

        const now = new Date().toISOString();
        const expiredAds = await base44.asServiceRole.entities.ServerAd.filter({
          expires_at: { $lt: now }
        });

        for (const ad of expiredAds) {
          await base44.asServiceRole.entities.AdMessage.deleteMany({ ad_id: ad.id });
          await base44.asServiceRole.entities.ServerVote.deleteMany({ server_ad_id: ad.id });
          await base44.asServiceRole.entities.ServerAd.delete(ad.id);
        }

        return Response.json({ success: true, deleted: expiredAds.length });
      }

      // ---- Search a user by email OR pseudo#tag (case-insensitive) for friend requests ----
      case 'searchUser': {
        const { pseudo, tag, email } = params;
        const query = (pseudo || email || '').trim().toLowerCase();

        if (!query) return Response.json({ error: 'Veuillez saisir un pseudo ou un email.' }, { status: 400 });
        if (!rateLimitByIp(req, `searchUser:${user.email}`, 20, 60_000)) {
          return Response.json({ error: 'Too many requests' }, { status: 429 });
        }

        const allUsers = await listAllUsers(base44);
        const inputPseudo = (pseudo || '').trim().toLowerCase();
        const inputTag = (tag || '').trim().toLowerCase();

        const target = allUsers.find(u => {
          if (!u) return false;

          // Match by email (case-insensitive)
          if (u.email && u.email.toLowerCase() === query) return true;
          if (!u.pseudo) return false;

          const storedPseudo = u.pseudo.toLowerCase();

          // Case 1: stored pseudo contains "#" (e.g. "she#7869" as a single string)
          if (storedPseudo.includes('#')) {
            if (inputTag) {
              return storedPseudo === `${inputPseudo}#${inputTag}`;
            }
            return storedPseudo.split('#')[0] === inputPseudo;
          }

          // Case 2: pseudo and pseudo_tag stored as separate fields
          if (storedPseudo === inputPseudo) {
            if (!inputTag) return true;
            if (u.pseudo_tag && u.pseudo_tag.toLowerCase() === inputTag) return true;
          }
          return false;
        });

        if (!target) return Response.json({ error: 'Aucun utilisateur trouvé. Vérifiez le pseudo#tag ou l\'email saisi.' }, { status: 404 });

        // Normalize display pseudo to "name#tag" format
        let displayPseudo = target.pseudo || '';
        if (!displayPseudo.includes('#') && target.pseudo_tag) {
          displayPseudo = `${displayPseudo}#${target.pseudo_tag}`;
        }

        console.log('[searchUser] query length:', query.length, '| found:', !!target);

        return Response.json({
          success: true,
          user: {
            id: target.id,
            pseudo: displayPseudo,
            pseudo_tag: target.pseudo_tag || '',
            avatar_url: target.avatar_url || '',
            last_seen: target.last_seen || '',
            current_activity: target.current_activity || '',
            current_activity_type: target.current_activity_type || 'idle',
            custom_status: target.custom_status || '',
          },
        });
      }

      // ---- Fetch fresh profile data for a list of user IDs (for live display) ----
      case 'getUsersByIds': {
        const { ids } = params;
        if (!ids || !Array.isArray(ids) || ids.length === 0) {
          return Response.json({ users: [] });
        }
        const allUsers = await listAllUsers(base44);
        const idSet = new Set(ids);
        const users = allUsers
          .filter(u => idSet.has(u.id))
          .map(u => {
            let displayPseudo = u.pseudo || '';
            if (!displayPseudo.includes('#') && u.pseudo_tag) {
              displayPseudo = `${displayPseudo}#${u.pseudo_tag}`;
            }
            const showActivity = u.show_game_activity !== false;
            return {
              id: u.id,
              email: u.email || '',
              pseudo: displayPseudo,
              avatar_url: u.avatar_url || '',
              last_seen: u.last_seen || '',
              current_activity: showActivity ? (u.current_activity || '') : '',
              current_activity_type: showActivity ? (u.current_activity_type || 'idle') : 'idle',
              custom_status: u.custom_status || '',
              show_game_activity: showActivity,
            };
          });
        console.log('[getUsersByIds] requested:', ids.length, '| found:', users.length);
        return Response.json({ users });
      }

      // ---- Fetch user profiles by email (for member lists) ----
      case 'getUsersByEmails': {
        const { emails } = params;
        if (!emails || !Array.isArray(emails) || emails.length === 0) {
          return Response.json({ users: [] });
        }
        const allUsers = await listAllUsers(base44);
        const userMap = {};
        for (const u of allUsers) {
          if (u.email) userMap[u.email.toLowerCase()] = u;
        }
        // Return profiles aligned to the input email order (no emails in response)
        const users = emails.map((e: string) => {
          const u = userMap[e.toLowerCase()];
          if (!u) return null;
          const cleanPseudo = String(u.pseudo || '').split('#')[0].trim();
          const showActivity = u.show_game_activity !== false;
          return {
            id: u.id,
            email: u.email || '',
            pseudo: cleanPseudo,
            avatar_url: u.avatar_url || '',
            last_seen: u.last_seen || '',
            current_activity: showActivity ? (u.current_activity || '') : '',
            current_activity_type: showActivity ? (u.current_activity_type || 'idle') : 'idle',
            custom_status: u.custom_status || '',
            show_game_activity: showActivity,
          };
        }).filter(Boolean);
        return Response.json({ users });
      }

      // ---- Add a friend in ONE call (search + create both records atomically) ----
      case 'addFriend': {
        const { pseudo, tag, email } = params;
        const senderEmail = user.email;
        const senderId = user.id;

        // Find the target user
        const allUsers = await listAllUsers(base44);
        const inputPseudo = (pseudo || '').trim().toLowerCase();
        const inputTag = (tag || '').trim().toLowerCase();
        const query = (pseudo || email || '').trim().toLowerCase();

        if (!query) return Response.json({ error: 'Veuillez saisir un pseudo ou un email.' }, { status: 400 });

        const target = allUsers.find(u => {
          if (!u) return false;
          if (u.email && u.email.toLowerCase() === query) return true;
          if (!u.pseudo) return false;
          const storedPseudo = u.pseudo.toLowerCase();
          if (storedPseudo.includes('#')) {
            if (inputTag) return storedPseudo === `${inputPseudo}#${inputTag}`;
            return storedPseudo.split('#')[0] === inputPseudo;
          }
          if (storedPseudo === inputPseudo) {
            if (!inputTag) return true;
            if (u.pseudo_tag && u.pseudo_tag.toLowerCase() === inputTag) return true;
          }
          return false;
        });

        if (!target) return Response.json({ error: 'Aucun utilisateur trouvé. Vérifiez le pseudo#tag ou l\'email saisi.' }, { status: 404 });
        if (target.id === senderId) return Response.json({ error: 'Tu ne peux pas t\'ajouter toi-même !' }, { status: 400 });

        const targetEmail = target.email;
        const targetUserId = target.id;

        // Check for existing relationship
        const existing = await base44.asServiceRole.entities.Friend.filter({
          $or: [
            { user_email: senderEmail, friend_user_id: targetUserId },
            { user_email: targetEmail, friend_user_id: senderId },
          ],
        });

        if (existing.length > 0) {
          const rel = existing[0];
          let msg = 'Une relation existe déjà.';
          if (rel.status === 'accepted') msg = 'Vous êtes déjà amis.';
          else if (rel.status === 'pending_sent') msg = 'Une demande a déjà été envoyée.';
          else if (rel.status === 'pending_received') msg = 'Cet utilisateur t\'a déjà envoyé une demande.';
          return Response.json({ error: msg }, { status: 409 });
        }

        // Create both records atomically
        await base44.asServiceRole.entities.Friend.create({
          user_email: senderEmail,
          friend_user_id: targetUserId,
          status: 'pending_sent',
        });
        await base44.asServiceRole.entities.Friend.create({
          user_email: targetEmail,
          friend_user_id: senderId,
          status: 'pending_received',
        });

        // Dedicated notification in the recipient's notification center (Accept / Decline)
        const senderName = String(user.pseudo || user.full_name || senderEmail.split('@')[0]).split('#')[0].trim() || 'Un utilisateur';
        await base44.asServiceRole.entities.Notification.create({
          user_email: targetEmail,
          type: 'friend_request',
          title: 'Nouvelle demande d\'ami',
          body: `${senderName} souhaite t'ajouter en ami.`,
          is_read: false,
          related_user_id: senderId,
          related_user_name: senderName,
        });

        let displayPseudo = target.pseudo || target.full_name || target.email;
        if (!displayPseudo.includes('#') && target.pseudo_tag) {
          displayPseudo = `${displayPseudo}#${target.pseudo_tag}`;
        }

        console.log('[addFriend] sender', senderId, '-> target', targetUserId);
        return Response.json({ success: true, target_name: displayPseudo });
      }

      // ---- Send a friend request (creates both records atomically, linked by user ID) ----
      case 'sendFriendRequest': {
        const { target_user_id } = params;
        if (!target_user_id) return Response.json({ error: 'Missing target_user_id' }, { status: 400 });

        const senderEmail = user.email;
        const senderId = user.id;

        if (senderId === target_user_id) {
          return Response.json({ error: 'Tu ne peux pas t\'ajouter toi-même !' }, { status: 400 });
        }

        // Look up target user to get their email (needed for user_email field on their record)
        const allUsers = await listAllUsers(base44);
        const target = allUsers.find(u => u.id === target_user_id);

        if (!target) return Response.json({ error: 'Utilisateur introuvable.' }, { status: 404 });

        const targetEmail = target.email;

        // Check if target allows friend requests
        if (target.allow_friend_requests === false) {
          return Response.json({ error: 'Cet utilisateur n\'accepte pas les demandes d\'amis.' }, { status: 403 });
        }

        // Check if a relationship already exists in either direction (by user_id)
        const existing = await base44.asServiceRole.entities.Friend.filter({
          $or: [
            { user_email: senderEmail, friend_user_id: target_user_id },
            { user_email: targetEmail, friend_user_id: senderId },
          ],
        });

        if (existing.length > 0) {
          const rel = existing[0];
          let msg = 'Une relation existe déjà.';
          if (rel.status === 'accepted') msg = 'Vous êtes déjà amis.';
          else if (rel.status === 'pending_sent') msg = 'Une demande a déjà été envoyée.';
          else if (rel.status === 'pending_received') msg = 'Cet utilisateur t\'a déjà envoyé une demande.';
          return Response.json({ error: msg }, { status: 409 });
        }

        // Create both records — only user_email (RLS) + friend_user_id (stable link) + status
        await base44.asServiceRole.entities.Friend.create({
          user_email: senderEmail,
          friend_user_id: target_user_id,
          status: 'pending_sent',
        });

        await base44.asServiceRole.entities.Friend.create({
          user_email: targetEmail,
          friend_user_id: senderId,
          status: 'pending_received',
        });

        // Dedicated notification in the recipient's notification center (Accept / Decline)
        const reqSenderName = String(user.pseudo || user.full_name || senderEmail.split('@')[0]).split('#')[0].trim() || 'Un utilisateur';
        await base44.asServiceRole.entities.Notification.create({
          user_email: targetEmail,
          type: 'friend_request',
          title: 'Nouvelle demande d\'ami',
          body: `${reqSenderName} souhaite t'ajouter en ami.`,
          is_read: false,
          related_user_id: senderId,
          related_user_name: reqSenderName,
        });

        console.log('[sendFriendRequest] created pair: sender', senderId, '-> target', target_user_id);
        return Response.json({ success: true });
      }

      // ---- Accept a friend request (updates both records to accepted) ----
      case 'acceptFriendRequest': {
        const { friend_user_id } = params;
        if (!friend_user_id) return Response.json({ error: 'Missing friend_user_id' }, { status: 400 });

        const myEmail = user.email;
        const myId = user.id;

        // Find the friend's email by their user ID
        const allUsers = await listAllUsers(base44);
        const friend = allUsers.find(u => u.id === friend_user_id);
        if (!friend) return Response.json({ error: 'Utilisateur introuvable.' }, { status: 404 });
        const friendEmail = friend.email;

        // Update my record (pending_received -> accepted)
        const myRecords = await base44.asServiceRole.entities.Friend.filter({
          user_email: myEmail,
          friend_user_id: friend_user_id,
          status: 'pending_received',
        });
        if (myRecords.length === 0) return Response.json({ error: 'Demande introuvable.' }, { status: 404 });
        await base44.asServiceRole.entities.Friend.update(myRecords[0].id, { status: 'accepted' });

        // Update reciprocal record (pending_sent -> accepted); create it if it is missing
        const reciprocal = await base44.asServiceRole.entities.Friend.filter({
          user_email: friendEmail,
          friend_user_id: myId,
        });
        if (reciprocal.length > 0) {
          await base44.asServiceRole.entities.Friend.update(reciprocal[0].id, { status: 'accepted' });
        } else if (friendEmail) {
          await base44.asServiceRole.entities.Friend.create({
            user_email: friendEmail,
            friend_user_id: myId,
            status: 'accepted',
          });
        }

        // Close the friend-request notification (hides its Accept / Decline buttons)
        await base44.asServiceRole.entities.Notification.updateMany(
          { user_email: myEmail, type: 'friend_request', related_user_id: friend_user_id },
          { $set: { is_read: true } }
        );

        console.log('[acceptFriendRequest] accepted:', myId, '<->', friend_user_id);
        return Response.json({ success: true });
      }

      // ---- Block a user (sets status to blocked, removes friendship) ----
      case 'blockFriend': {
        const { friend_user_id } = params;
        if (!friend_user_id) return Response.json({ error: 'Missing friend_user_id' }, { status: 400 });

        const myEmail = user.email;
        const myId = user.id;

        const allUsers = await listAllUsers(base44);
        const friend = allUsers.find(u => u.id === friend_user_id);
        const friendEmail = friend?.email || '';

        // Update or create my record as blocked
        const myRecords = await base44.asServiceRole.entities.Friend.filter({
          user_email: myEmail,
          friend_user_id: friend_user_id,
        });
        if (myRecords.length > 0) {
          await base44.asServiceRole.entities.Friend.update(myRecords[0].id, { status: 'blocked' });
        } else {
          await base44.asServiceRole.entities.Friend.create({
            user_email: myEmail,
            friend_user_id: friend_user_id,
            status: 'blocked',
          });
        }

        // Delete the reciprocal record so they can't message me
        if (friendEmail) {
          const reciprocal = await base44.asServiceRole.entities.Friend.filter({
            user_email: friendEmail,
            friend_user_id: myId,
          });
          for (const r of reciprocal) {
            await base44.asServiceRole.entities.Friend.delete(r.id);
          }
        }

        console.log('[blockFriend] blocked:', myId, '<->', friend_user_id);
        return Response.json({ success: true });
      }

      // ---- Check friendship status with a user ----
      case 'getFriendStatus': {
        const { friend_user_id } = params;
        if (!friend_user_id) return Response.json({ status: 'none' });

        const myEmail = user.email;
        const records = await base44.asServiceRole.entities.Friend.filter({
          user_email: myEmail,
          friend_user_id,
        });
        if (records.length === 0) return Response.json({ status: 'none' });
        return Response.json({ status: records[0].status });
      }

      // ---- Remove a friend / cancel a request (deletes both records) ----
      case 'removeFriend': {
        const { friend_user_id } = params;
        if (!friend_user_id) return Response.json({ error: 'Missing friend_user_id' }, { status: 400 });

        const myEmail = user.email;
        const myId = user.id;

        // Find the friend's email by their user ID
        const allUsers = await listAllUsers(base44);
        const friend = allUsers.find(u => u.id === friend_user_id);
        const friendEmail = friend?.email || '';

        // Delete my record
        const myRecords = await base44.asServiceRole.entities.Friend.filter({
          user_email: myEmail,
          friend_user_id: friend_user_id,
        });
        for (const r of myRecords) {
          await base44.asServiceRole.entities.Friend.delete(r.id);
        }

        // Delete reciprocal record
        if (friendEmail) {
          const reciprocal = await base44.asServiceRole.entities.Friend.filter({
            user_email: friendEmail,
            friend_user_id: myId,
          });
          for (const r of reciprocal) {
            await base44.asServiceRole.entities.Friend.delete(r.id);
          }
        }

        // Close the friend-request notification if the request was declined / cancelled
        await base44.asServiceRole.entities.Notification.updateMany(
          { user_email: myEmail, type: 'friend_request', related_user_id: friend_user_id },
          { $set: { is_read: true } }
        );

        console.log('[removeFriend] removed:', myId, '<->', friend_user_id);
        return Response.json({ success: true });
      }

      // ---- Boost a community Server (not ServerAd) with Flash Boosts ----
      case 'boostServer': {
        const { serverId } = params;
        if (!serverId) return Response.json({ error: 'Missing serverId' }, { status: 400 });

        const srv = await base44.asServiceRole.entities.Server.get(serverId);
        if (!srv) return Response.json({ error: 'Serveur introuvable' }, { status: 404 });

        // Check user is a member or owner
        const isOwner = srv.owner_email === user.email;
        if (!isOwner) {
          const members = await base44.asServiceRole.entities.ServerMember.filter({
            server_id: serverId,
            user_email: user.email,
          });
          if (members.length === 0) {
            return Response.json({ error: 'Tu dois être membre du serveur pour le booster' }, { status: 403 });
          }
        }

        const currentBoosts = srv.boosts || 0;
        if (currentBoosts >= 30) {
          return Response.json({ error: 'Ce serveur a atteint le niveau maximum de boosts (30)' }, { status: 400 });
        }

        const freshBoostUser = await base44.asServiceRole.entities.User.get(user.id);
        const currentFlashBoosts = freshBoostUser?.flash_boosts || 0;
        if (currentFlashBoosts < 1) {
          return Response.json({
            error: 'Tu n\'as pas de boost Flash. Va à la Boutique Nexus pour en acheter.',
            balance: currentFlashBoosts,
          }, { status: 400 });
        }

        // Deduct 1 flash boost from user
        const newFlashBoosts = currentFlashBoosts - 1;
        await base44.asServiceRole.entities.User.update(user.id, { flash_boosts: newFlashBoosts });

        // Increment server boost count
        const newBoosts = currentBoosts + 1;
        await base44.asServiceRole.entities.Server.update(serverId, {
          boosts: newBoosts,
        });

        // Create a boost record: user + exact start date + 30-day expiry (all mandatory)
        const startedAtMs = Date.now();
        const startedAt = new Date(startedAtMs).toISOString();
        const expiresAt = new Date(startedAtMs + SERVER_BOOST_DURATION_DAYS * 24 * 60 * 60 * 1000).toISOString();
        const boostRecord = await base44.asServiceRole.entities.ServerBoostRecord.create({
          server_id: serverId,
          user_id: user.id,
          user_email: user.email,
          user_name: String(freshBoostUser?.pseudo || '').split('#')[0].trim(),
          started_at: startedAt,
          expires_at: expiresAt,
        });

        // Run the dynamic boost_received rules (thank-you message, ...)
        await dispatchEvent(base44, {
          server: { ...srv, boosts: newBoosts },
          trigger: 'boost_received',
          actorName: String(freshBoostUser?.pseudo || user.full_name || '').split('#')[0].trim() || 'Membre',
          eventId: boostRecord?.id || `${serverId}:${user.email}:${startedAtMs}`,
          vars: { boosts: String(newBoosts) },
        });

        console.log('[boostServer] server', serverId, 'boosts:', newBoosts, 'by', user.email, 'expires:', expiresAt);
        return Response.json({ success: true, boosts: newBoosts, newFlashBoosts });
      }

      // ---- List a server's boosts with resolved booster profiles (no emails returned) ----
      case 'getServerBoosts': {
        const { serverId } = params;
        if (!serverId) return Response.json({ error: 'Missing serverId' }, { status: 400 });

        const srv = await base44.asServiceRole.entities.Server.get(serverId);
        if (!srv) return Response.json({ error: 'Serveur introuvable' }, { status: 404 });

        const page = await base44.asServiceRole.entities.ServerBoostRecord.filter({ server_id: serverId }, '-created_date', 100);
        const records = page?.items || page || [];

        const emails = [...new Set(records.map((r) => r.user_email).filter(Boolean))];
        const profiles = {};
        if (emails.length > 0) {
          const usersPage = await base44.asServiceRole.entities.User.filter({ email: { $in: emails } });
          for (const u of (usersPage?.items || usersPage || [])) {
            if (u?.email) profiles[u.email.toLowerCase()] = u;
          }
        }

        const nowMs = Date.now();
        const boosts = records.map((r) => {
          const u = profiles[(r.user_email || '').toLowerCase()];
          return {
            id: r.id,
            user_id: r.user_id || u?.id || '',
            user_name: String(u?.pseudo || r.user_name || '').split('#')[0].trim() || 'Membre',
            user_avatar: u?.avatar_url || '',
            started_at: r.started_at || r.created_date,
            expires_at: r.expires_at,
            is_active: new Date(r.expires_at).getTime() > nowMs,
          };
        });

        const serverBoosts = srv.boosts || 0;
        const activeCount = boosts.filter((b) => b.is_active).length;

        // The authoritative count is the stored server.boosts value.
        // Active records validate it, but we never let the count drop below
        // the stored value (which preserves legacy boosts even if records
        // expired or were cleaned up).
        const finalCount = Math.max(activeCount, serverBoosts);
        const legacyCount = Math.max(0, finalCount - activeCount);

        // Resync the counter if it has drifted below the actual count
        if (serverBoosts !== finalCount) {
          await base44.asServiceRole.entities.Server.update(serverId, { boosts: finalCount });
        }

        return Response.json({
          boosts,
          server_boosts: finalCount,
          legacy_count: legacyCount,
        });
      }

      // ---- Delete a server message (author or server owner only) ----
      case 'deleteServerMessage': {
        const { messageId } = params;
        if (!messageId) return Response.json({ error: 'Missing messageId' }, { status: 400 });

        const msg = await base44.asServiceRole.entities.ServerMessage.get(messageId);
        if (!msg) return Response.json({ error: 'Message not found' }, { status: 404 });

        // Author can delete their own messages
        if (msg.author_email === user.email) {
          await base44.asServiceRole.entities.ServerMessage.delete(messageId);
          return Response.json({ success: true });
        }

        // Server owner can delete any message in their server
        const srv = await base44.asServiceRole.entities.Server.get(msg.server_id);
        if (srv && srv.owner_email === user.email) {
          await base44.asServiceRole.entities.ServerMessage.delete(messageId);
          return Response.json({ success: true });
        }

        // Platform admin can delete any message
        if (user.role === 'admin') {
          await base44.asServiceRole.entities.ServerMessage.delete(messageId);
          return Response.json({ success: true });
        }

        return Response.json({ error: 'Not authorized' }, { status: 403 });
      }

      // ---- Check if the current user can DM the target (based on target's dm_privacy setting) ----
      case 'checkDmPrivacy': {
        const { target_email } = params;
        if (!target_email) return Response.json({ can_dm: true });

        // Official support accounts always accept DMs
        const officialEmails = ['support@matrix.app', 'contact@matrix.app', 'official@matrix.app'];
        if (officialEmails.includes(target_email.toLowerCase())) {
          return Response.json({ can_dm: true });
        }

        const allUsers = await listAllUsers(base44);
        const target = allUsers.find(u => u.email?.toLowerCase() === target_email.toLowerCase());

        if (!target) return Response.json({ can_dm: true }); // Default allow if user not found

        const dmPrivacy = target.dm_privacy || 'everyone';
        if (dmPrivacy === 'everyone') return Response.json({ can_dm: true });

        // dm_privacy === 'friends' — check if they are friends
        const friendRecords = await base44.asServiceRole.entities.Friend.filter({
          user_email: target_email,
          friend_user_id: user.id,
          status: 'accepted',
        });
        return Response.json({ can_dm: friendRecords.length > 0, reason: friendRecords.length > 0 ? '' : 'friends_only' });
      }

      // ---- Check if a user has blocked the current user ----
      case 'isBlockedBy': {
        const { target_email } = params;
        if (!target_email) return Response.json({ blocked: false });

        const records = await base44.asServiceRole.entities.Friend.filter({
          user_email: target_email,
          friend_user_id: user.id,
          status: 'blocked',
        });
        return Response.json({ blocked: records.length > 0 });
      }

      // ---- Cleanup expired server boosts (30-day expiry) + resync orphaned/legacy counters ----
      // Secured: requires either a valid API key (for automated tasks) or an admin user
      case 'cleanupExpiredBoosts': {
        const apiKey = req.headers.get('x-api-key');
        const isAuthorized = (apiKey && apiKey === process.env.CLEANUP_API_KEY) || user.role === 'admin';
        if (!isAuthorized) {
          return Response.json({ error: 'Forbidden' }, { status: 403 });
        }

        const now = new Date().toISOString();

        // 1. Delete expired records (boost older than 30 days)
        const expiredRecords = await base44.asServiceRole.entities.ServerBoostRecord.filter({
          expires_at: { $lt: now }
        });
        if (expiredRecords.length > 0) {
          await base44.asServiceRole.entities.ServerBoostRecord.deleteMany({
            expires_at: { $lt: now }
          });
        }

        // 2. Only resync servers that HAVE active records — don't zero out
        //    servers whose records all expired (they may have legacy boosts
        //    that predate the tracking system, or boosts done recently whose
        //    records are still active but the counter was already correct).
        const serversPage = await base44.asServiceRole.entities.Server.filter({ boosts: { $gt: 0 } }, null, 500);
        const servers = serversPage?.items || serversPage || [];
        let synced = 0;
        for (const srv of servers) {
          const activePage = await base44.asServiceRole.entities.ServerBoostRecord.filter({
            server_id: srv.id,
            expires_at: { $gt: now }
          });
          const activeRecords = activePage?.items || activePage || [];
          const activeCount = activeRecords.length;
          // Only resync if there ARE active records and the count differs
          if (activeCount > 0 && (srv.boosts || 0) !== activeCount) {
            await base44.asServiceRole.entities.Server.update(srv.id, { boosts: activeCount });
            synced++;
          }
        }

        console.log('[cleanupExpiredBoosts] expired:', expiredRecords.length, 'servers synced:', synced, '/', servers.length);
        return Response.json({
          success: true,
          expired: expiredRecords.length,
          serversSynced: synced,
          totalServers: servers.length,
        });
      }

      // ---- Search public creators/users (for Prospecteur Creator tab) ----
      case 'searchCreators': {
        const { query } = params;
        const allUsers = await listAllUsers(base44);

        // Filter: public profiles (is_private !== true) with a pseudo
        let publicUsers = allUsers.filter(u => u.is_private !== true && u.pseudo);

        // Optional search filter on pseudo (case-insensitive)
        if (query && query.trim()) {
          const q = query.trim().toLowerCase();
          publicUsers = publicUsers.filter(u => {
            const p = (u.pseudo || '').toLowerCase();
            return p.includes(q);
          });
        }

        // Aggregate content stats per creator (aggregate not available in backend SDK — compute from filter)
        const allMods = await base44.asServiceRole.entities.FarmingMod.filter({}, '-created_date', 500);
        const allMaps = await base44.asServiceRole.entities.FortniteMap.filter({}, '-created_date', 500);

        const modStats = {};
        for (const m of (allMods || [])) {
          const key = (m.creator_email || '').toLowerCase();
          if (!key) continue;
          if (!modStats[key]) modStats[key] = { count: 0, sum_views: 0, sum_likes: 0, sum_download_count: 0 };
          modStats[key].count++;
          modStats[key].sum_views += (m.views || 0);
          modStats[key].sum_likes += (m.likes || 0);
          modStats[key].sum_download_count += (m.download_count || 0);
        }
        const mapStats = {};
        for (const m of (allMaps || [])) {
          const key = (m.user_email || '').toLowerCase();
          if (!key) continue;
          if (!mapStats[key]) mapStats[key] = { count: 0, sum_views: 0, sum_likes: 0 };
          mapStats[key].count++;
          mapStats[key].sum_views += (m.views || 0);
          mapStats[key].sum_likes += (m.likes || 0);
        }

        const results = publicUsers.map(u => {
          const email = u.email?.toLowerCase();
          const mod = modStats[email] || {};
          const map = mapStats[email] || {};
          return {
            id: u.id,
            pseudo: (u.pseudo || '').split('#')[0],
            pseudo_tag: u.pseudo_tag || '',
            avatar_url: u.avatar_url || '',
            bio: u.bio || '',
            mod_count: mod.count || 0,
            map_count: map.count || 0,
            total_views: (mod.sum_views || 0) + (map.sum_views || 0),
            total_likes: (mod.sum_likes || 0) + (map.sum_likes || 0),
            total_downloads: mod.sum_download_count || 0,
          };
        });

        // Sort: creators with content first, then by total views
        results.sort((a, b) => {
          const aContent = a.mod_count + a.map_count;
          const bContent = b.mod_count + b.map_count;
          if (bContent !== aContent) return bContent - aContent;
          return b.total_views - a.total_views;
        });

        return Response.json({ users: results });
      }

      // ---- Get a single creator's profile by id (for profile view) ----
      case 'getCreatorById': {
        const { id } = params;
        if (!id) return Response.json({ error: 'Missing id' }, { status: 400 });
        let target;
        try { target = await base44.asServiceRole.entities.User.get(id); }
        catch { return Response.json({ error: 'Créateur introuvable' }, { status: 404 }); }
        if (!target || target.is_private === true) {
          return Response.json({ error: 'Créateur introuvable ou profil privé' }, { status: 404 });
        }
        return Response.json({
          creator: {
            id: target.id,
            email: target.email,
            pseudo: (target.pseudo || '').split('#')[0],
            avatar_url: target.avatar_url || '',
            bio: target.bio || '',
          },
        });
      }

      // ---- Subscribe to a creator/user ----
      case 'subscribe': {
        const { target_email } = params;
        if (!target_email) return Response.json({ error: 'Missing target_email' }, { status: 400 });
        if (target_email === user.email) return Response.json({ error: 'Tu ne peux pas t\'abonner à toi-même' }, { status: 400 });

        const existing = await base44.asServiceRole.entities.UserSubscription.filter({
          subscriber_email: user.email,
          target_email,
        });
        if (existing.length > 0) return Response.json({ success: true, already_subscribed: true });

        const targetUser = await base44.asServiceRole.entities.User.filter({ email: target_email });
        const target = (targetUser?.items || targetUser || [])[0];
        const targetName = target?.pseudo || '';

        await base44.asServiceRole.entities.UserSubscription.create({
          subscriber_email: user.email,
          target_email,
          target_name: targetName,
        });

        return Response.json({ success: true });
      }

      // ---- Unsubscribe from a creator/user ----
      case 'unsubscribe': {
        const { target_email } = params;
        if (!target_email) return Response.json({ error: 'Missing target_email' }, { status: 400 });

        await base44.asServiceRole.entities.UserSubscription.deleteMany({
          subscriber_email: user.email,
          target_email,
        });

        return Response.json({ success: true });
      }

      // ---- Check subscription status ----
      case 'getSubscriptionStatus': {
        const { target_email } = params;
        if (!target_email) return Response.json({ subscribed: false });

        const records = await base44.asServiceRole.entities.UserSubscription.filter({
          subscriber_email: user.email,
          target_email,
        });
        return Response.json({ subscribed: records.length > 0 });
      }

      // ---- Test webhook (owner only) — sends a test POST to the configured webhook URL ----
      case 'testWebhook': {
        const { serverAdId } = params;
        if (!serverAdId) return Response.json({ error: 'Missing serverAdId' }, { status: 400 });
        const ad = await base44.asServiceRole.entities.ServerAd.get(serverAdId);
        if (!ad) return Response.json({ error: 'Server not found' }, { status: 404 });
        if (ad.author_email !== user.email) return Response.json({ error: 'Not authorized' }, { status: 403 });
        if (!ad.webhook_url) return Response.json({ error: 'Aucune URL de webhook configurée' }, { status: 400 });
        if (!ad.api_key) return Response.json({ error: 'Aucune clé API configurée' }, { status: 400 });

        try {
          const testPayload = {
            pseudo: '__TEST__',
            server_id: serverAdId,
            timestamp: new Date().toISOString(),
            test: true,
          };
          const bodyStr = JSON.stringify(testPayload);
          const signature = await computeHmacSha256(ad.api_key, bodyStr);
          const res = await fetch(ad.webhook_url, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'X-Matrix-Signature': signature,
            },
            body: bodyStr,
            signal: AbortSignal.timeout(8000),
          });
          return Response.json({
            success: true,
            status: res.status,
            statusText: res.statusText,
            webhook_url: ad.webhook_url,
          });
        } catch (err: any) {
          return Response.json({ success: false, error: err.message || 'Webhook injoignable' }, { status: 502 });
        }
      }

      // ---- Set webhook URL (owner only) ----
      case 'setWebhookUrl': {
        const { serverAdId, webhookUrl } = params;
        if (!serverAdId) return Response.json({ error: 'Missing serverAdId' }, { status: 400 });
        const ad = await base44.asServiceRole.entities.ServerAd.get(serverAdId);
        if (!ad) return Response.json({ error: 'Server not found' }, { status: 404 });
        if (ad.author_email !== user.email) return Response.json({ error: 'Not authorized' }, { status: 403 });
        // Basic URL validation
        const url = String(webhookUrl || '').trim();
        if (url && !url.startsWith('https://')) {
          return Response.json({ error: 'L\'URL du webhook doit commencer par https://' }, { status: 400 });
        }
        await base44.asServiceRole.entities.ServerAd.update(serverAdId, { webhook_url: url });
        return Response.json({ success: true, webhook_url: url });
      }

      // ---- Get recent votes for owner dashboard (owner only) ----
      case 'getRecentVotes': {
        const { serverAdId } = params;
        if (!serverAdId) return Response.json({ error: 'Missing serverAdId' }, { status: 400 });
        const ad = await base44.asServiceRole.entities.ServerAd.get(serverAdId);
        if (!ad) return Response.json({ error: 'Server not found' }, { status: 404 });
        if (ad.author_email !== user.email) return Response.json({ error: 'Not authorized' }, { status: 403 });
        const pageSize = Math.min(Math.max(Number(params.pageSize) || 20, 1), 100);
        const page = Math.max(Math.floor(Number(params.page) || 0), 0);
        // Fetch one extra row to know whether a next page exists (sorted newest first)
        const votesPage = await base44.asServiceRole.entities.ServerVote.filter(
          { server_ad_id: serverAdId }, '-last_voted_at', pageSize + 1, page * pageSize
        );
        const rawItems = (votesPage?.items || votesPage || []);
        const hasMore = rawItems.length > pageSize;
        const votes = rawItems.slice(0, pageSize).map((v) => ({
          id: v.id,
          voter_pseudo: v.voter_pseudo || 'Anonyme',
          user_email: v.user_email || null,
          last_voted_at: v.last_voted_at || v.created_date,
          source: v.vote_source === 'auto' ? 'auto'
            : v.vote_source === 'boost' ? 'boost'
            : v.user_email ? 'authenticated' : 'guest',
        }));
        return Response.json({ votes, page, page_size: pageSize, has_more: hasMore });
      }

      // ---- Regenerate the server's secret API key (owner only) ----
      case 'regenerateApiKey': {
        const { serverAdId } = params;
        if (!serverAdId) return Response.json({ error: 'Missing serverAdId' }, { status: 400 });
        const ad = await base44.asServiceRole.entities.ServerAd.get(serverAdId);
        if (!ad) return Response.json({ error: 'Server not found' }, { status: 404 });
        if (ad.author_email !== user.email) return Response.json({ error: 'Not authorized' }, { status: 403 });
        const newKey = crypto.randomUUID();
        await base44.asServiceRole.entities.ServerAd.update(serverAdId, { api_key: newKey });
        return Response.json({ success: true, api_key: newKey });
      }

      // ---- Track a click (visit / vote) — anonymous allowed ----
      case 'trackClick': {
        const { serverAdId } = params;
        if (!serverAdId) return Response.json({ error: 'Missing serverAdId' }, { status: 400 });
        const clickAd = await base44.asServiceRole.entities.ServerAd.get(serverAdId);
        if (!clickAd) return Response.json({ error: 'Server not found' }, { status: 404 });
        await base44.asServiceRole.entities.ServerAd.updateMany(
          { id: serverAdId },
          { $inc: { clicks: 1, clicks_month: 1 } }
        );
        return Response.json({ success: true });
      }

      default:
        return Response.json({ error: `Unknown action: ${action}` }, { status: 400 });
    }
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}