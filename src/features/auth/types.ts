export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "superadmin";
  createdAt: string;
  updatedAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
}
