import { apiClient } from "@/common/services/apiClient";
import type { ApiResponse } from "@/common/types/api";
import { useAuthStore } from "./store";
import type { AuthResponse, LoginRequest, User } from "./types";

export type SignupRequest = { name: string; email: string; password: string; workspaceName: string; workspaceSlug: string };
export type SignupResponse = AuthResponse & { publicApiKey: string };

export async function loginUser(payload: LoginRequest): Promise<AuthResponse> {
  const response = await apiClient.post<ApiResponse<AuthResponse>>(
    "/auth/login",
    payload
  );
  return response.data.data;
}

export async function signupUser(payload: SignupRequest): Promise<SignupResponse> {
  const response = await apiClient.post<ApiResponse<SignupResponse>>("/auth/signup", payload);
  return response.data.data;
}

export async function getCurrentUser(): Promise<User> {
  const response = await apiClient.get<ApiResponse<User>>("/auth/me");
  return response.data.data;
}

export async function logout(): Promise<void> {
  try {
    await apiClient.post("/auth/logout");
  } catch {
  } finally {
    useAuthStore.getState().clearSession();
  }
}

export async function requestPasswordReset(email: string): Promise<string> {
  return (await apiClient.post<{ message: string }>("/auth/forgot-password", { email: email.trim().toLowerCase() })).data.message;
}

export async function completePasswordReset(email: string, code: string, password: string): Promise<void> {
  await apiClient.post("/auth/reset-password", { email: email.trim().toLowerCase(), code, password });
  useAuthStore.getState().clearSession();
}
