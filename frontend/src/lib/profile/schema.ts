import { z } from "zod";

// Converte "" (campo vazio do formulário) em null, para não gravar strings vazias.
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Máximo de ${max} caracteres`)
    .transform((v) => (v === "" ? null : v))
    .nullable();

export const profileSchema = z.object({
  full_name: z.string().trim().min(2, "Informe seu nome").max(120),
  headline: optionalText(220),
  about: optionalText(2600),
  location: optionalText(120),
  industry: optionalText(120),
  target_role: optionalText(120),
  linkedin_url: z
    .string()
    .trim()
    .transform((v) => (v === "" ? null : v))
    .nullable()
    .refine((v) => v === null || /^https:\/\/([a-z]{2,3}\.)?linkedin\.com\//.test(v), {
      message: "Use a URL pública do LinkedIn (https://www.linkedin.com/in/...)",
    }),
  open_to_work: z.boolean(),
});

const month = z.string().regex(/^\d{4}-\d{2}$/, "Use o formato AAAA-MM");

export const experienceSchema = z
  .object({
    title: z.string().trim().min(1, "Informe o cargo").max(120),
    company: z.string().trim().min(1, "Informe a empresa").max(120),
    location: optionalText(120),
    start_month: month,
    end_month: month.or(z.literal("")).transform((v) => (v === "" ? null : v)),
    is_current: z.boolean(),
    description: optionalText(2000),
  })
  .refine((e) => e.is_current || e.end_month !== null, {
    message: "Informe a data de término ou marque 'Trabalho atual'",
    path: ["end_month"],
  })
  .refine((e) => !e.end_month || e.is_current || e.end_month >= e.start_month, {
    message: "O término deve ser depois do início",
    path: ["end_month"],
  });

const year = z.coerce.number().int().min(1950).max(2100);

export const educationSchema = z.object({
  school: z.string().trim().min(1, "Informe a instituição").max(160),
  degree: optionalText(120),
  field_of_study: optionalText(120),
  start_year: z.literal("").transform(() => null).or(year),
  end_year: z.literal("").transform(() => null).or(year),
});

export const skillSchema = z.object({
  name: z.string().trim().min(1, "Informe a competência").max(60),
  level: z.coerce.number().int().min(1).max(5),
});

export const idSchema = z.string().uuid();

export type ProfileInput = z.infer<typeof profileSchema>;
