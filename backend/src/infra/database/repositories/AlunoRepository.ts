import { Aluno } from "@/application/entites/Aluno";
import { prisma } from "@/infra/database/prisma";
export class AlunoRepository {
  async createAluno(aluno: Aluno): Promise<void> {
    await prisma.aluno.create({
      data: {
        id: aluno.id,
        nome: aluno.nome,
        idade: aluno.idade,
        curso: aluno.curso,
      },
    });
  }

  async listAlunos(): Promise<Aluno[]> {
    const alunos = await prisma.aluno.findMany();
    return alunos.map(
      (aluno) =>
        new Aluno({
          id: aluno.id,
          nome: aluno.nome,
          idade: aluno.idade,
          curso: aluno.curso,
        }),
    );
  }

  async findAlunoById(alunoId: string): Promise<Aluno | null> {
    const aluno = await prisma.aluno.findUnique({
      where: {
        id: alunoId,
      },
    });

    if (!aluno) {
      return null;
    }

    return new Aluno({
      id: aluno.id,
      nome: aluno.nome,
      idade: aluno.idade,
      curso: aluno.curso,
    });
  }

  async updateAluno(alunoId: string, aluno: Aluno): Promise<void> {
    await prisma.aluno.update({
      where: {
        id: alunoId,
      },
      data: {
        nome: aluno.nome,
        idade: aluno.idade,
        curso: aluno.curso,
      },
    });
  }

  async deleteAluno(alunoId: string): Promise<void> {
    await prisma.aluno.delete({
      where: {
        id: alunoId,
      },
    });
  }
}
