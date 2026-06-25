import type { Aluno } from "@/types/Aluno";
import { httpClient } from "../httpClient";

interface AlunoRequest {
  data: {
    nome?: string;
    idade?: number;
    curso?: string;
  };
  alunoId: string;
}

export const updateAluno = async (dataRequest: AlunoRequest) => {
  const { data } = await httpClient.put<Aluno>(
    `/alunos/${dataRequest.alunoId}`,
    dataRequest.data,
  );
  return { data };
};
