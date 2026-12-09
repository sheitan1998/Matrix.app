import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { claimAccountLink, normalizePlatform, unlinkAccountLinks } from '../../shared/accountLinks.ts';

// Liaison / deliaison d'un compte externe pour le profil MATRIX.
// Aucune action Discord (salon, role, bot) n'est effectuee ici.
export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((error) => (error?.status === 401 ? null : Promise.reject(error)));
    if (!user) return Response.json({ error: 'unauthorized' }, { status: 401 });

    const body = await req.json().catch(() => ({}));
    const action = String(body?.action || '');
    const platform = normalizePlatform(body?.platform);
    if (!platform) return Response.json({ error: 'platform_invalid' }, { status: 400 });

    if (action === 'unlink') {
      const result = await unlinkAccountLinks(base44, user, platform);
      return Response.json({ success: true, ...result });
    }

    if (action === 'claim') {
      const result = await claimAccountLink(base44, user, platform, body);
      if (result.error) return Response.json({ error: result.error }, { status: result.status || 400 });
      return Response.json({ link: result.link });
    }

    return Response.json({ error: 'Unknown action' }, { status: 400 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected error';
    const rateLimited = /rate limit/i.test(message);
    return Response.json(
      { error: rateLimited ? 'rate_limited' : 'account_link_failed', detail: message },
      { status: rateLimited ? 429 : 503 },
    );
  }
}