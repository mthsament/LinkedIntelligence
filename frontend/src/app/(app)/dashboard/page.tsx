import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getProfileData } from "@/lib/profile/repository";
import { analyzeProfile } from "@/lib/profile/analysis";
import { StrengthRing } from "@/components/profile/strength-ring";

export default async function DashboardPage() {
  // getProfileData usa dados de exemplo no modo demonstração e o Supabase (com RLS) no modo normal.
  const data = await getProfileData();
  const { score, level, pending } = analyzeProfile(data);
  const firstName = data.profile.full_name?.split(" ")[0];

  const cards = ["Publicações", "Oportunidades", "Contatos", "Análises de IA"];
  return (
    <div className="space-y-6 fade-up">
      <div>
        <h1 className="text-2xl font-semibold">Olá{firstName ? `, ${firstName}` : ""}</h1>
        <p className="text-sm text-violet-300/70">{data.email}</p>
      </div>

      <Link href="/profile" className="glass rounded-2xl p-5 flex items-center gap-5 hover:border-violet-400/40 transition-colors">
        <StrengthRing score={score} size={88} />
        <div className="flex-1">
          <p className="text-sm text-violet-300/70">Força do perfil</p>
          <p className="text-xl font-semibold">{level}</p>
          <p className="text-xs text-violet-300/50 mt-1">
            {pending[0] ? `Próximo passo: ${pending[0].label}` : "Perfil completo!"}
          </p>
        </div>
        <ArrowRight className="size-5 text-violet-300/60" />
      </Link>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <div key={c} className="glass rounded-2xl p-5">
            <p className="text-sm text-violet-300/70">{c}</p>
            <p className="mt-2 text-3xl font-semibold">—</p>
            <p className="text-xs text-violet-300/40 mt-1">Disponível nas próximas versões</p>
          </div>
        ))}
      </div>
    </div>
  );
}
