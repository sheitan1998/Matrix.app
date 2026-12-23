import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { isBotRequest, isExcludedPath } from '../../shared/botDetection.ts';

export default async function (req) {
  try {
    if (req.method !== 'POST') {
      return Response.json({ recorded: false }, { status: 200 });
    }

    const body = await req.json().catch(() => ({}));
    const sessionKey = String(body?.session_key || '').trim();
    const path = String(body?.path || '').trim().slice(0, 500);

    if (!sessionKey || sessionKey.length > 128 || !path) {
      return Response.json({ recorded: false }, { status: 200 });
    }

    // Détection serveur prioritaire : aucun enregistrement de session bot.
    if (isBotRequest(req) || isExcludedPath(path)) {
      return Response.json({ recorded: false }, { status: 200 });
    }

    const base44 = createClientFromRequest(req);
    const existing = await base44.asServiceRole.entities.AnalyticsSession.filter({
      session_key: sessionKey,
    });
    if (existing.length > 0) {
      return Response.json({ recorded: false }, { status: 200 });
    }

    await base44.asServiceRole.entities.AnalyticsSession.create({
      session_key: sessionKey,
      path,
      is_bot: false,
    });

    return Response.json({ recorded: true }, { status: 200 });
  } catch {
    // Ne jamais bloquer ni exposer d'erreur côté public.
    return Response.json({ recorded: false }, { status: 200 });
  }
}