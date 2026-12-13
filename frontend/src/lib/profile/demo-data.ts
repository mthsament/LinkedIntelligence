import type { ProfileData } from "./types";

// Dados fictícios usados no modo demonstração (sem Supabase). Nenhuma pessoa real.
export const demoProfileData: ProfileData = {
  demo: true,
  email: "demo@exemplo.com",
  profile: {
    full_name: "Ana Souza",
    headline: "Desenvolvedora Full Stack | Next.js, TypeScript e Supabase",
    about:
      "Desenvolvedora com 5 anos de experiência construindo produtos web. Gosto de transformar problemas de negócio em interfaces simples e rápidas. Atualmente focada em aplicações com IA e automação de processos.",
    location: "Porto Alegre, RS",
    industry: null, // deixado vazio de propósito para a análise sugerir melhorias
    target_role: "Tech Lead",
    linkedin_url: null,
    avatar_url: null,
    open_to_work: true,
  },
  experiences: [
    {
      id: "demo-exp-1",
      title: "Desenvolvedora Full Stack Sênior",
      company: "Nuvem Digital",
      location: "Remoto",
      start_date: "2023-03-01",
      end_date: null,
      is_current: true,
      description:
        "Lidero o front-end do produto principal (Next.js + TypeScript). Reduzi o tempo de carregamento em 40% e implantei testes automatizados no CI.",
    },
    {
      id: "demo-exp-2",
      title: "Desenvolvedora Front-end",
      company: "Agência Pixel",
      location: "Porto Alegre, RS",
      start_date: "2020-02-01",
      end_date: "2023-02-01",
      is_current: false,
      description: "Construí mais de 20 sites e dashboards para clientes de varejo e saúde.",
    },
  ],
  educations: [
    {
      id: "demo-edu-1",
      school: "Universidade Federal do Rio Grande do Sul",
      degree: "Bacharelado",
      field_of_study: "Ciência da Computação",
      start_year: 2016,
      end_year: 2020,
    },
  ],
  skills: [
    { id: "demo-sk-1", name: "TypeScript", level: 5 },
    { id: "demo-sk-2", name: "React / Next.js", level: 5 },
    { id: "demo-sk-3", name: "PostgreSQL", level: 4 },
    { id: "demo-sk-4", name: "Node.js", level: 4 },
  ],
};
