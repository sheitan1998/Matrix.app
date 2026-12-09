// Gestion centralisee des liens de compte (Discord, Twitch, YouTube).
// Le controle "deja lie a un autre profil" necessite le service role.

const PLATFORMS = new Set(['discord', 'twitch', 'youtube']);

const listOf = (page: any): any[] => {
  if (Array.isArray(page)) return page;
  return Array.isArray(page?.items) ? page.items : [];
};

export function normalizePlatform(value: any): string {
  const platform = String(value || '').toLowerCase();
  return PLATFORMS.has(platform) ? platform : '';
}

export async function claimAccountLink(base44: any, user: any, platform: string, data: any) {
  const externalId = String(data?.external_id || '').trim();
  if (!externalId) return { error: 'external_id_missing', status: 400 };

  const Link = base44.asServiceRole.entities.AccountLink;
  const existing = listOf(await Link.filter({ platform, external_id: externalId }, { limit: 5 }));
  const other = existing.find((record: any) => record.user_email !== user.email);
  if (other) return { error: 'external_account_already_linked', status: 409 };

  const mine = existing.find((record: any) => record.user_email === user.email);
  const payload = {
    platform,
    user_email: user.email,
    user_id: user.id,
    external_id: externalId,
    username: String(data?.username || ''),
    avatar_url: String(data?.avatar_url || ''),
    connected_at: new Date().toISOString(),
  };
  const saved = mine ? await Link.update(mine.id, payload) : await Link.create(payload);

  // Un seul lien par plateforme et par utilisateur.
  const own = listOf(await Link.filter({ user_email: user.email, platform }, { limit: 20 }));
  const duplicates = own.filter((record: any) => record.id !== saved.id);
  if (duplicates.length) {
    await Link.deleteMany({ id: { $in: duplicates.map((record: any) => record.id) } });
  }
  return { link: saved };
}

export async function unlinkAccountLinks(base44: any, user: any, platform: string) {
  const Link = base44.asServiceRole.entities.AccountLink;
  const own = listOf(await Link.filter({ user_email: user.email, platform }, { limit: 20 }));
  const ids = own.map((record: any) => record.id);
  if (ids.length) await Link.deleteMany({ id: { $in: ids } });
  return { removed: ids.length };
}