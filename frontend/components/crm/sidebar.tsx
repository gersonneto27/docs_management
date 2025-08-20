"use client";

import type React from "react";

import {
  BarChart2,
  Users,
  FileText,
  Calendar,
  MessageSquare,
  DollarSign,
  Settings,
  HelpCircle,
  Menu,
  UserPlus,
  ClipboardList,
} from "lucide-react";

import { Home } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function Sidebar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  function handleNavigation() {
    setIsMobileMenuOpen(false);
  }

  function NavItem({
    href,
    icon: Icon,
    children,
    subItems,
  }: {
    href: string;
    icon: any;
    children: React.ReactNode;
    subItems?: Array<{ href: string; label: string; icon?: any }>;
  }) {
    const isActive = pathname === href || pathname.startsWith(`${href}/`);
    const [isOpen, setIsOpen] = useState(isActive);

    return (
      <div>
        <Link
          href={href}
          onClick={handleNavigation}
          className={cn(
            "flex items-center px-2 py-1.5 text-xs rounded-md transition-colors",
            isActive
              ? "bg-gray-100 dark:bg-[#1F1F23] text-gray-900 dark:text-white"
              : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-[#1F1F23]"
          )}
        >
          <Icon className="h-3.5 w-3.5 mr-2 flex-shrink-0" />
          <span className="flex-1">{children}</span>
          {subItems && subItems.length > 0 && (
            <button
              onClick={(e) => {
                e.preventDefault();
                setIsOpen(!isOpen);
              }}
              className="ml-auto"
            >
              <svg
                className={`w-4 h-4 transition-transform ${
                  isOpen ? "transform rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          )}
        </Link>

        {subItems && subItems.length > 0 && isOpen && (
          <div className="ml-6 mt-1 space-y-1">
            {subItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={handleNavigation}
                className={cn(
                  "flex items-center px-3 py-2 text-sm rounded-md transition-colors",
                  pathname === item.href
                    ? "bg-gray-100 dark:bg-[#1F1F23] text-gray-900 dark:text-white"
                    : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-[#1F1F23]"
                )}
              >
                {item.icon && (
                  <item.icon className="h-4 w-4 mr-3 flex-shrink-0" />
                )}
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        className="lg:hidden fixed top-4 left-4 z-[70] p-2 rounded-lg bg-white dark:bg-[#0F0F12] shadow-md"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <Menu className="h-5 w-5 text-gray-600 dark:text-gray-300" />
      </button>
      <nav
        className={`
                fixed inset-y-0 left-0 z-[70] w-64 bg-white dark:bg-[#0F0F12] transform transition-transform duration-200 ease-in-out
                lg:translate-x-0 lg:static lg:w-64 border-r border-gray-200 dark:border-[#1F1F23]
                ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
            `}
      >
        <div className="h-full flex flex-col">
          <Link
            href="/"
            className="h-14 px-4 flex items-center border-b border-gray-200 dark:border-[#1F1F23]"
          >
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-gray-900 dark:bg-white flex items-center justify-center text-white dark:text-gray-900 font-bold text-sm">
                A
              </div>
              <span className="text-xs font-semibold hover:cursor-pointer text-gray-900 dark:text-white">
                APP ACI 5.0
              </span>
            </div>
          </Link>

          <div className="flex-1 overflow-y-auto py-4 px-4">
            <div className="space-y-4">
              <div>
                <div className="px-2 mb-1 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Principal
                </div>
                <div className="space-y-1">
                  <NavItem href="/crm" icon={Home}>
                    CRM
                  </NavItem>
                  <NavItem
                    href="/crm/clientes"
                    icon={Users}
                    subItems={[
                      {
                        href: "/crm/clientes/adicionar",
                        label: "Adicionar Cliente",
                        icon: UserPlus,
                      },
                    ]}
                  >
                    Clientes
                  </NavItem>
                  <NavItem href="#" icon={ClipboardList}>
                    Tipo Documento
                  </NavItem>
                </div>
              </div>
            </div>
          </div>

          <div className="px-4 py-4 border-t border-gray-200 dark:border-[#1F1F23]">
            <div className="space-y-1">
              <NavItem href="#" icon={Settings}>
                Configurações
              </NavItem>
            </div>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-[65] lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
}
