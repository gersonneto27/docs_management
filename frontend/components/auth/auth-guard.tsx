"use client";

import type React from "react";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";

interface AuthGuardProps {
  children: React.ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      // Aguardar um pouco para garantir que o localStorage foi atualizado
      await new Promise((resolve) => setTimeout(resolve, 100));

      const authenticated = isAuthenticated();
      console.log("AuthGuard check:", {
        authenticated,
        hasAccessToken:
          typeof window !== "undefined"
            ? !!localStorage.getItem("accessToken")
            : false,
        hasRefreshToken:
          typeof window !== "undefined"
            ? !!localStorage.getItem("refreshToken")
            : false,
        hasIsAuthenticated:
          typeof window !== "undefined"
            ? localStorage.getItem("isAuthenticated") === "true"
            : false,
        userInStorage:
          typeof window !== "undefined"
            ? !!localStorage.getItem("user")
            : false,
      });

      setIsAuth(authenticated);
      setIsLoading(false);

      if (!authenticated) {
        console.log("Not authenticated, redirecting to login");
        router.push("/login");
      } else {
        console.log("Authenticated, showing content");
      }
    };

    checkAuth();
  }, [router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 dark:border-white"></div>
      </div>
    );
  }

  if (!isAuth) {
    return null;
  }

  return <>{children}</>;
}
