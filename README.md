# LinkedIn Intelligence — v0.1 Fundação

Plataforma pessoal de inteligência profissional. Esta versão entrega: Next.js + Tailwind, Supabase Auth (e-mail/senha), rotas protegidas, dashboard inicial, migration com RLS e Docker.

## Estrutura
```
frontend/    Next.js 16 (App Router, TypeScript, Tailwind 4, Zod)
supabase/    migrations/, seeds/, tests/
docs/ infrastructure/   (reservados para as próximas versões)
docker-compose.yml  .env.example
```
`backend/`, `mcp-server/` e `n8n/` serão criados nas versões 0.4/0.5; na v0.1 o backend são Server Actions e Route Handlers do próprio Next.js.

## Pré-requisitos (Windows 11)
Node.js 22 LTS, Git, VS Code, Docker Desktop (opcional na v0.1) e uma conta gratuita no Supabase.

## 1. Projeto Supabase
1. Em supabase.com crie um projeto.
2. **SQL Editor** → New query → cole o conteúdo de `supabase/migrations/20261204000001_foundation.sql` → Run.
3. **Authentication → Providers → Email**: para testar rápido, desative "Confirm email" (ou mantenha ativo e confirme pelo link recebido).
4. **Project Settings → API**: copie *Project URL* e a chave *anon/publishable*. **Nunca** use a `service_role` no frontend.

## 2. Rodar localmente (PowerShell, na raiz do repo)
```powershell
git clone https://github.com/mthsament/LinkedIntelligence.git
cd LinkedIntelligence\frontend
copy .env.example .env.local   # edite e preencha as 2 variáveis
npm install
npm run dev
```
Abra http://localhost:3000 → "Cadastre-se" → crie a conta → você cai em `/dashboard`.

## 3. Rodar com Docker
Na raiz do repo, crie um `.env` (copie `.env.example`) com as 2 variáveis e rode:
```powershell
docker compose up --build
```

## Como testar
- Acessar `/dashboard` deslogado redireciona para `/login`.
- Após cadastro/login, o dashboard mostra seu e-mail e nome vindos de `profiles` (prova que a RLS permite ler só o próprio registro).
- "Sair" encerra a sessão.

## Segurança na v0.1
RLS ativa em `profiles` (select/update só do próprio usuário); sessão validada com `auth.getUser()` no proxy e no layout; entradas validadas com Zod; `.env*` fora do Git.
