import type { ProfileData } from "./types";

export type Check = { label: string; done: boolean; weight: number; tip: string };

/**
 * "Força do perfil": regras simples e transparentes (sem IA ainda — a IA entra na v0.5).
 * Cada item vale um peso; a soma dos pesos é 100.
 */
export function analyzeProfile({ profile, experiences, educations, skills }: ProfileData) {
  const headlineLen = profile.headline?.length ?? 0;
  const aboutLen = profile.about?.length ?? 0;

  const checks: Check[] = [
    { label: "Nome completo", weight: 5, done: !!profile.full_name, tip: "Preencha seu nome completo." },
    {
      label: "Título forte (40+ caracteres)",
      weight: 15,
      done: headlineLen >= 40,
      tip: "Use o título para dizer o que você faz e com quais tecnologias. Ex.: \"Dev Full Stack | React, Node e AWS\".",
    },
    {
      label: "Resumo \"Sobre\" com 200+ caracteres",
      weight: 20,
      done: aboutLen >= 200,
      tip: "Conte sua trajetória, resultados e o que busca em 3 a 5 frases.",
    },
    { label: "Localização", weight: 5, done: !!profile.location, tip: "Recrutadores filtram por localização." },
    { label: "Setor de atuação", weight: 5, done: !!profile.industry, tip: "Informe o setor em que atua." },
    { label: "Cargo-alvo definido", weight: 5, done: !!profile.target_role, tip: "Defina o cargo que você busca: ele guiará as análises de vagas na v0.3." },
    {
      label: "Ao menos 2 experiências",
      weight: 20,
      done: experiences.length >= 2,
      tip: "Adicione suas experiências mais relevantes, com resultados mensuráveis.",
    },
    {
      label: "Experiências com descrição",
      weight: 5,
      done: experiences.length > 0 && experiences.every((e) => (e.description?.length ?? 0) >= 40),
      tip: "Descreva cada experiência com números: \"reduzi X em 30%\".",
    },
    { label: "Formação acadêmica", weight: 5, done: educations.length >= 1, tip: "Adicione sua formação." },
    {
      label: "5+ competências",
      weight: 15,
      done: skills.length >= 5,
      tip: "Liste ao menos 5 competências; elas aumentam sua aparição em buscas.",
    },
  ];

  const score = checks.reduce((sum, c) => sum + (c.done ? c.weight : 0), 0);
  const level = score >= 85 ? "Excelente" : score >= 60 ? "Bom" : score >= 35 ? "Intermediário" : "Iniciante";
  const pending = checks.filter((c) => !c.done).sort((a, b) => b.weight - a.weight);

  return { score, level, checks, pending };
}

/** Soma o tempo total de experiência em meses (intervalos sobrepostos contam uma vez só). */
export function totalExperienceMonths(experiences: ProfileData["experiences"]) {
  const toMonth = (d: string) => {
    const [y, m] = d.split("-").map(Number);
    return y * 12 + (m - 1);
  };
  const now = new Date();
  const nowMonth = now.getFullYear() * 12 + now.getMonth();
  const ranges = experiences
    .map((e) => [toMonth(e.start_date), e.is_current || !e.end_date ? nowMonth : toMonth(e.end_date)] as const)
    .sort((a, b) => a[0] - b[0]);

  let total = 0;
  let curStart = -1;
  let curEnd = -1;
  for (const [s, e] of ranges) {
    if (s > curEnd) {
      if (curEnd >= 0) total += curEnd - curStart;
      curStart = s;
      curEnd = e;
    } else curEnd = Math.max(curEnd, e);
  }
  if (curEnd >= 0) total += curEnd - curStart;
  return total;
}

export function formatDuration(months: number) {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} ${y === 1 ? "ano" : "anos"}`);
  if (m) parts.push(`${m} ${m === 1 ? "mês" : "meses"}`);
  return parts.join(" e ") || "menos de 1 mês";
}

const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
export function formatMonth(date: string) {
  const [y, m] = date.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}
