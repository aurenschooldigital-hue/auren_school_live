"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { ApiError } from "@/lib/apiClient";
import { authService } from "@/services/authService";
import { LoginPayload, User } from "@/types/authTypes";
import {
  getAuthTokenCookie,
  removeAuthTokenCookie,
  setAuthTokenCookie,
} from "@/lib/cookies";
import { showToast } from "@/lib/toast";

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (payload: LoginPayload, rememberMe?: boolean) => Promise<void>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function clearClientStorage() {
  removeAuthTokenCookie();
  if (typeof window !== "undefined") {
    localStorage.removeItem("auren_user");
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const refreshProfile = useCallback(async () => {
    const token = getAuthTokenCookie();
    if (!token) {
      clearClientStorage();
      setUser(null);
      setIsLoading(false);
      return;
    }

    try {
      const res = await authService.getProfile();
      if (res.data) {
        setUser(res.data);
        if (typeof window !== "undefined") {
          localStorage.setItem("auren_user", JSON.stringify(res.data));
        }
      }
    } catch (err) {
      const isAuthFailure =
        err instanceof ApiError &&
        (err.status === 401 || err.status === 403);
      if (isAuthFailure) {
        clearClientStorage();
        setUser(null);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    const initSession = async () => {
      const token = getAuthTokenCookie();
      if (!token) {
        clearClientStorage();
        await Promise.resolve();
        if (isMounted) {
          setUser(null);
          setIsLoading(false);
        }
        return;
      }

      try {
        const res = await authService.getProfile();
        if (isMounted && res.data) {
          setUser(res.data);
          if (typeof window !== "undefined") {
            localStorage.setItem("auren_user", JSON.stringify(res.data));
          }
        }
      } catch (err) {
        const isAuthFailure =
          err instanceof ApiError &&
          (err.status === 401 || err.status === 403);

        if (isAuthFailure) {
          clearClientStorage();
          if (isMounted) setUser(null);
        } else if (typeof window !== "undefined") {
          const cached = localStorage.getItem("auren_user");
          if (cached && isMounted) {
            try {
              setUser(JSON.parse(cached));
            } catch {
              // Ignore invalid cache
            }
          }
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void initSession();

    return () => {
      isMounted = false;
    };
  }, []);

  const login = async (payload: LoginPayload, rememberMe = false) => {
    const res = await authService.login(payload);
    setAuthTokenCookie(res.data.token, rememberMe ? 7 : 1);
    setUser(res.data.user);
    if (typeof window !== "undefined") {
      localStorage.setItem("auren_user", JSON.stringify(res.data.user));
    }
    showToast(
      `Welcome back, ${res.data.user.username}! Signed in successfully.`,
      "success",
      "Portal Access Granted"
    );
    router.replace("/enquiries");
  };

  const logout = () => {
    clearClientStorage();
    setUser(null);
    showToast("You have been signed out safely.", "success", "Session Ended");
    router.replace("/login");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: Boolean(user),
        login,
        logout,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}