import { isApiError } from "@/common/types/api";

export function getErrorMessage(error: unknown): string {
  if (isApiError(error)) return error.message;
  return "An unexpected error occurred. Please try again.";
}