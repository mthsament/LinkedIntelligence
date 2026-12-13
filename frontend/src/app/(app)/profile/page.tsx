import Link from "next/link";
import {
  MapPin,
  Building2,
  Target,
  Pencil,
  Briefcase,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Circle,
  Lightbulb,
  ExternalLink,
  Clock,
} from "lucide-react";
import { getProfileData } from "@/lib/profile/repository";
import { analyzeProfile, formatDuration, formatMonth, totalExperienceMonths } from "@/lib/profile/analysis";
import { StrengthRing } from "@/components/profile/strength-ring";

export const metadata = { title: "Perfil · LinkedIn Intelligence" };

function initials(name: string | null) {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

export default async function ProfilePage() {
  const data = await getProfileData();
  const { profile, experiences, educations, skills } = data;
  const analysis = analyzeProfile(data);
  const months = totalExperienceMonths(experiences);

  const stats = [
    { label: "Tempo de experiência", value: experiences.length ? formatDuration(months) : "—", icon: Clock },
    { label: "Experiências", value: experiences.length, icon: Briefcase },
    { label: "Competências", value: skills.length, icon: Sparkles },
    { label: "Formações", value: educations.length, icon: GraduationCap },
  ];

  return (
    <div className="space-y-6 fade-up">
      {/* Cabeçalho */}
      <section className="glass rounded-3xl overflow-hidden">
        <div className="h-28 md:h-36 bg-[radial-gradient(circle_at_20%_20%,#7c3aed,transparent_60%),radial-gradient(circle_at_80%_0%,#c026d3,transparent_55%),linear-gradient(120deg,#1e1038,#2e1065)]" />
        <div className="px-6 pb-6 -mt-12 md:-mt-14 flex flex-col md:flex-row md:items-end gap-4">
          <div className="grid place-items-center size-24 md:size-28 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-3xl font-semibold text-white ring-4 ring-[#0b0714] shadow-xl shadow-violet-900/40">
            {initials(profile.full_name)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl md:text-3xl font-semibold">{profile.full_name ?? "Seu nome"}</h1>
              {profile.open_to_work && (
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-xs text-emerald-300">
                  Aberto a oportunidades
                </span>
              )}
            </div>
            <p className="mt-1 text-violet-200/80">{profile.headline ?? "Adicione um título profissional"}</p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-violet-300/60">
              {profile.location && (
                <span className="inline-flex items-center gap-1"><MapPin className="size-3.5" />{profile.location}</span>
              )}
              {profile.industry && (
                <span className="inline-flex items-center gap-1"><Building2 className="size-3.5" />{profile.industry}</span>
              )}
              {profile.target_role && (
                <span className="inline-flex items-center gap-1"><Target className="size-3.5" />Busca: {profile.target_role}</span>
              )}
              {profile.linkedin_url && (
                <a href={profile.linkedin_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-violet-200">
                  <ExternalLink className="size-3.5" />LinkedIn
                </a>
              )}
            </div>
          </div>
          <Link
            href="/profile/edit"
            className="inline-flex items-center gap-2 self-start md:self-end rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 px-4 py-2 text-sm font-medium hover:opacity-90"
          >
            <Pencil className="size-4" />
            Editar perfil
          </Link>
        </div>
      </section>

      {/* Números rápidos */}
      <section className="grid gap-4 grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="glass rounded-2xl p-4">
            <div className="flex items-center gap-2 text-xs text-violet-300/60">
              <Icon className="size-3.5" />
              {label}
            </div>
            <p className="mt-2 text-xl font-semibold">{value}</p>
          </div>
        ))}
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Coluna principal */}
        <div className="space-y-6 lg:col-span-2">
          <section className="glass rounded-2xl p-6">
            <h2 className="font-semibold mb-3">Sobre</h2>
            <p className="text-sm leading-relaxed text-violet-100/80 whitespace-pre-line">
              {profile.about ?? "Você ainda não escreveu seu resumo. Ele é a seção mais lida do perfil."}
            </p>
          </section>

          <section className="glass rounded-2xl p-6">
            <h2 className="font-semibold mb-4 flex items-center gap-2"><Briefcase className="size-4 text-violet-300" />Experiência</h2>
            {experiences.length === 0 ? (
              <p className="text-sm text-violet-300/60">Nenhuma experiência cadastrada.</p>
            ) : (
              <ol className="relative border-l border-violet-400/20 ml-2 space-y-6">
                {experiences.map((e) => (
                  <li key={e.id} className="pl-6 relative">
                    <span className={`absolute -left-[7px] top-1.5 size-3 rounded-full ${e.is_current ? "bg-fuchsia-400 shadow-[0_0_12px_#e879f9]" : "bg-violet-500"}`} />
                    <p className="font-medium">{e.title}</p>
                    <p className="text-sm text-violet-200/70">
                      {e.company}
                      {e.location ? ` · ${e.location}` : ""}
                    </p>
                    <p className="text-xs text-violet-300/50 mt-0.5">
                      {formatMonth(e.start_date)} – {e.is_current || !e.end_date ? "atual" : formatMonth(e.end_date)}
                      {" · "}
                      {formatDuration(totalExperienceMonths([e]))}
                    </p>
                    {e.description && <p className="mt-2 text-sm text-violet-100/75 leading-relaxed">{e.description}</p>}
                  </li>
                ))}
              </ol>
            )}
          </section>

          <section className="glass rounded-2xl p-6">
            <h2 className="font-semibold mb-4 flex items-center gap-2"><GraduationCap className="size-4 text-violet-300" />Formação</h2>
            {educations.length === 0 ? (
              <p className="text-sm text-violet-300/60">Nenhuma formação cadastrada.</p>
            ) : (
              <ul className="space-y-4">
                {educations.map((ed) => (
                  <li key={ed.id}>
                    <p className="font-medium">{ed.school}</p>
                    <p className="text-sm text-violet-200/70">{[ed.degree, ed.field_of_study].filter(Boolean).join(" · ")}</p>
                    {(ed.start_year || ed.end_year) && (
                      <p className="text-xs text-violet-300/50">{[ed.start_year, ed.end_year].filter(Boolean).join(" – ")}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* Coluna lateral */}
        <div className="space-y-6">
          <section className="glass rounded-2xl p-6">
            <h2 className="font-semibold mb-4">Força do perfil</h2>
            <div className="flex items-center gap-4">
              <StrengthRing score={analysis.score} />
              <div>
                <p className="text-lg font-semibold bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent">{analysis.level}</p>
                <p className="text-xs text-violet-300/60 mt-1">
                  {analysis.pending.length === 0 ? "Tudo completo!" : `${analysis.pending.length} melhorias sugeridas`}
                </p>
              </div>
            </div>
            <ul className="mt-5 space-y-2">
              {analysis.checks.map((c) => (
                <li key={c.label} className="flex items-center gap-2 text-sm">
                  {c.done ? <CheckCircle2 className="size-4 text-emerald-400 shrink-0" /> : <Circle className="size-4 text-violet-400/40 shrink-0" />}
                  <span className={c.done ? "text-violet-100/80" : "text-violet-300/60"}>{c.label}</span>
                  <span className="ml-auto text-[11px] text-violet-300/40">+{c.weight}</span>
                </li>
              ))}
            </ul>
          </section>

          {analysis.pending.length > 0 && (
            <section className="rounded-2xl p-6 border border-fuchsia-400/20 bg-gradient-to-br from-violet-600/15 to-fuchsia-500/10">
              <h2 className="font-semibold mb-3 flex items-center gap-2"><Lightbulb className="size-4 text-fuchsia-300" />Próximos passos</h2>
              <ul className="space-y-3">
                {analysis.pending.slice(0, 3).map((c) => (
                  <li key={c.label} className="text-sm text-violet-100/80">
                    <span className="font-medium text-violet-50">{c.label}.</span> {c.tip}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="glass rounded-2xl p-6">
            <h2 className="font-semibold mb-4 flex items-center gap-2"><Sparkles className="size-4 text-violet-300" />Competências</h2>
            {skills.length === 0 ? (
              <p className="text-sm text-violet-300/60">Nenhuma competência cadastrada.</p>
            ) : (
              <ul className="space-y-3">
                {skills.map((s) => (
                  <li key={s.id}>
                    <div className="flex justify-between text-sm">
                      <span>{s.name}</span>
                      <span className="text-xs text-violet-300/50">{s.level}/5</span>
                    </div>
                    <div className="mt-1 h-1.5 rounded-full bg-violet-400/10">
                      <div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400" style={{ width: `${s.level * 20}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
