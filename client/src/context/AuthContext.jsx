import { createContext, useContext, useEffect, useState, useCallback } from "react";
import api, { setAccessToken } from "../services/api.js";
import authService from "../services/authService.js";

const AuthContext = createContext(null);

// Keeps the logged-in user + tokens in memory and localStorage,
// and exposes login/register/logout to the rest of the app.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("sistok_user");
    const token = localStorage.getItem("sistok_access_token");
    if (stored && token) {
      setUser(JSON.parse(stored));
      setAccessToken(token);
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (credentials) => {
    const { user: loggedInUser, accessToken, refreshToken } = await authService.login(credentials);
    localStorage.setItem("sistok_user", JSON.stringify(loggedInUser));
    localStorage.setItem("sistok_access_token", accessToken);
    localStorage.setItem("sistok_refresh_token", refreshToken);
    setAccessToken(accessToken);
    setUser(loggedInUser);
    return loggedInUser;
  }, []);

  const register = useCallback(async (payload) => {
    return authService.register(payload);
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.post("/auth/logout", {
        refreshToken: localStorage.getItem("sistok_refresh_token"),
      });
    } catch {
      // ignore network errors on logout, we clear local state regardless
    }
    localStorage.removeItem("sistok_user");
    localStorage.removeItem("sistok_access_token");
    localStorage.removeItem("sistok_refresh_token");
    setAccessToken(null);
    setUser(null);
  }, []);

  const value = { user, setUser, loading, login, register, logout, isAdmin: user?.role === "admin" };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuthContext must be used within AuthProvider");
  return ctx;
}
