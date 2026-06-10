import { useEffect, useState } from "react";
import type { DashboardData } from "../types";

const TOKEN_KEY = "fitquest_token";
const UNAUTHORIZED_EVENT = "fitquest:unauthorized";

export function token() {
  return localStorage.getItem(TOKEN_KEY);
}

export function saveToken(value: string) {
  localStorage.setItem(TOKEN_KEY, value);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export async function api<T>(url: string, options: RequestInit = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token() ? { Authorization: `Bearer ${token()}` } : {}),
      ...options.headers,
    },
  });

  if (response.status === 401) {
    clearToken();
    window.dispatchEvent(new Event(UNAUTHORIZED_EVENT));
  }

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error || "Erro na requisicao.");
  }

  if (response.status === 204) return null as T;
  return response.json() as Promise<T>;
}

export function useAuth() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token()) {
      setLoading(false);
      return;
    }

    api<DashboardData>("/api/me")
      .then(setData)
      .catch(() => clearToken())
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const onUnauthorized = () => setData(null);
    window.addEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
  }, []);

  const logout = async () => {
    await api("/api/auth/logout", { method: "POST" }).catch(() => null);
    clearToken();
    setData(null);
  };

  return { data, setData, loading, logout };
}
