import Link from "next/link";
import { redirect } from "next/navigation";
import { LayoutDashboard, User, FileText, Briefcase, Users, BarChart3, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { signout } from "@/app/auth/actions";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, ready: true },
  { label: "Perfil", icon: User, ready: false },
  { label: "Conteúdo", icon: FileText, ready: false },
  { label: "Oportunidades", icon: Briefcase, ready: false },
  { label: "Networking", icon: Users, ready: false },
  { label: "Analytics", icon: BarChart3, ready: false },
];

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login"); // defesa em profundidade além do proxy

  return (
    <div className="min-h-screen md:flex">
      <aside className="glass md:w-64 md:min-h-screen p-4 flex md:flex-col gap-2 overflow-x-auto">
        <div className="hidden md:block px-2 py-3 font-semibold text-violet-300">LinkedIn Intelligence</div>
        {nav.map((item) => {
          const Icon = item.icon;
          const cls = "flex items-center gap-2 rounded-lg px-3 py-2 text-sm whitespace-nowrap";
          return item.href ? (
            <Link key={item.label} href={item.href} className={`${cls} bg-violet-500/20 text-violet-100`}>
              <Icon className="size-4" />{item.label}
            </Link>
          ) : (
            <span key={item.label} className={`${cls} text-violet-300/40 cursor-not-allowed`} title="Em breve">
              <Icon className="size-4" />{item.label}
            </span>
          );
        })}
        <form action={signout} className="md:mt-auto">
          <button className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-violet-300 hover:bg-white/5 w-full`}>
            <LogOut className="size-4" />Sair
          </button>
        </form>
      </aside>
      <div className="flex-1 p-4 md:p-8">{children}</div>
    </div>
  );
}
