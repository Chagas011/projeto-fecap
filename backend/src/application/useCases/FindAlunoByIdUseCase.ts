import { AlunoRepository } from "@/infra/database/repositories/AlunoRepository";
import { Aluno } from "../entites/Aluno";

export class FindAlunoByIdUseCase {
  constructor(
    private readonly alunoRepository: AlunoRepository = new AlunoRepository(),
  ) {}

  async execute({
    alunoId,
  }: FindAlunoByIdUseCase.Input): Promise<FindAlunoByIdUseCase.Output> {
    const aluno = await this.alunoRepository.findAlunoById(alunoId);
    if (!aluno) {
      throw new Error("Aluno nao encontrado");
    }

    return {
      aluno,
    };
  }
}

export namespace FindAlunoByIdUseCase {
  export type Input = {
    alunoId: string;
  };
  export type Output = {
    aluno: Aluno;
  };
}
