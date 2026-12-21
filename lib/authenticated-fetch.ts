interface CachedJwtToken {
  token: string;
  expiresAtMs: number;
}

const EXPIRY_SAFETY_BUFFER_MS = 45_000;
const FALLBACK_TTL_MS = 5 * 60_000;

let cachedJwt: CachedJwtToken | null = null;
let inFlightTokenRequest: Promise<string | null> | null = null;

function decodeJwtExpMs(token: string): number {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) {
      return Date.now() + FALLBACK_TTL_MS;
    }

    const base64Url = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64Url.padEnd(
      base64Url.length + ((4 - (base64Url.length % 4)) % 4),
      "="
    );
    const decoded =
      typeof atob === "function"
        ? atob(padded)
        : Buffer.from(padded, "base64").toString("utf8");
    const payload = JSON.parse(decoded) as { exp?: unknown };

    if (typeof payload.exp === "number" && Number.isFinite(payload.exp)) {
      return payload.exp * 1000;
    }
  } catch {
    // Fall back to a conservative short TTL if payload inspection fails
  }

  return Date.now() + FALLBACK_TTL_MS;
}

export function clearAuthTokenCache(): void {
  cachedJwt = null;
  inFlightTokenRequest = null;
}

function getAuthTokenEndpoint(): string {
  if (typeof window !== "undefined") {
    return "/api/auth/token";
  }
  return `${
    (process.env.BACKEND_URL ?? process.env.NEXT_PUBLIC_AUTH_URL ?? "http://localhost:5000")
      .trim()
      .replace(/\/+$/, "")
  }/api/auth/token`;
}

export async function getAuthJwtToken(
  forceRefresh = false
): Promise<string | null> {
  if (
    !forceRefresh &&
    cachedJwt &&
    Date.now() + EXPIRY_SAFETY_BUFFER_MS < cachedJwt.expiresAtMs
  ) {
    return cachedJwt.token;
  }

  if (forceRefresh) {
    cachedJwt = null;
  }

  if (inFlightTokenRequest && !forceRefresh) {
    return inFlightTokenRequest;
  }

  const requestPromise = (async (): Promise<string | null> => {
    try {
      const response = await fetch(getAuthTokenEndpoint(), {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      if (!response.ok) {
        cachedJwt = null;
        return null;
      }

      const data = (await response.json().catch(() => null)) as {
        token?: unknown;
      } | null;

      if (typeof data?.token !== "string" || !data.token.trim()) {
        cachedJwt = null;
        return null;
      }

      const token = data.token.trim();
      cachedJwt = {
        token,
        expiresAtMs: decodeJwtExpMs(token),
      };
      return token;
    } catch {
      cachedJwt = null;
      return null;
    }
  })();

  inFlightTokenRequest = requestPromise;
  return requestPromise.finally(() => {
    if (inFlightTokenRequest === requestPromise) {
      inFlightTokenRequest = null;
    }
  });
}

function buildMissingTokenResponse(): Response {
  return new Response(
    JSON.stringify({
      success: false,
      statusCode: 401,
      message: "Authentication required. Please sign in to continue.",
    }),
    {
      status: 401,
      headers: { "Content-Type": "application/json" },
    }
  );
}

export async function authorizedFetch(
  input: RequestInfo | URL,
  init: RequestInit = {}
): Promise<Response> {
  const token = await getAuthJwtToken(false);
  if (!token) {
    return buildMissingTokenResponse();
  }

  const executeRequest = (bearerToken: string): Promise<Response> => {
    const headers = new Headers(init.headers);
    headers.set("Authorization", `Bearer ${bearerToken}`);
    return fetch(input, {
      ...init,
      headers,
      credentials: init.credentials ?? "include",
    });
  };

  const response = await executeRequest(token);

  if (response.status !== 401) {
    return response;
  }

  // Refresh the JWT once on 401 in case the cached token expired or was invalidated
  const refreshedToken = await getAuthJwtToken(true);
  if (!refreshedToken) {
    clearAuthTokenCache();
    return response;
  }

  const retryResponse = await executeRequest(refreshedToken);
  if (retryResponse.status === 401) {
    clearAuthTokenCache();
  }

  return retryResponse;
}
