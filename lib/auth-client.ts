import { jwtClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
import { getBackendOrigin } from "./api-config";
import { clearAuthTokenCache } from "./authenticated-fetch";

export const authClient = createAuthClient({
  baseURL:
    typeof window !== "undefined"
      ? window.location.origin
      : getBackendOrigin(),

  plugins: [jwtClient()],

  fetchOptions: {
    credentials: "include",
  },
});

export async function signInWithGoogle(): Promise<string | null> {
  clearAuthTokenCache();
  const origin = window.location.origin;
  const { error } = await authClient.signIn.social({
    provider: "google",
    callbackURL: `${origin}/dashboard`,
    errorCallbackURL: `${origin}/sign-in?error=google_auth_failed`,
  });

  if (error) {
    return (
      error.message ||
      "Unable to sign in with Google right now. Please try again."
    );
  }

  return null;
}

export const { useSession, signIn, signUp, signOut } = authClient;
