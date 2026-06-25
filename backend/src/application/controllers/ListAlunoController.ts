import { Request, Response } from "express";

import { Aluno } from "../entites/Aluno";
import { ListAlunoUseCase } from "../useCases/ListAlunoUseCase";

export class ListAlunoController {
  constructor(
    private readonly listAlunoUseCase: ListAlunoUseCase = new ListAlunoUseCase(),
  ) {}

  async handle(
    request: Request,
    response: Response<ListAlunoController.Response>,
  ): Promise<Response> {
    try {
      const alunos = await this.listAlunoUseCase.execute();

      return response.status(200).json(alunos);
    } catch (error) {
      return response.status(500).json({
        message:
          error instanceof Error ? error.message : "Erro interno do servidor",
      });
    }
  }
}

export namespace ListAlunoController {
  export type SuccessResponse = {
    alunos: Aluno[];
  };

  export type ErrorResponse = {
    message: string;
  };

  export type Response = SuccessResponse | ErrorResponse;
}
