import axios, {
  type AxiosError,
  type InternalAxiosRequestConfig,
} from "axios";
import {
  ApiError,
  type ApiErrorCode,
  type ApiResponse,
} from "@/common/types/api";
import { useAuthStore } from "@/features/auth/store";

const API_BASE_URL = "/api";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

type RetriableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

apiClient.interceptors.request.use((config) => {
  const { accessToken } = useAuthStore.getState();

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

function errorCodeFromStatus(status: number | undefined): ApiErrorCode {
  if (status === undefined) return "network";
  if (status === 400) return "validation";
  if (status === 401) return "unauthorized";
  if (status === 403) return "forbidden";
  if (status === 404) return "not-found";
  if (status === 409) return "conflict";
  if (status >= 500) return "server";
  return "unknown";
}

function toApiError(
  error: AxiosError<{ message?: string }>
): ApiError {
  if (error.response) {
    const status = error.response.status;
    const message = error.response.data?.message ?? "Something went wrong";
    return new ApiError(message, errorCodeFromStatus(status), status);
  }

  if (error.request) {
    return new ApiError(
      "Unable to reach the server. Please check your connection and try again.",
      "network"
    );
  }

  return new ApiError("Something went wrong. Please try again.", "unknown");
}

const rawClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

let refreshPromise: Promise<string | null> | null = null;

async function performRefresh(): Promise<string | null> {
  try {
    const response = await rawClient.post<ApiResponse<{ accessToken: string }>>(
      "/auth/refresh"
    );
    return response.data.data.accessToken;
  } catch {
    return null;
  }
}

export function refreshAccessToken(): Promise<string | null> {
  refreshPromise ??= performRefresh().finally(() => {
    refreshPromise = null;
  });
  return refreshPromise;
}

function shouldRetryOnUnauthorized(url: string | undefined): boolean {
  if (!url) return false;
  return !(
    url.startsWith("/auth/login") ||
    url.startsWith("/auth/refresh") ||
    url.startsWith("/auth/forgot-password") ||
    url.startsWith("/auth/reset-password")
  );
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<{ message?: string }>) => {
    const config = error.config as RetriableConfig | undefined;

    if (
      error.response?.status === 401 &&
      config &&
      !config._retry &&
      shouldRetryOnUnauthorized(config.url)
    ) {
      config._retry = true;

      const newAccessToken = await refreshAccessToken();

      if (newAccessToken) {
        useAuthStore.getState().setAccessToken(newAccessToken);
        config.headers.Authorization = `Bearer ${newAccessToken}`;
        return apiClient.request(config);
      }

      useAuthStore.getState().clearSession();
    }

    throw toApiError(error);
  }
);
