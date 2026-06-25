import type { Aluno } from "@/types/Aluno";
import { httpClient } from "../httpClient";

interface ListAlunosResponse {
  alunos: Aluno[];
}

export const listAlunos = async () => {
  const { data } = await httpClient.get<ListAlunosResponse>("/alunos");
  return data;
};
