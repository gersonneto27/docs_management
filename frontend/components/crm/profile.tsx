"use client";

import type React from "react";
import {
  LogOut,
  MoveUpRight,
  Settings,
  CreditCard,
  FileText,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { logout } from "@/lib/auth";
import { useEffect, useState } from "react";
import { apiService } from "@/lib/api";


interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  is_staff: boolean;
}

export default function Profile({ avatar }: { avatar?: string }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Carregar dados do usuário do localStorage ou da API
    const storedUser = apiService.getStoredUser();
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  const handleLogout = async () => {
    await logout();
  };

  const userName = user
    ? `${user.first_name} ${user.last_name}`.trim()
    : "Usuário";
  const userRole = user?.is_staff ? "Administrador" : "Usuário";

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="relative overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
        <div className="relative px-6 pt-12 pb-6">
          <div className="flex items-center gap-4 mb-8">
            <div className="relative shrink-0">
              <Image
                src={avatar || "/placeholder.svg"}
                alt={userName}
                width={72}
                height={72}
                className="rounded-full ring-4 ring-white dark:ring-zinc-900 object-cover"
              />
              <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-zinc-900" />
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                {userName}
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400">{userRole}</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {user?.email}
              </p>
            </div>
          </div>
          <div className="h-px bg-zinc-200 dark:bg-zinc-800 my-6" />
          <div className="space-y-2">
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center justify-between p-2 
                                hover:bg-zinc-50 dark:hover:bg-zinc-800/50 
                                rounded-lg transition-colors duration-200"
            >
              <div className="flex items-center gap-2">
                <LogOut className="w-4 h-4" />
                <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  Sair
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
