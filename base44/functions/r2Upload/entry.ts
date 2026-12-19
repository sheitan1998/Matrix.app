import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { secrets } from 'base44:runtime';

const encoder = new TextEncoder();

const toHex = (buffer: ArrayBuffer) =>
  Array.from(new Uint8Array(buffer)).map((b) => b.toString(16).padStart(2, '0')).join('');

async function sha256Hex(value: string) {
  return toHex(await crypto.subtle.digest('SHA-256', encoder.encode(value)));
}

async function hmac(key: Uint8Array | string, data: string) {
  const raw = typeof key === 'string' ? encoder.encode(key) : key;
  const cryptoKey = await crypto.subtle.importKey('raw', raw, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', cryptoKey, encoder.encode(data)));
}

const encodeRfc3986 = (value: string) =>
  encodeURIComponent(value).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);

const ALLOWED_EXT = new Set(['png', 'jpg', 'jpeg', 'gif', 'webp', 'avif', 'svg', 'mp4', 'webm', 'mov', 'm4v', 'ogg']);
const IMAGE_EXT = new Set(['png', 'jpg', 'jpeg', 'gif', 'webp', 'avif']);
const USER_FOLDERS = new Set(['gallery', 'listings', 'visuals', 'icons', 'thumbs', 'uploads']);
const ANNOUNCEMENT_FOLDER_RE = /^announcements\/best-(server|creator)\/(logos|banners|gallery)$/;
const SAFE_FOLDER_RE = /^[a-z0-9/_-]{1,80}$/i;
const IMAGE_MIME_RE = /^image\/(png|jpe?g|gif|webp|avif)$/i;
const VIDEO_EXT = new Set(['mp4', 'webm', 'mov', 'm4v', 'ogg']);
const HOME_IMAGE_MIME_RE = /^image\/(png|jpe?g|webp)$/i;
const HOME_VIDEO_MIME_RE = /^video\/(mp4|webm)$/i;
const MAX_UPLOAD_MB = 8;
const HOME_CAROUSEL_IMAGE_MAX = 8 * 1024 * 1024;
const HOME_CAROUSEL_VIDEO_MAX = 25 * 1024 * 1024;

