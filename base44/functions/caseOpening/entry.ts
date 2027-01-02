import { createClientFromRequest } from 'npm:@base44/sdk@0.8.40';
import { requireUser, requireAdmin, errorResponse, HttpError, rateLimitByIp, sanitizeText, creditTrix } from '../../shared/security.ts';
import { getCasePool, computeRates, weightedDraw, getOpenBlockReason, isValidRarity } from '../../shared/caseLogic.ts';

const rows = (res: any): any[] => (Array.isArray(res) ? res : res?.items || []);

// Verrou par utilisateur : une seule ouverture à la fois (anti double-clic / requêtes parallèles).
const openingLocks = new Set<string>();

async function getUserCase(sdk: any, email: string, caseId: string) {
  return rows(await sdk.asServiceRole.entities.UserCase.filter({ user_email: email, case_id: caseId }, { limit: 1 }))[0] || null;
}

async function loadPool(sdk: any, caseRarity: string) {
  const rewards = rows(await sdk.asServiceRole.entities.CaseReward.filter({ is_active: true }, { limit: 1000 }));
  return getCasePool(caseRarity, rewards.map((r: any) => ({ ...r, weight: Number(r.weight) })));
}

/** Crédite la récompense dans l'inventaire de l'utilisateur. */
async function creditReward(sdk: any, email: string, reward: any) {
  if (reward.reward_type === 'trix') {
    await creditTrix(sdk, email, Number(reward.reward_value) || 0);
    return;
  }
  const itemId = `case_reward_${reward.id}`;
  const existing = rows(await sdk.asServiceRole.entities.UserCosmetic.filter({ user_email: email, item_id: itemId }, { limit: 1 }))[0];
  if (existing) {
    await sdk.asServiceRole.entities.UserCosmetic.update(existing.id, { quantity: (existing.quantity || 1) + 1 });
  } else {
    await sdk.asServiceRole.entities.UserCosmetic.create({
      user_email: email,
      item_id: itemId,
      item_name: reward.name,
      category: 'case_item',
      rarity: reward.rarity,
      icon: reward.image_url || '',
      preview_image: reward.image_url || '',
      description: reward.description || '',
      quantity: 1,
    });
  }
}

async function openCase(sdk: any, user: any, caseId: string) {
  const email = user.email;
  if (openingLocks.has(email)) throw new HttpError(409, 'Ouverture en cours...');
  openingLocks.add(email);
  try {
    const caseType = await sdk.asServiceRole.entities.CaseType.get(caseId).catch(() => null);
    if (!caseType || caseType.is_active === false) throw new HttpError(404, 'Caisse introuvable.');

    // 1. Possession : stock > 0 vérifié côté serveur.
    const owned = await getUserCase(sdk, email, caseId);
    const before = Number(owned?.count) || 0;
    const blocked = getOpenBlockReason(before, false);
    if (blocked) throw new HttpError(400, blocked);

    const pool = await loadPool(sdk, caseType.rarity);
    if (pool.length === 0) throw new HttpError(409, "Cette caisse n'a aucune récompense disponible.");

    // 2. Décrément de 1, vérifié par relecture (pas de transaction Base44).
    await sdk.asServiceRole.entities.UserCase.update(owned.id, { count: before - 1 });
    const after = await sdk.asServiceRole.entities.UserCase.get(owned.id);
    if ((Number(after?.count) || 0) !== before - 1) throw new HttpError(409, 'Stock modifié, réessayez.');

    try {
      // 3. Tirage pondéré dans le pool, 4. crédit inventaire, 5. historique.
      const reward = weightedDraw(pool)!;
      await creditReward(sdk, email, reward);
      await sdk.asServiceRole.entities.CaseOpeningHistory.create({
        user_email: email,
        case_id: caseId,
        case_name: caseType.name,
        case_rarity: caseType.rarity,
        reward_id: reward.id,
        reward_name: reward.name,
        reward_rarity: reward.rarity,
        reward_type: reward.reward_type || 'item',
        reward_value: Number(reward.reward_value) || 0,
        reward_image: reward.image_url || '',
      });
      return {
        success: true,
        remaining: before - 1,
        reward: {
          id: reward.id,
          name: reward.name,
          rarity: reward.rarity,
          image_url: reward.image_url || '',
          reward_type: reward.reward_type || 'item',
          reward_value: Number(reward.reward_value) || 0,
        },
      };
    } catch (err) {
      // Rend la caisse si le tirage/crédit échoue.
      const fresh = await sdk.asServiceRole.entities.UserCase.get(owned.id);
      await sdk.asServiceRole.entities.UserCase.update(owned.id, { count: (Number(fresh?.count) || 0) + 1 });
      throw err;
    }
  } finally {
    openingLocks.delete(email);
  }
}

export default async function (req: Request): Promise<Response> {
  try {
    const sdk = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));
    const action = body?.action;

    if (action === 'getState') {
      const user = await requireUser(req);
      const [cases, owned, rewards] = await Promise.all([
        sdk.asServiceRole.entities.CaseType.filter({ is_active: true }, { limit: 200 }),
        sdk.asServiceRole.entities.UserCase.filter({ user_email: user.email }, { limit: 500 }),
        sdk.asServiceRole.entities.CaseReward.filter({ is_active: true }, { limit: 1000 }),
      ]);
      const counts = new Map(rows(owned).map((o: any) => [o.case_id, Number(o.count) || 0]));
      const allRewards = rows(rewards).map((r: any) => ({ ...r, weight: Number(r.weight) }));
      return Response.json({
        cases: rows(cases)
          .sort((a: any, b: any) => (a.sort_order || 0) - (b.sort_order || 0))
          .map((c: any) => ({
            ...c,
            count: counts.get(c.id) || 0,
            pool: computeRates(getCasePool(c.rarity, allRewards)).map((r) => ({
              id: r.id, name: r.name, rarity: r.rarity, image_url: r.image_url, percent: r.percent,
            })),
          })),
      });
    }

    if (action === 'open') {
      const user = await requireUser(req);
      if (!rateLimitByIp(req, `case-open:${user.email}`, 30, 60_000)) {
        return errorResponse(429, 'Trop de tentatives. Réessayez dans un instant.');
      }
      const caseId = sanitizeText(body?.caseId, 100);
      if (!caseId) return errorResponse(400, 'Caisse manquante.');
      return Response.json(await openCase(sdk, user, caseId));
    }

    if (action === 'grant') {
      await requireAdmin(req);
      const email = sanitizeText(body?.email, 320).toLowerCase();
      const caseId = sanitizeText(body?.caseId, 100);
      const amount = Math.floor(Number(body?.amount));
      if (!email || !caseId || !Number.isFinite(amount) || amount < 1 || amount > 1000) {
        return errorResponse(400, 'Paramètres invalides.');
      }
      const caseType = await sdk.asServiceRole.entities.CaseType.get(caseId).catch(() => null);
      if (!caseType || !isValidRarity(caseType.rarity)) return errorResponse(404, 'Caisse introuvable.');
      const owned = await getUserCase(sdk, email, caseId);
      if (owned) {
        await sdk.asServiceRole.entities.UserCase.update(owned.id, { count: (Number(owned.count) || 0) + amount });
      } else {
        await sdk.asServiceRole.entities.UserCase.create({ user_email: email, case_id: caseId, count: amount });
      }
      return Response.json({ success: true });
    }

    return errorResponse(400, 'Action inconnue.');
  } catch (err) {
    if (err instanceof HttpError) return errorResponse(err.status, err.message);
    console.error('[caseOpening] error:', err);
    return errorResponse(500, 'Erreur serveur.');
  }
}
