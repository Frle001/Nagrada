"use client";
import { Home, FileText, BookOpen, HelpCircle, Menu } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();

  const Item = ({
    label,
    icon,
    href,
  }: {
    label: string;
    icon: any;
    href: string;
  }) => {
    const active = pathname === href;
    const Icon = icon;

    return (
      <div
        onClick={() => router.push(href)}
        className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition
        ${
          active
            ? "bg-[#3E7393] text-white"
            : "text-white/90 hover:bg-[#2A5F80]"
        }`}
      >
        <Icon size={18} />
        <span className="font-medium">{label}</span>
      </div>
    );
  };

  return (
    <aside className="w-[260px] bg-[#0E5A8A] min-h-screen flex flex-col p-5 justify-between">
      <div>
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="text-white font-bold text-lg">
              Nagrade i priznanja
            </div>
            <div className="text-white/70 text-sm">PTFOS</div>
          </div>
          <Menu className="text-white/80" />
        </div>

        <div className="space-y-2">
          <Item label="Početna" icon={Home} href="/dashboard" />
          <Item label="Moje prijave" icon={FileText} href="/applications" />
          <Item label="Pravilnik" icon={BookOpen} href="/rules" />
        </div>
      </div>

      <div className="text-white/80 flex items-center gap-2 cursor-pointer">
        <HelpCircle size={18} />
        <span>Pomoć</span>
      </div>
    </aside>
  );
}