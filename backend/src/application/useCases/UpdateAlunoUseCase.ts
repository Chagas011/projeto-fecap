import { AlunoRepository } from "@/infra/database/repositories/AlunoRepository";
import { Aluno } from "../entites/Aluno";

export class UpdateAlunoUseCase {
  constructor(
    private readonly alunoRepository: AlunoRepository = new AlunoRepository(),
  ) {}

  async execute({
    alunoId,
    nome,
    idade,
    curso,
  }: UpdateAlunoUseCase.Input): Promise<UpdateAlunoUseCase.Output> {
    const aluno = await this.alunoRepository.findAlunoById(alunoId);
    if (!aluno) {
      throw new Error("Aluno nao encontrado");
    }

    if (idade && idade < 16) {
      throw new Error("Idade do aluno não atende aos requisitos");
    }
    aluno.nome = nome ?? aluno.nome;
    aluno.idade = idade ?? aluno.idade;
    aluno.curso = curso ?? aluno.curso;

    await this.alunoRepository.updateAluno(alunoId, aluno);
    return {
      aluno,
    };
  }
}

export namespace UpdateAlunoUseCase {
  export type Input = {
    alunoId: string;
    nome?: string;
    idade?: number;
    curso?: string;
  };
  export type Output = {
    aluno: Aluno;
  };
}
