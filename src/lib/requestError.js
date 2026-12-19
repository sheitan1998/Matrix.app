const NETWORK_PATTERN = /failed to fetch|networkerror|load failed|fetch failed|network request failed/i;

export function describeRequestError(error, endpoint = "requête") {
  if (!error) return `${endpoint} · erreur inconnue`;

  const status = error?.status ?? error?.response?.status;
  const responseData = error?.response?.data;
  const backendMessage =
    error?.data?.error ||
    error?.data?.message ||
    responseData?.error ||
    responseData?.message ||
    (typeof responseData === "string" ? responseData : "");

  let message = backendMessage || error?.message || "Erreur inconnue";
  if (typeof message !== "string") {
    try {
      message = JSON.stringify(message);
    } catch {
      message = String(message);
    }
  }
  if (NETWORK_PATTERN.test(message)) {
    message = `Réseau/CORS : la requête n'a pas atteint le serveur (${message}).`;
  }

  const label = error?.endpoint || endpoint || "requête";
  const parts = [label];
  if (status) parts.push(`HTTP ${status}`);
  parts.push(message);
  return parts.join(" · ");
}