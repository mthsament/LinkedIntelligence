# LinkedIn Intelligence — v0.2 Perfil

Plataforma pessoal de inteligência profissional.

| Versão | Entrega |
|---|---|
| v0.1 | Next.js + Tailwind, Supabase Auth, rotas protegidas, dashboard, RLS, Docker |
| **v0.2** | **Módulo de perfil: dados profissionais, experiências, formação, competências, "Força do perfil" e modo demonstração** |
| v0.3 | Conteúdo e vagas (próxima) |

## Estrutura
```
frontend/
  src/app/(app)/profile/         tela do perfil (page.tsx), edição (edit/) e Server Actions (actions.ts)
  src/lib/profile/               schema.ts (Zod), types.ts, repository.ts (Supabase), analysis.ts (pontuação), demo-data.ts
  src/components/profile/        formulários e anel de "Força do perfil"
supabase/
  migrations/20261204000001_foundation.sql   (v0.1)
  migrations/20261213000001_profile.sql      (v0.2: experiences, educations, skills + RLS)
  tests/                                     testes manuais de RLS
```

## Opção A — Ver a interface em 1 minuto (modo demonstração, sem Supabase)
No PowerShell, **dentro da pasta `frontend`** do repositório:
```powershell
cd C:\caminho\para\LinkedIntelligence\frontend
git pull
npm install
npm run dev
```
Se o `frontend\.env.local` não existir (ou estiver com as variáveis vazias), o app liga sozinho em **modo demonstração**:
abra http://localhost:3000 → você cai no dashboard com o perfil fictício "Ana Souza". Clique em **Perfil** na barra lateral.
Os formulários de edição validam os dados, mas avisam que nada é salvo.

> Já tem um `.env.local` com o Supabase e quer só ver a demo? Adicione `NEXT_PUBLIC_DEMO_MODE=true` nele e reinicie o `npm run dev`.

## Opção B — Usar de verdade (com Supabase)
1. No Supabase: **SQL Editor** → New query → cole `supabase/migrations/20261213000001_profile.sql` → **Run**.
   (A migration da v0.1 precisa ter sido executada antes.)
2. Em `frontend\.env.local` preencha `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` e deixe `NEXT_PUBLIC_DEMO_MODE=false`.
3. Na pasta `frontend`: `npm run dev` → faça login → **Perfil** → **Editar perfil**.

## Opção C — Docker
Na **raiz** do repositório, crie `.env` a partir de `.env.example` e rode:
```powershell
docker compose up --build
```
Sem variáveis do Supabase, o container também abre em modo demonstração.

## Como testar a v0.2
- **Perfil** (`/profile`): cabeçalho, números rápidos, Sobre, linha do tempo de experiências, formação, competências e o card **Força do perfil** com "Próximos passos".
- **Editar** (`/profile/edit`): salvar dados básicos; adicionar/remover experiência, formação e competência. A pontuação muda na hora.
- Validações: tente salvar experiência sem data de término e sem marcar "Trabalho atual" → mensagem de erro. Tente uma URL que não seja do LinkedIn → erro.
- **RLS**: rode `supabase/tests/rls_profile_module.sql` no SQL Editor (troque os UUIDs) — o usuário B não enxerga dados do A.

## Segurança e LGPD
- RLS em `experiences`, `educations` e `skills`: cada usuário só lê/altera/apaga as próprias linhas; `user_id` vem de `auth.uid()`.
- Validação em duas camadas: Zod nas Server Actions e `check` constraints no Postgres.
- Sem scraping do LinkedIn: guardamos só o que você digita e o link público. Integração oficial (OAuth) fica para a v0.6.
- Os dados podem ser apagados pelo próprio usuário; ao excluir a conta, tudo some em cascata.
- Nenhum segredo no repositório: apenas `.env.example`.
