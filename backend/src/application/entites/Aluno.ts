import KSUID from "ksuid";

export class Aluno {
  readonly id: string;
  nome: string;
  idade: number;
  curso: string;

  constructor(attr: Aluno.Attributes) {
    // O identificador é gerado na camada de domínio
    // para manter independência do banco de dados.
    this.id = attr.id ?? KSUID.randomSync().string;
    this.nome = attr.nome;
    this.idade = attr.idade;
    this.curso = attr.curso;
  }
}

export namespace Aluno {
  export type Attributes = {
    id?: string;
    nome: string;
    idade: number;
    curso: string;
  };
}
