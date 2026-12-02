// Central Axios instance with automatic JWT Bearer token attachment.

import axios from "axios";

const rawApiUrl = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

export const TOKEN_STORAGE_KEY = "fh_token";
export const USER_STORAGE_KEY = "fh_user";

const api = axios.create({
  baseURL: rawApiUrl.endsWith("/api") ? rawApiUrl : `${rawApiUrl}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT from localStorage on every outgoing request if present
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Clear expired/invalid JWT sessions when protected endpoints return 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url || "";
    const isAuthAttempt = url.includes("/auth/login") || url.includes("/auth/register");

    if (status === 401 && !isAuthAttempt) {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      localStorage.removeItem(USER_STORAGE_KEY);
      window.dispatchEvent(new Event("fh:unauthorized"));
    }

    return Promise.reject(error);
  }
);

export default api;
