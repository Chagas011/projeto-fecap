import { AlunoRepository } from "@/infra/database/repositories/AlunoRepository";
import { Aluno } from "../entites/Aluno";

export class CreateAlunoUseCase {
  constructor(
    private readonly alunoRepository: AlunoRepository = new AlunoRepository(),
  ) {}

  async execute({
    nome,
    idade,
    curso,
  }: CreateAlunoUseCase.Input): Promise<CreateAlunoUseCase.Output> {
    // Regra de negócio:
    // A instituição não permite cadastro de alunos menores de 16 anos.
    if (idade < 16) {
      throw new Error("Idade do aluno não atende aos requisitos");
    }
    const aluno = new Aluno({
      curso,
      idade,
      nome,
    });

    await this.alunoRepository.createAluno(aluno);

    return {
      aluno,
    };
  }
}

export namespace CreateAlunoUseCase {
  export type Input = {
    nome: string;
    idade: number;
    curso: string;
  };

  export type Output = {
    aluno: Aluno;
  };
}
