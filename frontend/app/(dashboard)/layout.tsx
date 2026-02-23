"use client";

import Sidebar from "../components/sidebar";
import Header from "../components/header";
import { AuthProvider, useAuth } from "../context/AuthContext";

function DashboardContent({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) return null;

  return (
    <div className="flex bg-[#F5F7FA] min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Header email={user?.email || ""} />
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <DashboardContent>{children}</DashboardContent>
    </AuthProvider>
  );
}