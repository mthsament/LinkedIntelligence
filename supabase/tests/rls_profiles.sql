-- Teste manual (SQL Editor do Supabase): como usuário A, só enxerga o próprio profile.
-- Substitua pelos UUIDs de dois usuários reais de auth.users.
begin;
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"<UUID_USUARIO_A>"}', true);
select count(*) as deve_ser_1 from public.profiles;
rollback;
