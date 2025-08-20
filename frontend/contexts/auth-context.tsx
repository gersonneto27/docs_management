"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { apiService } from "@/lib/api";

interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  is_staff: boolean;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    setIsLoading(true);

    try {
      // Verificar se há token no localStorage
      const storedUser = apiService.getStoredUser();
      const accessToken =
        typeof window !== "undefined"
          ? localStorage.getItem("accessToken")
          : null;

      console.log("Auth initialization:", {
        storedUser: !!storedUser,
        accessToken: !!accessToken,
        tokens: apiService.getTokensStatus(),
      });

      if (storedUser && accessToken) {
        // Validar token fazendo uma requisição para o perfil
        try {
          const profile = await apiService.getProfile();
          setUser(profile as User);
          console.log("User authenticated successfully");
        } catch (error) {
          console.error("Erro ao validar token:", error);
          // Token inválido ou expirado, limpar dados
          apiService.logout();
          setUser(null);
        }
      } else {
        console.log("No valid token found, clearing auth state");
        // Não há token válido, garantir que está limpo
        apiService.logout();
        setUser(null);
      }
    } catch (error) {
      console.error("Erro ao inicializar autenticação:", error);
      apiService.logout();
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };
  const login = async (email: string, password: string) => {
    try {
      const response = await apiService.login(email, password);
      setUser(response.user);
    } catch (error) {
      console.error("Erro no login:", error);
      throw error;
    }
  };

  const logout = () => {
    apiService.logout();
    setUser(null);
  };

  const refreshUser = async () => {
    try {
      const profile = await apiService.getProfile();
      setUser(profile as User);
    } catch (error) {
      console.error("Erro ao atualizar perfil:", error);
      logout();
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider");
  }
  return context;
}
