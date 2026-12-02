// Auth Context
// Manages JWT authentication state across the app and verifies persisted tokens

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import api, { TOKEN_STORAGE_KEY, USER_STORAGE_KEY } from "../services/api.js";

const AuthContext = createContext(null);

const readStoredUser = () => {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY));
  const [user, setUser] = useState(readStoredUser);
  const [authLoading, setAuthLoading] = useState(() => Boolean(localStorage.getItem(TOKEN_STORAGE_KEY)));

  const persistSession = useCallback((nextToken, nextUser) => {
    localStorage.setItem(TOKEN_STORAGE_KEY, nextToken);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser));
    setToken(nextToken);
    setUser(nextUser);
  }, []);

  const clearSession = useCallback(() => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    setToken(null);
    setUser(null);
  }, []);

  // Verify stored JWT on mount so stale/expired tokens don't leave ghost UI
  useEffect(() => {
    const verifyToken = async () => {
      const storedToken = localStorage.getItem(TOKEN_STORAGE_KEY);
      if (!storedToken) {
        setAuthLoading(false);
        return;
      }

      try {
        const res = await api.get("/auth/me");
        setUser(res.data.user);
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(res.data.user));
      } catch {
        clearSession();
      } finally {
        setAuthLoading(false);
      }
    };

    verifyToken();
  }, [clearSession]);

  // Listen for 401 invalidations triggered by the Axios response interceptor
  useEffect(() => {
    const handleUnauthorized = () => clearSession();
    window.addEventListener("fh:unauthorized", handleUnauthorized);
    return () => window.removeEventListener("fh:unauthorized", handleUnauthorized);
  }, [clearSession]);

  const login = async (credentials) => {
    const res = await api.post("/auth/login", credentials);
    persistSession(res.data.token, res.data.user);
    return res.data;
  };

  const register = async (payload) => {
    const res = await api.post("/auth/register", payload);
    persistSession(res.data.token, res.data.user);
    return res.data;
  };

  const logout = () => {
    clearSession();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        authLoading,
        isAuthenticated: Boolean(token && user),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return ctx;
};
