import { redirect } from "next/navigation";
import { LogOut, Sparkles, FlaskConical } from "lucide-react";
import { isDemoMode } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import { signout } from "@/app/auth/actions";
import { SidebarNav } from "@/components/sidebar-nav";

// Páginas da área logada sempre renderizam por requisição (dados do usuário, nunca cache estático).
export const dynamic = "force-dynamic";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const demo = isDemoMode();
  if (!demo) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) redirect("/login"); // defesa em profundidade além do proxy
  }

  return (
    <div className="min-h-screen md:flex">
      <aside className="glass md:w-64 md:min-h-screen md:sticky md:top-0 p-4 flex md:flex-col gap-2 overflow-x-auto">
        <div className="hidden md:flex items-center gap-2 px-2 py-3 font-semibold text-violet-200">
          <span className="grid place-items-center size-8 rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-500">
            <Sparkles className="size-4 text-white" />
          </span>
          LinkedIn Intelligence
        </div>
        <SidebarNav />
        {!demo && (
          <form action={signout} className="md:mt-auto">
            <button className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-violet-300 hover:bg-white/5 w-full">
              <LogOut className="size-4" />
              Sair
            </button>
          </form>
        )}
      </aside>
      <div className="flex-1 min-w-0">
        {demo && (
          <div className="flex items-center gap-2 border-b border-amber-400/20 bg-amber-400/10 px-4 md:px-8 py-2 text-xs text-amber-200">
            <FlaskConical className="size-4 shrink-0" />
            Modo demonstração: dados fictícios e nada é salvo. Preencha o Supabase em <code>frontend/.env.local</code> para usar com sua conta.
          </div>
        )}
        <div className="p-4 md:p-8 max-w-6xl">{children}</div>
      </div>
    </div>
  );
}
