const SHARE_VERSION = 1;

/**
 * Encode un build dans un paramètre d'URL compact et URL-safe.
 * Les effets sont conservés car ils portent les statistiques et les bonus de panoplie.
 */
export function encodeBuild(equipment, avatar, name = '', characteristics = {}) {
  const payload = {
    v: SHARE_VERSION,
    n: name || '',
    a: { breedId: avatar?.breedId ?? null, variant: avatar?.variant || 'male' },
    c: characteristics || {},
    e: {},
  };

  for (const [slot, item] of Object.entries(equipment || {})) {
    if (!item) continue;
    payload.e[slot] = {
      i: item.id,
      n: item.name,
      g: item.img,
      l: item.level,
      t: item.typeId,
      s: item.itemSetId,
      c: item.category,
      ap: item.apCost,
      mn: item.minRange,
      mx: item.range,
      cp: item.criticalHitProbability,
      cb: item.criticalHitBonus,
      f: (item.effects || []).map((effect) => ({
        e: effect.effectId,
        f: effect.from,
        t: effect.to,
        v: effect.value,
        c: effect.category,
      })),
    };
  }

  const bytes = new TextEncoder().encode(JSON.stringify(payload));
  let binary = '';
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });

  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeBuild(value) {
  if (!value) return null;

  try {
    const base64 = value.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    const payload = JSON.parse(new TextDecoder().decode(bytes));

    if (!payload || payload.v !== SHARE_VERSION) return null;

    const equipment = {};
    for (const [slot, item] of Object.entries(payload.e || {})) {
      if (!item) continue;
      equipment[slot] = {
        id: item.i,
        name: item.n,
        img: item.g,
        level: item.l,
        typeId: item.t,
        itemSetId: item.s,
        category: item.c,
        apCost: item.ap,
        minRange: item.mn,
        range: item.mx,
        criticalHitProbability: item.cp,
        criticalHitBonus: item.cb,
        effects: (item.f || []).map((effect) => ({
          effectId: effect.e,
          from: effect.f,
          to: effect.t,
          value: effect.v,
          category: effect.c,
        })),
      };
    }

    return {
      equipment,
      avatar: payload.a || {},
      characteristics: payload.c || {},
      name: payload.n || '',
    };
  } catch {
    return null;
  }
}