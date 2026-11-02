const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

export const env = {
  apiUrl: API_URL,
} as const;