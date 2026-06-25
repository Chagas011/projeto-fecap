import { AlunoRepository } from "@/infra/database/repositories/AlunoRepository";
import { Aluno } from "../entites/Aluno";

export class ListAlunoUseCase {
  constructor(
    private readonly alunoRepository: AlunoRepository = new AlunoRepository(),
  ) {}

  async execute(): Promise<ListAlunoUseCase.Output> {
    const alunos = await this.alunoRepository.listAlunos();

    return {
      alunos,
    };
  }
}

export namespace ListAlunoUseCase {
  export type Output = {
    alunos: Aluno[];
  };
}
