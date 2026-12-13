-- v0.2 Módulo de perfil: campos extras em profiles + experiências, formação e competências.
-- Todas as tabelas novas têm RLS: cada usuário só lê e altera as próprias linhas.

-- 1) Campos extras do perfil -------------------------------------------------
alter table public.profiles
  add column if not exists industry text,
  add column if not exists target_role text,
  add column if not exists open_to_work boolean not null default false;

-- Limites de tamanho (defesa no banco, além do Zod no app).
alter table public.profiles
  add constraint profiles_full_name_len check (char_length(full_name) <= 120),
  add constraint profiles_headline_len check (char_length(headline) <= 220),
  add constraint profiles_about_len check (char_length(about) <= 2600),
  add constraint profiles_location_len check (char_length(location) <= 120),
  add constraint profiles_industry_len check (char_length(industry) <= 120),
  add constraint profiles_target_role_len check (char_length(target_role) <= 120),
  add constraint profiles_linkedin_url_fmt check (linkedin_url is null or linkedin_url ~ '^https://([a-z]{2,3}\.)?linkedin\.com/');

-- 2) Experiências --------------------------------------------------------------
create table public.experiences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  company text not null check (char_length(company) between 1 and 120),
  location text check (char_length(location) <= 120),
  start_date date not null,
  end_date date,
  is_current boolean not null default false,
  description text check (char_length(description) <= 2000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint experiences_dates check (end_date is null or end_date >= start_date)
);
create index experiences_user_id_idx on public.experiences (user_id, start_date desc);

-- 3) Formação ------------------------------------------------------------------
create table public.educations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  school text not null check (char_length(school) between 1 and 160),
  degree text check (char_length(degree) <= 120),
  field_of_study text check (char_length(field_of_study) <= 120),
  start_year int check (start_year between 1950 and 2100),
  end_year int check (end_year between 1950 and 2100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint educations_years check (end_year is null or start_year is null or end_year >= start_year)
);
create index educations_user_id_idx on public.educations (user_id);

-- 4) Competências --------------------------------------------------------------
create table public.skills (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  level smallint not null default 3 check (level between 1 and 5),
  created_at timestamptz not null default now(),
  unique (user_id, name)
);
create index skills_user_id_idx on public.skills (user_id);

-- updated_at automático (função criada na v0.1)
create trigger experiences_set_updated_at before update on public.experiences
  for each row execute function public.set_updated_at();
create trigger educations_set_updated_at before update on public.educations
  for each row execute function public.set_updated_at();

-- 5) RLS -----------------------------------------------------------------------
alter table public.experiences enable row level security;
alter table public.educations enable row level security;
alter table public.skills enable row level security;

-- Uma policy "for all" por tabela: select/insert/update/delete apenas das próprias linhas.
create policy "experiences_own" on public.experiences
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "educations_own" on public.educations
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "skills_own" on public.skills
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
