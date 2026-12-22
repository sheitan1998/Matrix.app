import { createClientFromRequest } from 'npm:@base44/sdk@0.8.52';

export default async function(req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json().catch(() => ({}));
    const { pseudo, bio, avatar_url, banner_url } = body;

    const updates: Record<string, string> = {};

    if (pseudo !== undefined) {
      const cleanPseudo = String(pseudo || '').trim().slice(0, 30);
      if (!cleanPseudo) {
        return Response.json({ error: 'Le pseudo ne peut pas être vide.' }, { status: 400 });
      }
      if (cleanPseudo.includes('#')) {
        return Response.json({ error: 'Le pseudo ne doit pas contenir le caractère #.' }, { status: 400 });
      }
      updates.pseudo = cleanPseudo;
    }

    if (bio !== undefined) {
      updates.bio = String(bio || '').trim().slice(0, 200);
    }
    if (avatar_url !== undefined) {
      updates.avatar_url = String(avatar_url || '').trim();
    }
    if (banner_url !== undefined) {
      updates.banner_url = String(banner_url || '').trim();
    }

    if (Object.keys(updates).length === 0) {
      return Response.json({ error: 'Aucune modification fournie.' }, { status: 400 });
    }

    // Generate pseudo_tag if missing when the pseudo is updated.
    if (updates.pseudo) {
      const freshUser = await base44.asServiceRole.entities.User.get(user.id);
      if (freshUser && !freshUser.pseudo_tag) {
        updates.pseudo_tag = String(Math.floor(1000 + Math.random() * 9000));
      }
    }

    // Update via service role (bypasses RLS issues with updateMe endpoint)
    const updated = await base44.asServiceRole.entities.User.update(user.id, updates);

    return Response.json({
      success: true,
      user: {
        pseudo: updated.pseudo,
        bio: updated.bio,
        pseudo_tag: updated.pseudo_tag,
        avatar_url: updated.avatar_url,
        banner_url: updated.banner_url,
      },
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}