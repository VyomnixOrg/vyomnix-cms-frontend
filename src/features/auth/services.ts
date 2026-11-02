import { apiClient } from "@/common/services/apiClient";
import type { ApiResponse } from "@/common/types/api";
import { useAuthStore } from "./store";
import type { AuthResponse, LoginRequest, RegisterRequest, User } from "./types";

export async function registerUser(payload: RegisterRequest): Promise<User> {
  const response = await apiClient.post<ApiResponse<User>>(
    "/auth/register",
    payload
  );
  return response.data.data;
}

export async function loginUser(payload: LoginRequest): Promise<AuthResponse> {
  const response = await apiClient.post<ApiResponse<AuthResponse>>(
    "/auth/login",
    payload
  );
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