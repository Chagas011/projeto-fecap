import { httpClient } from "../httpClient";

interface AlunoRequest {
  alunoId: string;
}

export const deleteAluno = async (dataRequest: AlunoRequest) => {
  const { data } = await httpClient.delete(`/alunos/${dataRequest.alunoId}`);
  return { data };
};
