// hooks/use-auth.ts
"use client";

import { useState, useEffect } from "react";

type User = {
  fullname: string;
  role: string;
  // add more fields as needed
};

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In real app: fetch /api/auth/me
    // For now — dummy
    const dummyUser = {
      fullname: "Samson Banankhu",
      role: "admin",
    };
    setUser(dummyUser);
    setLoading(false);
  }, []);

  const logout = () => {
    // In real app: call logout endpoint + clear cookies
    document.cookie = "access_token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
    window.location.href = "/login";
  };

  return { user, loading, logout };
}