function extensionOf(filename: string) {
  const clean = String(filename || '').trim().toLowerCase();
  const ext = clean.includes('.') ? clean.split('.').pop() : '';
  if (!ext || !ALLOWED_EXT.has(ext)) return '';
  return ext === 'jpeg' ? 'jpg' : ext;
}

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    const isAdmin = user.role === 'admin';

    const body = await req.json().catch(() => ({}));
    const { filename, folder } = body;
    const ext = extensionOf(filename);
    if (!ext) return Response.json({ error: 'Type de fichier non autorisé' }, { status: 400 });

    const dir = String(folder || 'cosmetics').replace(/^\/+|\/+$/g, '');
    if (!SAFE_FOLDER_RE.test(dir)) return Response.json({ error: 'Dossier invalide' }, { status: 400 });

    const size = Number(body.size);

    // Home carousel media is admin-managed and has explicit, matching limits on the client.
    if (dir === 'home-carousel') {
      if (!Number.isFinite(size) || size <= 0) {
        return Response.json({ error: 'Taille du fichier manquante ou invalide' }, { status: 400 });
      }
      const isVideo = VIDEO_EXT.has(ext);
      const limit = isVideo ? HOME_CAROUSEL_VIDEO_MAX : HOME_CAROUSEL_IMAGE_MAX;
      if (size > limit) {
        return Response.json(
          { error: `Fichier trop volumineux pour le carrousel (max ${isVideo ? '25' : '8'} Mo).` },
          { status: 413 }
        );
      }
      if (body.contentType) {
        const mime = String(body.contentType);
        const validMime = isVideo ? HOME_VIDEO_MIME_RE.test(mime) : HOME_IMAGE_MIME_RE.test(mime);
        if (!validMime) {
          return Response.json({ error: 'Type MIME non autorisé pour ce média.' }, { status: 400 });
        }
      }
    }

    // Non-admin users: image-only, whitelisted folders, mandatory size limit (enforced by signing Content-Length).
    if (!isAdmin) {
      if (!USER_FOLDERS.has(dir) && !ANNOUNCEMENT_FOLDER_RE.test(dir)) return Response.json({ error: 'Forbidden' }, { status: 403 });
      if (!IMAGE_EXT.has(ext)) return Response.json({ error: 'Type de fichier non autorisé' }, { status: 400 });
      if (body.contentType && !IMAGE_MIME_RE.test(String(body.contentType))) {
        return Response.json({ error: 'Type MIME non autorisé' }, { status: 400 });
      }
      if (!Number.isFinite(size) || size <= 0 || size > MAX_UPLOAD_MB * 1024 * 1024) {
        return Response.json({ error: `Fichier trop volumineux (max ${MAX_UPLOAD_MB} Mo)` }, { status: 413 });
      }
    }
    const signSize = Number.isFinite(size) && size > 0;

    const endpoint = (secrets.get('R2_ENDPOINT') || '').replace(/\/+$/, '');
    const bucket = secrets.get('R2_BUCKET') || '';
    const publicBase = (secrets.get('R2_PUBLIC_URL') || '').replace(/\/+$/, '');
    const accessKeyId = secrets.get('R2_ACCESS_KEY_ID') || '';
    const secretKey = secrets.get('R2_SECRET_ACCESS_KEY') || '';
    if (!endpoint || !bucket || !publicBase || !accessKeyId || !secretKey) {
      return Response.json({ error: 'Configuration de stockage incomplète' }, { status: 500 });
    }

    const key = `${dir}/${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}.${ext}`;
    const expires = 900;

    const endpointUrl = new URL(endpoint);
    const basePath = endpointUrl.pathname.replace(/\/+$/, '');
    const canonicalUri = `${basePath}/${bucket}/${key}`.split('/').map(encodeRfc3986).join('/');
    const host = endpointUrl.host;

    const now = new Date();
    const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
    const dateStamp = amzDate.slice(0, 8);
    const region = 'auto';
    const service = 's3';
    const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`;

    const query = {
      'X-Amz-Algorithm': 'AWS4-HMAC-SHA256',
      'X-Amz-Credential': `${accessKeyId}/${credentialScope}`,
      'X-Amz-Date': amzDate,
      'X-Amz-Expires': String(expires),
      'X-Amz-SignedHeaders': signSize ? 'content-length;host' : 'host',
    };
    const canonicalQuery = Object.keys(query)
      .sort()
      .map((k) => `${encodeRfc3986(k)}=${encodeRfc3986(query[k])}`)
      .join('&');

    const canonicalHeaders = signSize ? `content-length:${size}\nhost:${host}\n` : `host:${host}\n`;
    const signedHeaders = signSize ? 'content-length;host' : 'host';
    const canonicalRequest = `PUT\n${canonicalUri}\n${canonicalQuery}\n${canonicalHeaders}\n${signedHeaders}\nUNSIGNED-PAYLOAD`;
    const stringToSign = `AWS4-HMAC-SHA256\n${amzDate}\n${credentialScope}\n${await sha256Hex(canonicalRequest)}`;

    const kDate = await hmac(`AWS4${secretKey}`, dateStamp);
    const kRegion = await hmac(kDate, region);
    const kService = await hmac(kRegion, service);
    const signingKey = await hmac(kService, 'aws4_request');
    const signature = toHex(await hmac(signingKey, stringToSign));

    const uploadUrl = `${endpointUrl.protocol}//${host}${canonicalUri}?${canonicalQuery}&X-Amz-Signature=${signature}`;
    const publicUrl = `${publicBase}/${key}`;

    return Response.json({ uploadUrl, publicUrl, key, expiresIn: expires });
  } catch (error) {
    console.error('[r2Upload] unexpected error', {
      name: error instanceof Error ? error.name : 'UnknownError',
    });
    return Response.json({ error: 'Erreur interne lors de la préparation de l’upload' }, { status: 500 });
  }
}