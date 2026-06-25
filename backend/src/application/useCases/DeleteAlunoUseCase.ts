import { AlunoRepository } from "@/infra/database/repositories/AlunoRepository";

export class DeleteAlunoUseCase {
  constructor(
    private readonly alunoRepository: AlunoRepository = new AlunoRepository(),
  ) {}

  async execute({
    alunoId,
  }: DeleteAlunoUseCase.Input): Promise<DeleteAlunoUseCase.Output> {
    const aluno = await this.alunoRepository.findAlunoById(alunoId);
    if (!aluno) {
      throw new Error("Aluno nao encontrado");
    }

    await this.alunoRepository.deleteAluno(aluno.id);
  }
}

export namespace DeleteAlunoUseCase {
  export type Input = {
    alunoId: string;
  };
  export type Output = void;
}
