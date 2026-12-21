
import { createAuthClient } from "better-auth/react";
import { getBackendOrigin } from "./api-config";

export const authClient = createAuthClient({
  baseURL:
    typeof window !== "undefined"
      ? window.location.origin
      : getBackendOrigin(),

  fetchOptions: {
    credentials: "include",
  },
});

export const { useSession, signIn, signUp, signOut } = authClient;
