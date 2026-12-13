import Link from "next/link";
import { ArrowLeft, UserRound, Briefcase, GraduationCap, Sparkles } from "lucide-react";
import { getProfileData } from "@/lib/profile/repository";
import { EducationManager, ExperienceManager, ProfileForm, SkillManager } from "@/components/profile/forms";

export const metadata = { title: "Editar perfil · LinkedIn Intelligence" };

function Section({ title, icon: Icon, children }: { title: string; icon: typeof UserRound; children: React.ReactNode }) {
  return (
    <section className="glass rounded-2xl p-6">
      <h2 className="font-semibold mb-4 flex items-center gap-2">
        <Icon className="size-4 text-violet-300" />
        {title}
      </h2>
      {children}
    </section>
  );
}

export default async function EditProfilePage() {
  const { profile, experiences, educations, skills } = await getProfileData();
  return (
    <div className="space-y-6 fade-up">
      <div>
        <Link href="/profile" className="inline-flex items-center gap-1 text-sm text-violet-300/70 hover:text-violet-200">
          <ArrowLeft className="size-4" /> Voltar ao perfil
        </Link>
        <h1 className="mt-2 text-2xl font-semibold">Editar perfil</h1>
        <p className="text-sm text-violet-300/60">
          Seus dados ficam só na sua conta (RLS no Supabase). Você pode removê-los a qualquer momento.
        </p>
      </div>
      <Section title="Dados básicos" icon={UserRound}><ProfileForm profile={profile} /></Section>
      <Section title="Experiências" icon={Briefcase}><ExperienceManager items={experiences} /></Section>
      <Section title="Formação" icon={GraduationCap}><EducationManager items={educations} /></Section>
      <Section title="Competências" icon={Sparkles}><SkillManager items={skills} /></Section>
    </div>
  );
}
