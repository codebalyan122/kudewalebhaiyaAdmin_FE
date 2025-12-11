// src/services/api.ts
const API_BASE_URL = "http://localhost:3000/api/"; // adjust as needed

export const apiClient = {
  async request<T = any>(endpoint: string, options: RequestInit = {}) {
    const token = localStorage.getItem("authToken");
    console.log("API token:", token);

    const headers = {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    };
    console.log("API headers:", headers);

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    let responseBody: any = null;
    try {
      responseBody = await response.json();
    } catch {
      // ignore JSON parse error for empty responses
    }

    if (!response.ok) {
      const message =
        responseBody?.message ||
        responseBody?.error ||
        `API Error: ${response.status} ${response.statusText}`;
      throw new Error(message);
    }

    return responseBody as T;
  },

  get<T = any>(endpoint: string) {
    return this.request<T>(endpoint, { method: "GET" });
  },

  post<T = any>(endpoint: string, data: any) {
    return this.request<T>(endpoint, {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  put<T = any>(endpoint: string, data: any) {
    return this.request<T>(endpoint, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },

  delete<T = any>(endpoint: string) {
    return this.request<T>(endpoint, { method: "DELETE" });
  },
};
