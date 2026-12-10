import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { secrets } from 'base44:runtime';
import {
  evaluateAllTargets,
  evaluateSingleTarget,
  grantRecentTargets,
} from '../../shared/directoryTiers.ts';

// Synchronisation des paliers Best Serveur / Best Creator.
// Directory Tier Grant (chaque heure) : roles, embed 5 votes, paliers de 10 et embeds actifs de 15.
// Directory Tier Sync (1er et 15) : reinitialisation des drapeaux et retrait des roles.
// Aucun salon Discord n'est cree, supprime ou modifie.
export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch(() => null);
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const botToken = secrets.get('DISCORD_BOT_TOKEN') || '';
    if (!botToken) return Response.json({ error: 'discord_non_configure' }, { status: 500 });

    const body = await req.json().catch(() => ({} as any));
    const action = String(body?.action || 'evaluateAll');

    // Apres une liaison Discord, l'utilisateur relance l'evaluation de SES fiches
    // pour recevoir immediatement les paliers deja atteints sur la quinzaine.
    if (action === 'evaluateMine') {
      const [ads, creators] = await Promise.all([
        base44.asServiceRole.entities.ServerAd.filter({ author_email: user.email }, { limit: 50 }),
        base44.asServiceRole.entities.CreatorChannel.filter({ owner_email: user.email }, { limit: 50 }),
      ]);
      const results = [];
      for (const ad of ads?.items || []) {
        results.push(await evaluateSingleTarget({ base44, botToken, targetType: 'server', targetId: ad.id }));
      }
      for (const creator of creators?.items || []) {
        results.push(await evaluateSingleTarget({ base44, botToken, targetType: 'creator', targetId: creator.id }));
      }
      return Response.json({ success: true, evaluated: results.length, results });
    }

    if (user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });

    if (action === 'evaluateTarget') {
      const targetType = body?.targetType === 'creator' ? 'creator' : 'server';
      const targetId = String(body?.targetId || '');
      if (!targetId) return Response.json({ error: 'target_required' }, { status: 400 });
      const result = await evaluateSingleTarget({ base44, botToken, targetType, targetId });
      return Response.json({ success: true, result });
    }

    // Verification horaire : attribution des roles uniquement, sur les fiches
    // ayant recu un vote recent. Aucun role n'est retire.
    if (action === 'grantRecent') {
      const result = await grantRecentTargets({ base44, botToken });
      return Response.json({ success: true, ...result });
    }

    // Verification du 1er et du 15 : retrait des roles uniquement.
    if (action === 'revokeCycle') {
      const result = await evaluateAllTargets({ base44, botToken, force: true, mode: 'revoke' });
      return Response.json({ success: true, ...result });
    }

    const result = await evaluateAllTargets({
      base44,
      botToken,
      force: body?.force !== false,
      mode: 'full',
    });
    return Response.json({ success: true, ...result });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : 'Unexpected error' },
      { status: 500 },
    );
  }
}