"use client";

import { useActionState } from "react";
import { Plus, Trash2, Save, Loader2 } from "lucide-react";
import {
  addEducation,
  addExperience,
  addSkill,
  removeItem,
  updateProfile,
  type FormState,
} from "@/app/(app)/profile/actions";
import type { Education, Experience, Profile, Skill } from "@/lib/profile/types";
import { formatMonth } from "@/lib/profile/analysis";

const input =
  "w-full rounded-lg bg-black/30 border border-violet-400/20 px-3 py-2 text-sm outline-none focus:border-violet-400 placeholder:text-violet-300/30";
const primaryBtn =
  "inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-4 py-2 text-sm font-medium disabled:opacity-60";

function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <label className="block space-y-1 text-sm">
      <span className="text-violet-200/80">{label}</span>
      {children}
      {hint && <span className="block text-xs text-violet-300/40">{hint}</span>}
    </label>
  );
}

function Feedback({ state }: { state: FormState }) {
  if (state.error) return <p role="alert" className="text-sm text-red-400">{state.error}</p>;
  if (state.ok) return <p className="text-sm text-emerald-400">{state.ok}</p>;
  return null;
}

function SubmitButton({ pending, label, icon = "plus" }: { pending: boolean; label: string; icon?: "plus" | "save" }) {
  const Icon = pending ? Loader2 : icon === "save" ? Save : Plus;
  return (
    <button disabled={pending} className={primaryBtn}>
      <Icon className={`size-4 ${pending ? "animate-spin" : ""}`} />
      {pending ? "Salvando..." : label}
    </button>
  );
}

// ---------------- Dados básicos ----------------
export function ProfileForm({ profile }: { profile: Profile }) {
  const [state, action, pending] = useActionState(updateProfile, {});
  return (
    <form action={action} className="grid gap-4 md:grid-cols-2">
      <Field label="Nome completo *">
        <input name="full_name" required maxLength={120} defaultValue={profile.full_name ?? ""} className={input} />
      </Field>
      <Field label="Localização">
        <input name="location" maxLength={120} defaultValue={profile.location ?? ""} placeholder="Cidade, UF" className={input} />
      </Field>
      <div className="md:col-span-2">
        <Field label="Título profissional" hint="Até 220 caracteres. Diga o que você faz e suas principais tecnologias.">
          <input name="headline" maxLength={220} defaultValue={profile.headline ?? ""} placeholder="Ex.: Dev Full Stack | React, Node e AWS" className={input} />
        </Field>
      </div>
      <div className="md:col-span-2">
        <Field label="Sobre" hint="Até 2600 caracteres (mesmo limite do LinkedIn).">
          <textarea name="about" rows={5} maxLength={2600} defaultValue={profile.about ?? ""} className={input} />
        </Field>
      </div>
      <Field label="Setor">
        <input name="industry" maxLength={120} defaultValue={profile.industry ?? ""} placeholder="Ex.: Tecnologia da Informação" className={input} />
      </Field>
      <Field label="Cargo-alvo">
        <input name="target_role" maxLength={120} defaultValue={profile.target_role ?? ""} placeholder="Ex.: Tech Lead" className={input} />
      </Field>
      <div className="md:col-span-2">
        <Field label="URL pública do LinkedIn" hint="Apenas o link; não fazemos scraping. A integração oficial (OAuth) chega na v0.6.">
          <input name="linkedin_url" type="url" defaultValue={profile.linkedin_url ?? ""} placeholder="https://www.linkedin.com/in/seu-perfil" className={input} />
        </Field>
      </div>
      <label className="md:col-span-2 flex items-center gap-2 text-sm">
        <input type="checkbox" name="open_to_work" defaultChecked={profile.open_to_work} className="size-4 accent-violet-500" />
        Estou aberto a oportunidades
      </label>
      <div className="md:col-span-2 flex items-center gap-4">
        <SubmitButton pending={pending} label="Salvar dados" icon="save" />
        <Feedback state={state} />
      </div>
    </form>
  );
}

