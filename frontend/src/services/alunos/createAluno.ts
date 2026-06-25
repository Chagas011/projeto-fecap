import type { Aluno } from "@/types/Aluno";
import { httpClient } from "../httpClient";

interface AlunoRequest {
  nome: string;
  idade: number;
  curso: string;
}

export const createAluno = async (dataRequest: AlunoRequest) => {
  const { data } = await httpClient.post<Aluno>("/alunos", dataRequest);

  return { data };
};
