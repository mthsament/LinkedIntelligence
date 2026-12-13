// Tipos que espelham as tabelas do Supabase (migrations 20261204000001 e 20261213000001).

export type Profile = {
  full_name: string | null;
  headline: string | null;
  about: string | null;
  location: string | null;
  industry: string | null;
  target_role: string | null;
  linkedin_url: string | null;
  avatar_url: string | null;
  open_to_work: boolean;
};

export type Experience = {
  id: string;
  title: string;
  company: string;
  location: string | null;
  start_date: string; // AAAA-MM-DD
  end_date: string | null;
  is_current: boolean;
  description: string | null;
};

export type Education = {
  id: string;
  school: string;
  degree: string | null;
  field_of_study: string | null;
  start_year: number | null;
  end_year: number | null;
};

export type Skill = {
  id: string;
  name: string;
  level: number; // 1 a 5
};

export type ProfileData = {
  email: string | null;
  profile: Profile;
  experiences: Experience[];
  educations: Education[];
  skills: Skill[];
  demo: boolean;
};