// ---------------- Botão de remover (reutilizado nas 3 listas) ----------------
function RemoveButton({ id, kind }: { id: string; kind: "experience" | "education" | "skill" }) {
  const [state, action, pending] = useActionState(removeItem, {});
  return (
    <form action={action} className="flex items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="kind" value={kind} />
      {state.error && <span className="text-xs text-red-400 max-w-48 text-right">{state.error}</span>}
      <button disabled={pending} title="Remover" className="rounded-lg p-2 text-violet-300/60 hover:bg-red-500/10 hover:text-red-300 disabled:opacity-50">
        {pending ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
      </button>
    </form>
  );
}

// ---------------- Experiências ----------------
export function ExperienceManager({ items }: { items: Experience[] }) {
  const [state, action, pending] = useActionState(addExperience, {});
  return (
    <div className="space-y-4">
      <ul className="space-y-2">
        {items.map((e) => (
          <li key={e.id} className="flex items-center gap-3 rounded-xl border border-violet-400/10 bg-black/20 px-4 py-3">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium truncate">{e.title} · {e.company}</p>
              <p className="text-xs text-violet-300/50">
                {formatMonth(e.start_date)} – {e.is_current || !e.end_date ? "atual" : formatMonth(e.end_date)}
              </p>
            </div>
            <RemoveButton id={e.id} kind="experience" />
          </li>
        ))}
      </ul>
      <form action={action} className="grid gap-3 md:grid-cols-2 rounded-xl border border-dashed border-violet-400/20 p-4">
        <Field label="Cargo *"><input name="title" required maxLength={120} className={input} /></Field>
        <Field label="Empresa *"><input name="company" required maxLength={120} className={input} /></Field>
        <Field label="Local"><input name="location" maxLength={120} className={input} /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Início *"><input name="start_month" type="month" required className={input} /></Field>
          <Field label="Término"><input name="end_month" type="month" className={input} /></Field>
        </div>
        <label className="md:col-span-2 flex items-center gap-2 text-sm">
          <input type="checkbox" name="is_current" className="size-4 accent-violet-500" /> Trabalho atual
        </label>
        <div className="md:col-span-2">
          <Field label="Descrição" hint="Dica: use resultados com números.">
            <textarea name="description" rows={3} maxLength={2000} className={input} />
          </Field>
        </div>
        <div className="md:col-span-2 flex items-center gap-4">
          <SubmitButton pending={pending} label="Adicionar experiência" />
          <Feedback state={state} />
        </div>
      </form>
    </div>
  );
}

// ---------------- Formação ----------------
export function EducationManager({ items }: { items: Education[] }) {
  const [state, action, pending] = useActionState(addEducation, {});
  return (
    <div className="space-y-4">
      <ul className="space-y-2">
        {items.map((ed) => (
          <li key={ed.id} className="flex items-center gap-3 rounded-xl border border-violet-400/10 bg-black/20 px-4 py-3">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium truncate">{ed.school}</p>
              <p className="text-xs text-violet-300/50">{[ed.degree, ed.field_of_study].filter(Boolean).join(" · ")}</p>
            </div>
            <RemoveButton id={ed.id} kind="education" />
          </li>
        ))}
      </ul>
      <form action={action} className="grid gap-3 md:grid-cols-2 rounded-xl border border-dashed border-violet-400/20 p-4">
        <div className="md:col-span-2"><Field label="Instituição *"><input name="school" required maxLength={160} className={input} /></Field></div>
        <Field label="Grau"><input name="degree" maxLength={120} placeholder="Bacharelado, Tecnólogo..." className={input} /></Field>
        <Field label="Área"><input name="field_of_study" maxLength={120} className={input} /></Field>
        <Field label="Ano de início"><input name="start_year" type="number" min={1950} max={2100} className={input} /></Field>
        <Field label="Ano de conclusão"><input name="end_year" type="number" min={1950} max={2100} className={input} /></Field>
        <div className="md:col-span-2 flex items-center gap-4">
          <SubmitButton pending={pending} label="Adicionar formação" />
          <Feedback state={state} />
        </div>
      </form>
    </div>
  );
}

// ---------------- Competências ----------------
export function SkillManager({ items }: { items: Skill[] }) {
  const [state, action, pending] = useActionState(addSkill, {});
  return (
    <div className="space-y-4">
      <ul className="flex flex-wrap gap-2">
        {items.map((s) => (
          <li key={s.id} className="flex items-center gap-1 rounded-full border border-violet-400/20 bg-violet-500/10 pl-3 text-sm">
            {s.name}
            <span className="text-xs text-violet-300/50">{s.level}/5</span>
            <RemoveButton id={s.id} kind="skill" />
          </li>
        ))}
      </ul>
      <form action={action} className="flex flex-wrap items-end gap-3 rounded-xl border border-dashed border-violet-400/20 p-4">
        <div className="flex-1 min-w-48"><Field label="Competência *"><input name="name" required maxLength={60} placeholder="Ex.: TypeScript" className={input} /></Field></div>
        <Field label="Nível">
          <select name="level" defaultValue="3" className={input}>
            <option value="1">1 · Básico</option>
            <option value="2">2</option>
            <option value="3">3 · Intermediário</option>
            <option value="4">4</option>
            <option value="5">5 · Avançado</option>
          </select>
        </Field>
        <SubmitButton pending={pending} label="Adicionar" />
        <div className="w-full"><Feedback state={state} /></div>
      </form>
    </div>
  );
}
