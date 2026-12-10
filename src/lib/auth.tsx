"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export interface AdminAuthUser {
  id: string;
  name: string;
  email: string;
  role: "super_admin";
  jobTitle?: string;
  isActive: boolean;
}

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

interface AuthContextValue {
  status: AuthStatus;
  user: AdminAuthUser | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
  apiRequest: <T = unknown>(path: string, init?: RequestInit) => Promise<T>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function getApiBaseUrl(): string {
  return "";
}

export function AdminAuthProvider({
  children,
  initialUser = null,
}: {
  children: ReactNode;
  initialUser?: AdminAuthUser | null;
}) {
  const [status, setStatus] = useState<AuthStatus>(
    initialUser ? "authenticated" : "unauthenticated",
  );
  const [user, setUser] = useState<AdminAuthUser | null>(initialUser);
  const [token, setToken] = useState<string | null>(initialUser ? "cookie-session" : null);
  const tokenRef = useRef<string | null>(token);

  useEffect(() => {
    tokenRef.current = token;
  }, [token]);

  const clearSession = useCallback(() => {
    tokenRef.current = null;
    setToken(null);
    setUser(null);
    setStatus("unauthenticated");
  }, []);

  const refreshSession = useCallback(async (force = false) => {
    if (initialUser && !force) return;
    if (!force) setStatus("loading");
    try {
      const res = await fetch("/api/admin/session", {
        credentials: "include",
        cache: "no-store",
      });
      if (!res.ok) {
        clearSession();
        return;
      }
      const json = (await res.json()) as {
        authenticated?: boolean;
        user?: AdminAuthUser;
      };
      if (json.authenticated && json.user) {
        setUser(json.user);
        setToken("cookie-session");
        setStatus("authenticated");
      } else {
        clearSession();
      }
    } catch {
      clearSession();
    }
  }, [clearSession, initialUser]);

  useEffect(() => {
    if (!initialUser) {
      void refreshSession(false);
    }
  }, [initialUser, refreshSession]);

  useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        void refreshSession(true);
      }
    };
    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, [refreshSession]);

  const apiRequest = useCallback(
    async <T = unknown>(path: string, init: RequestInit = {}): Promise<T> => {
      const headers = new Headers(init.headers);
      if (!headers.has("Content-Type") && init.body && !(init.body instanceof FormData)) {
        headers.set("Content-Type", "application/json");
      }
      const res = await fetch(path, {
        ...init,
        headers,
        credentials: "include",
      });

      const json = (await res.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
        data?: T;
      } | null;

      if (res.status === 401) {
        clearSession();
        throw new Error(json?.message || "Admin session expired. Please sign in again.");
      }

      if (!res.ok || (json && json.success === false)) {
        throw new Error(json?.message || `Request failed (HTTP ${res.status})`);
      }

      return (json && "data" in json ? json.data : json) as T;
    },
    [clearSession],
  );

  const login = useCallback(async (email: string, password: string) => {
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });
    const json = (await res.json().catch(() => null)) as {
      success?: boolean;
      message?: string;
      data?: { token?: string; user?: AdminAuthUser };
    } | null;

    if (!res.ok || !json?.success || !json.data?.user) {
      throw new Error(json?.message || "Invalid email or password.");
    }

    const tok = json.data.token || "cookie-session";
    tokenRef.current = tok;
    setToken(tok);
    setUser(json.data.user);
    setStatus("authenticated");
  }, []);

  const logout = useCallback(async () => {
    try {
      await fetch("/api/admin/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch {
      // Ignore network errors during logout
    }
    clearSession();
  }, [clearSession]);

  const forceRefreshSession = useCallback(() => refreshSession(true), [refreshSession]);

  return (
    <AuthContext.Provider value={{ status, user, token, login, logout, refreshSession: forceRefreshSession, apiRequest }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AdminAuthProvider");
  return ctx;
}

export function useOptionalAuth(): AuthContextValue | null {
  return useContext(AuthContext);
}
