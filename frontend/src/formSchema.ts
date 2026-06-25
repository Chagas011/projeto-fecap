import { z } from "zod";

// Schema responsável pela validação dos dados do formulário.
// Além da validação, ele também é utilizado para inferir os tipos
// do React Hook Form,
export const createAlunoSchema = z.object({
  nome: z.string().min(3, "Nome deve possuir pelo menos 3 caracteres"),

  idade: z.number().int().positive("Idade deve ser maior que zero"),

  curso: z.string().min(3, "Curso deve possuir pelo menos 3 caracteres"),
});

export type CreateAlunoFormData = z.infer<typeof createAlunoSchema>;
