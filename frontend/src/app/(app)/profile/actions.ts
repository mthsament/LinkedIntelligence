"use server";

import { revalidatePath } from "next/cache";
import type { z } from "zod";
import { isDemoMode } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import { educationSchema, experienceSchema, idSchema, profileSchema, skillSchema } from "@/lib/profile/schema";

export type FormState = { error?: string; ok?: string };

const DEMO_MSG = "Modo demonstração: as alterações não são salvas. Configure o Supabase para gravar seus dados.";

const firstError = (e: z.ZodError) => e.issues[0]?.message ?? "Dados inválidos";
const text = (fd: FormData, k: string) => String(fd.get(k) ?? "");

/** Garante que existe um usuário logado e devolve o client já autenticado. */
async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Sessão expirada. Entre novamente.");
  return { supabase, user };
}

function done(msg: string): FormState {
  revalidatePath("/profile");
  revalidatePath("/profile/edit");
  revalidatePath("/dashboard");
  return { ok: msg };
}

// ---------- Dados básicos ----------
export async function updateProfile(_: FormState, fd: FormData): Promise<FormState> {
  const parsed = profileSchema.safeParse({
    full_name: text(fd, "full_name"),
    headline: text(fd, "headline"),
    about: text(fd, "about"),
    location: text(fd, "location"),
    industry: text(fd, "industry"),
    target_role: text(fd, "target_role"),
    linkedin_url: text(fd, "linkedin_url"),
    open_to_work: fd.get("open_to_work") === "on",
  });
  if (!parsed.success) return { error: firstError(parsed.error) };
  if (isDemoMode()) return { error: DEMO_MSG };

  const { supabase, user } = await requireUser();
  const { error } = await supabase.from("profiles").update(parsed.data).eq("id", user.id);
  if (error) return { error: "Não foi possível salvar o perfil." };
  return done("Perfil salvo!");
}

// ---------- Experiências ----------
export async function addExperience(_: FormState, fd: FormData): Promise<FormState> {
  const parsed = experienceSchema.safeParse({
    title: text(fd, "title"),
    company: text(fd, "company"),
    location: text(fd, "location"),
    start_month: text(fd, "start_month"),
    end_month: text(fd, "end_month"),
    is_current: fd.get("is_current") === "on",
    description: text(fd, "description"),
  });
  if (!parsed.success) return { error: firstError(parsed.error) };
  if (isDemoMode()) return { error: DEMO_MSG };

  const { start_month, end_month, ...rest } = parsed.data;
  const { supabase } = await requireUser();
  const { error } = await supabase.from("experiences").insert({
    ...rest,
    start_date: `${start_month}-01`,
    end_date: rest.is_current || !end_month ? null : `${end_month}-01`,
  });
  if (error) return { error: "Não foi possível adicionar a experiência." };
  return done("Experiência adicionada!");
}

// ---------- Formação ----------
export async function addEducation(_: FormState, fd: FormData): Promise<FormState> {
  const parsed = educationSchema.safeParse({
    school: text(fd, "school"),
    degree: text(fd, "degree"),
    field_of_study: text(fd, "field_of_study"),
    start_year: text(fd, "start_year"),
    end_year: text(fd, "end_year"),
  });
  if (!parsed.success) return { error: firstError(parsed.error) };
  const { start_year, end_year } = parsed.data;
  if (start_year && end_year && end_year < start_year) return { error: "O ano de conclusão deve ser depois do início" };
  if (isDemoMode()) return { error: DEMO_MSG };

  const { supabase } = await requireUser();
  const { error } = await supabase.from("educations").insert(parsed.data);
  if (error) return { error: "Não foi possível adicionar a formação." };
  return done("Formação adicionada!");
}

// ---------- Competências ----------
export async function addSkill(_: FormState, fd: FormData): Promise<FormState> {
  const parsed = skillSchema.safeParse({ name: text(fd, "name"), level: text(fd, "level") });
  if (!parsed.success) return { error: firstError(parsed.error) };
  if (isDemoMode()) return { error: DEMO_MSG };

  const { supabase } = await requireUser();
  const { error } = await supabase.from("skills").insert(parsed.data);
  if (error?.code === "23505") return { error: "Você já cadastrou essa competência." };
  if (error) return { error: "Não foi possível adicionar a competência." };
  return done("Competência adicionada!");
}

// ---------- Remoção (experiência, formação ou competência) ----------
const TABLES = { experience: "experiences", education: "educations", skill: "skills" } as const;

export async function removeItem(_: FormState, fd: FormData): Promise<FormState> {
  const kind = text(fd, "kind") as keyof typeof TABLES;
  const table = TABLES[kind];
  if (!table) return { error: "Tipo inválido" };
  if (isDemoMode()) return { error: DEMO_MSG };

  const id = idSchema.safeParse(text(fd, "id"));
  if (!id.success) return { error: "Item inválido" };

  // A RLS impede apagar linhas de outro usuário, mesmo que alguém forje o id.
  const { supabase } = await requireUser();
  const { error } = await supabase.from(table).delete().eq("id", id.data);
  if (error) return { error: "Não foi possível remover." };
  return done("Removido.");
}
