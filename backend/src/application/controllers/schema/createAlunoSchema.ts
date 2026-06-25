import { z } from "zod";

export const createAlunoSchema = z.object({
  nome: z.string().min(3, "Nome deve possuir pelo menos 3 caracteres"),

  idade: z.number().int().positive("Idade deve ser maior que zero"),

  curso: z.string().min(3, "Curso deve possuir pelo menos 3 caracteres"),
});

export type CreateAlunoBody = z.infer<typeof createAlunoSchema>;
