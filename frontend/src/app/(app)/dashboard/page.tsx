import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  // Lê o perfil criado pelo trigger; a RLS garante que só o próprio registro é visível.
  const { data: profile } = await supabase.from("profiles").select("full_name, headline").maybeSingle();

  const cards = ["Publicações", "Oportunidades", "Contatos", "Análises de IA"];
  return (
    <div className="space-y-6 fade-up">
      <div>
        <h1 className="text-2xl font-semibold">Olá{profile?.full_name ? `, ${profile.full_name}` : ""}</h1>
        <p className="text-sm text-violet-300/70">{user?.email}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <div key={c} className="glass rounded-2xl p-5">
            <p className="text-sm text-violet-300/70">{c}</p>
            <p className="mt-2 text-3xl font-semibold">—</p>
            <p className="text-xs text-violet-300/40 mt-1">Disponível nas próximas versões</p>
          </div>
        ))}
      </div>
      <p className="text-sm text-emerald-400">Autenticação funcionando: sessão validada no servidor.</p>
    </div>
  );
}
