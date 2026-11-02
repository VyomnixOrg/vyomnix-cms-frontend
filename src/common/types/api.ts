export type ApiErrorCode =
  | "validation"
  | "unauthorized"
  | "forbidden"
  | "conflict"
  | "not-found"
  | "network"
  | "server"
  | "unknown";

export class ApiError extends Error {
  readonly status: number | null;
  readonly code: ApiErrorCode;

  constructor(message: string, code: ApiErrorCode, status: number | null = null) {
    super(message);
    this.name = "ApiError";
    this.code = code;
    this.status = status;
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

export interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
}