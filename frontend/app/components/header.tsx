"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { User, Settings, LogOut } from "lucide-react";
import { usePathname } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function Header({ email }: { email: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const initials = email ? email.substring(0, 2).toUpperCase() : "NU";

  const { logout } = useAuth();

  const pathname = usePathname();

  const titles: Record<string, string> = {
    "/dashboard": "Početna",
    "/moj-profil": "Moj profil",
    "/prijave": "Moje prijave",
  };

  const pageTitle = titles[pathname] || "Sustav";

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="h-[70px] bg-white border-b flex items-center justify-between px-8 relative">
      <div className="text-lg font-medium text-gray-700">{pageTitle}</div>

      {/* User section */}
      <div className="relative" ref={dropdownRef}>
        <div
          onClick={() => setOpen(!open)}
          className="flex items-center gap-3 cursor-pointer"
        >
          <div className="text-right">
            <div className="font-medium text-gray-800">nesto User</div>
            <div className="text-sm text-gray-500">{email}</div>
          </div>

          <div className="w-10 h-10 rounded-full bg-[#E7F1F8] flex items-center justify-center font-semibold text-[#0E5A8A]">
            {initials}
          </div>
        </div>

        {/* Dropdown */}
        {open && (
          <div className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-xl border z-50 overflow-hidden">
            <button
              onClick={() => router.push("/moj-profil")}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 text-left"
            >
              <User size={18} className="text-gray-600" />
              Moj profil
            </button>

            <button
              onClick={() => router.push("/settings")}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 text-left"
            >
              <Settings size={18} className="text-gray-600" />
              Postavke
            </button>

            <div className="border-t" />

            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 text-left text-red-600"
            >
              <LogOut size={18} />
              Odjava
            </button>
          </div>
        )}
      </div>
    </div>
  );
}