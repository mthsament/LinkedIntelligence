-- Teste manual da v0.2 (SQL Editor do Supabase).
-- Substitua <UUID_USUARIO_A> e <UUID_USUARIO_B> por dois usuários reais de auth.users.
-- Tudo roda dentro de uma transação e é desfeito no final (rollback).
begin;
set local role authenticated;

-- Como usuário A: insere uma experiência (user_id vem de auth.uid() por padrão).
select set_config('request.jwt.claims', '{"sub":"<UUID_USUARIO_A>"}', true);
insert into public.experiences (title, company, start_date) values ('Teste', 'Empresa X', '2024-01-01');
select count(*) as a_ve_1 from public.experiences;

-- Como usuário B: não enxerga a experiência do A.
select set_config('request.jwt.claims', '{"sub":"<UUID_USUARIO_B>"}', true);
select count(*) as b_ve_0 from public.experiences;

-- B tentando inserir em nome de A deve falhar com "new row violates row-level security policy".
-- insert into public.experiences (user_id, title, company, start_date)
--   values ('<UUID_USUARIO_A>', 'Invasão', 'X', '2024-01-01');

rollback;
