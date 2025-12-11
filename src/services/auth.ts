// src/services/auth.ts
import { apiClient } from "./api";

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface SignupPayload {
  name: string;
  email: string;
  phone: string;
  password: string;
  address: Address;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  // add other fields as per backend (role, etc.)
}

export interface AuthResponse {
  token: string;
  user: User;
}

const AUTH_TOKEN_KEY = "authToken";
const USER_DATA_KEY = "userData";

export const authService = {
  async signup(payload: SignupPayload): Promise<AuthResponse> {
    const data = await apiClient.post<AuthResponse>("auth/signup", payload);

    // Persist
    localStorage.setItem("auth", JSON.stringify(data));
    localStorage.setItem(AUTH_TOKEN_KEY, data.token);
    localStorage.setItem(USER_DATA_KEY, JSON.stringify(data.user));

    return data;
  },

  async login(payload: LoginPayload): Promise<AuthResponse> {
    const data = await apiClient.post<AuthResponse>("auth/login", payload);

    localStorage.setItem("auth", JSON.stringify(data));
    localStorage.setItem(AUTH_TOKEN_KEY, data.token);
    localStorage.setItem(USER_DATA_KEY, JSON.stringify(data.user));

    return data;
  },

  logout() {
    localStorage.removeItem("auth");
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(USER_DATA_KEY);
  },

  getToken(): string | null {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  },

  getCurrentUser(): User | null {
    const stored = localStorage.getItem(USER_DATA_KEY);
    if (!stored) return null;
    try {
      return JSON.parse(stored) as User;
    } catch {
      return null;
    }
  },

  isAuthenticated(): boolean {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    return !!token;
  },
};
