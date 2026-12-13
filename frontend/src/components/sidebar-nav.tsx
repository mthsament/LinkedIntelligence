"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, User, FileText, Briefcase, Users, BarChart3 } from "lucide-react";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/profile", label: "Perfil", icon: User },
  { label: "Conteúdo", icon: FileText, soon: "v0.3" },
  { label: "Oportunidades", icon: Briefcase, soon: "v0.3" },
  { label: "Networking", icon: Users, soon: "em breve" },
  { label: "Analytics", icon: BarChart3, soon: "em breve" },
];

export function SidebarNav() {
  const pathname = usePathname();
  return (
    <>
      {nav.map((item) => {
        const Icon = item.icon;
        const base = "flex items-center gap-2 rounded-lg px-3 py-2 text-sm whitespace-nowrap transition-colors";
        if (!item.href) {
          return (
            <span key={item.label} className={`${base} text-violet-300/40 cursor-not-allowed`} title={`Disponível na ${item.soon}`}>
              <Icon className="size-4" />
              {item.label}
              <span className="ml-auto hidden md:inline text-[10px] uppercase tracking-wide text-violet-300/30">{item.soon}</span>
            </span>
          );
        }
        const active = pathname === item.href || pathname.startsWith(item.href + "/");
        return (
          <Link
            key={item.label}
            href={item.href}
            className={`${base} ${active ? "bg-violet-500/20 text-violet-50 shadow-[inset_2px_0_0_#a78bfa]" : "text-violet-200/80 hover:bg-white/5"}`}
          >
            <Icon className="size-4" />
            {item.label}
          </Link>
        );
      })}
    </>
  );
}
