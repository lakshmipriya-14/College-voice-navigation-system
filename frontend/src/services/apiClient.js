import { API_CONFIG } from "../config/appConfig";

/**
 * Reusable HTTP client for backend communication.
 * Includes timeout handling and optional IMS auth header injection.
 */
export async function apiRequest(
  path,
  { method = "GET", params = null, authToken = null, signal = null } = {}
) {
  const url = new URL(`${API_CONFIG.baseUrl}${path}`);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, String(value));
      }
    });
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(
    () => controller.abort(),
    API_CONFIG.requestTimeoutMs
  );

  if (signal) {
    signal.addEventListener("abort", () => controller.abort(), { once: true });
  }

  const headers = {
    Accept: "application/json",
  };
  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }

  try {
    const response = await fetch(url.toString(), {
      method,
      headers,
      signal: controller.signal,
    });

    if (!response.ok) {
      return {
        ok: false,
        data: null,
        error: `Server responded with status ${response.status}`,
      };
    }

    const data = await response.json();
    return { ok: true, data, error: null };
  } catch (err) {
    return {
      ok: false,
      data: null,
      error:
        err.name === "AbortError"
          ? "Request timed out while contacting navigation server."
          : "Navigation backend is unreachable.",
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
