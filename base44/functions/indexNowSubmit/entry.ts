import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { secrets } from 'base44:runtime';
import {
  INDEXNOW_BATCH_SIZE,
  INDEXNOW_HOST,
  INDEXNOW_KEY_LOCATION,
  INDEXNOW_MAX_URLS,
  chunkUrls,
  filterIndexableUrls,
  submitIndexNowBatch,
  validateIndexNowUrls,
} from '../../shared/indexNow.ts';

function jsonError(status: number, error: string, extra: Record<string, unknown> = {}) {
  return Response.json(
    { error, ...extra },
    { status, headers: { 'Cache-Control': 'no-store' } }
  );
}

/** Authentification webhook : Authorization Bearer ou en-tête dédié. */
function isWebhookAuthorized(req: Request, secret: string): boolean {
  if (!secret) return false;
  const authorization = req.headers.get('authorization') || '';
  const bearer = authorization.startsWith('Bearer ')
    ? authorization.slice(7).trim()
    : '';
  const headerSecret =
    req.headers.get('x-indexnow-secret') ||
    req.headers.get('x-webhook-secret') ||
    '';
  return bearer === secret || headerSecret === secret;
}

/**
 * POST /functions/indexNowSubmit (ou alias /api/indexnow/submit)
 * Admin connecté ou webhook protégé par CRON_SECRET.
 *
 * Body : { "urlList": ["https://matrix-hub.app/..."] }
 * Max 500 URLs par appel, lots de 100 envoyés à IndexNow.
 */
export default async function (req: Request): Promise<Response> {
  try {
    if (req.method !== 'POST') {
      return Response.json(
        { error: 'Method not allowed' },
        { status: 405, headers: { Allow: 'POST', 'Cache-Control': 'no-store' } }
      );
    }

    const base44 = createClientFromRequest(req);
    const cronSecret = secrets.get('CRON_SECRET') || '';
    let actor = 'webhook';

    if (!isWebhookAuthorized(req, cronSecret)) {
      const user = await base44.auth
        .me()
        .catch((error: any) => (error?.status === 401 ? null : Promise.reject(error)));

      if (!user) return jsonError(401, 'Unauthorized');
      if (user.role !== 'admin') return jsonError(403, 'Forbidden');
      actor = 'admin';
    }

    const body = await req.json().catch(() => ({} as any));
    const rawUrls = body?.urlList ?? body?.urls;

    if (!Array.isArray(rawUrls)) {
      return jsonError(400, 'urlList must be an array');
    }
    if (rawUrls.length === 0) {
      return jsonError(400, 'urlList is empty');
    }
    if (rawUrls.length > INDEXNOW_MAX_URLS) {
      return jsonError(400, `urlList exceeds the ${INDEXNOW_MAX_URLS} URL limit`, {
        max: INDEXNOW_MAX_URLS,
      });
    }

    const staticValidation = validateIndexNowUrls(rawUrls);
    const dynamicValidation = await filterIndexableUrls(
      base44,
      staticValidation.accepted
    );
    const accepted = dynamicValidation.accepted;
    const rejected = [
      ...staticValidation.rejected,
      ...dynamicValidation.rejected,
    ];

    if (accepted.length === 0) {
      return jsonError(400, 'No valid indexable URL', { rejected });
    }

    const batches = chunkUrls(accepted, INDEXNOW_BATCH_SIZE);
    const results: Awaited<ReturnType<typeof submitIndexNowBatch>>[] = [];

    for (let index = 0; index < batches.length; index += 1) {
      const urls = batches[index];
      const result = await submitIndexNowBatch(urls);
      results.push(result);

      const log = {
        event: 'indexnow.submit',
        actor,
        batch: index + 1,
        total_batches: batches.length,
        count: urls.length,
        status: result.status,
        ok: result.ok,
        message: result.message,
      };

      if (result.ok) {
        console.log(JSON.stringify(log));
      } else {
        console.error(
          JSON.stringify({
            ...log,
            response: result.response,
            retry_after: result.retry_after,
          })
        );
      }

      // 429 : ne pas insister sur les lots suivants.
      if (result.status === 429) break;
    }

    const attempted = results.reduce((sum, result) => sum + result.count, 0);
    const delivered = results
      .filter((result) => result.ok)
      .reduce((sum, result) => sum + result.count, 0);
    const skipped = accepted.length - attempted;
    const success =
      results.length > 0 &&
      results.every((result) => result.ok) &&
      skipped === 0;

    const allFailed =
      results.length > 0 && results.every((result) => !result.ok);
    const firstFailedStatus = results.find((result) => !result.ok)?.status || 0;
    const responseStatus = allFailed
      ? [400, 403, 422, 429].includes(firstFailedStatus)
        ? firstFailedStatus
        : 502
      : 200;

    const headers: Record<string, string> = { 'Cache-Control': 'no-store' };
    if (responseStatus === 429) {
      headers['Retry-After'] =
        results.find((result) => result.retry_after)?.retry_after || '60';
    }

    return Response.json(
      {
        success,
        host: INDEXNOW_HOST,
        keyLocation: INDEXNOW_KEY_LOCATION,
        submitted: delivered,
        attempted,
        delivered,
        accepted: accepted.length,
        skipped,
        rejected,
        batches: results,
      },
      { status: responseStatus, headers }
    );
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : 'Unexpected error' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}