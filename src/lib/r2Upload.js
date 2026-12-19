import { base44 } from "@/api/base44Client";

const UPLOAD_TIMEOUT_MS = 300000;

function uploadError(message, { status, endpoint } = {}) {
  const error = new Error(message);
  if (status) error.status = status;
  if (endpoint) error.endpoint = endpoint;
  return error;
}

function r2ErrorMessage(text) {
  if (!text) return "";
  const match = String(text).match(/<Message>([^<]+)<\/Message>/i);
  if (match?.[1]) return match[1].trim();
  return String(text).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 300);
}

/**
 * Uploads a file straight to Cloudflare R2 (S3 API) via a presigned URL
 * returned by the r2Upload backend function. Returns the public URL.
 */
export async function uploadToR2(file, folder = "cosmetics") {
  if (!file) {
    throw uploadError("Aucun fichier sélectionné.", { endpoint: "POST /functions/r2Upload" });
  }

  let res;
  try {
    res = await base44.functions.invoke("r2Upload", {
      filename: file.name,
      folder,
      size: file.size,
      contentType: file.type || undefined,
    });
  } catch (error) {
    const rawMessage =
      error?.response?.data?.error ||
      error?.response?.data?.message ||
      error?.message ||
      "";
    throw uploadError(
      /failed to fetch|networkerror|load failed|fetch failed/i.test(rawMessage)
        ? "Réseau/CORS : la requête n'a pas atteint le serveur."
        : rawMessage || "La préparation de l'upload a échoué.",
      {
        status: error?.response?.status || error?.status,
        endpoint: "POST /functions/r2Upload",
      }
    );
  }

  const data = res?.data || {};
  if (data.error) {
    throw uploadError(data.error, {
      status: res?.status,
      endpoint: "POST /functions/r2Upload",
    });
  }
  if (!data.uploadUrl || !data.publicUrl) {
    throw uploadError("Réponse backend incomplète : URL d'upload indisponible.", {
      status: res?.status,
      endpoint: "POST /functions/r2Upload",
    });
  }

  let storageHost = "stockage R2";
  try {
    storageHost = new URL(data.uploadUrl).host;
  } catch {
    // Keep the generic label when the URL cannot be parsed.
  }
  const endpoint = `PUT https://${storageHost}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), UPLOAD_TIMEOUT_MS);

  try {
    const put = await fetch(data.uploadUrl, {
      method: "PUT",
      body: file,
      headers: { "Content-Type": file.type || "application/octet-stream" },
      signal: controller.signal,
    });

    if (!put.ok) {
      const text = await put.text().catch(() => "");
      throw uploadError(r2ErrorMessage(text) || `Échec de l'upload R2 (HTTP ${put.status}).`, {
        status: put.status,
        endpoint,
      });
    }
  } catch (error) {
    if (error?.name === "AbortError") {
      throw uploadError(
        `Délai d'upload dépassé (${Math.round(UPLOAD_TIMEOUT_MS / 1000)} s). Réduis le fichier ou vérifie la connexion.`,
        { endpoint }
      );
    }
    if (error?.endpoint) throw error;
    throw uploadError(
      /failed to fetch|networkerror|load failed|fetch failed/i.test(error?.message || "")
        ? "Réseau/CORS : la requête n'a pas atteint le stockage."
        : error?.message || "L'upload vers le stockage a échoué.",
      { endpoint }
    );
  } finally {
    clearTimeout(timer);
  }

  return data.publicUrl;
}