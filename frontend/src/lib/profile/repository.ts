import { isDemoMode } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import { demoProfileData } from "./demo-data";
import type { ProfileData } from "./types";

/**
 * Carrega o perfil completo do usuário logado.
 * - Modo demonstração: devolve os dados de exemplo.
 * - Com Supabase: 4 consultas em paralelo; a RLS garante que só voltam as linhas do usuário.
 */
export async function getProfileData(): Promise<ProfileData> {
  if (isDemoMode()) return demoProfileData;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Usuário não autenticado");

  const [profileRes, expRes, eduRes, skillRes] = await Promise.all([
    supabase
      .from("profiles")
      .select("full_name, headline, about, location, industry, target_role, linkedin_url, avatar_url, open_to_work")
      .eq("id", user.id)
      .maybeSingle(),
    supabase
      .from("experiences")
      .select("id, title, company, location, start_date, end_date, is_current, description")
      .order("is_current", { ascending: false })
      .order("start_date", { ascending: false }),
    supabase
      .from("educations")
      .select("id, school, degree, field_of_study, start_year, end_year")
      .order("end_year", { ascending: false, nullsFirst: true }),
    supabase.from("skills").select("id, name, level").order("level", { ascending: false }).order("name"),
  ]);

  const error = profileRes.error ?? expRes.error ?? eduRes.error ?? skillRes.error;
  if (error) {
    // Mensagem amigável: o erro mais comum é esquecer de rodar a migration da v0.2.
    throw new Error(
      `Não foi possível carregar o perfil (${error.message}). Você executou a migration supabase/migrations/20261213000001_profile.sql?`,
    );
  }

  return {
    demo: false,
    email: user.email ?? null,
    profile: profileRes.data ?? {
      full_name: null,
      headline: null,
      about: null,
      location: null,
      industry: null,
      target_role: null,
      linkedin_url: null,
      avatar_url: null,
      open_to_work: false,
    },
    experiences: expRes.data ?? [],
    educations: eduRes.data ?? [],
    skills: skillRes.data ?? [],
  };
}
