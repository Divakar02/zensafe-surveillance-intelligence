const API_BASE_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
export const apiUrl = (path) => `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
export async function apiFetch(path, options = {}) {
  const response = await fetch(apiUrl(path), { ...options, headers: { ...(options.body ? { "Content-Type": "application/json" } : {}), ...options.headers } });
  const contentType = response.headers.get("content-type") || "";
  const payload = contentType.includes("application/json") ? await response.json() : await response.text();
  if (!response.ok) throw new Error(payload?.message || `Request failed (${response.status})`);
  return payload;
}
export const backendConfigured = Boolean(import.meta.env.VITE_API_URL);
