import { refreshAccessToken } from "@/common/services/apiClient";
import { getCurrentUser } from "./services";
import { useAuthStore } from "./store";

let restorePromise: Promise<void> | null = null;

async function restore(): Promise<void> {
  const { accessToken, setAccessToken, setSession, clearSession } =
    useAuthStore.getState();

  try {
    let token = accessToken;

    if (!token) {
      token = await refreshAccessToken();
      if (!token) {
        clearSession();
        return;
      }
      setAccessToken(token);
    }

    const user = await getCurrentUser();
    setSession(token, user);
  } catch {
    clearSession();
  }
}

export function restoreSession(): Promise<void> {
  restorePromise ??= restore().finally(() => {
    restorePromise = null;
  });
  return restorePromise;
}