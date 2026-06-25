import { Request, Response } from "express";

import { FindAlunoByIdUseCase } from "@/application/useCases/FindAlunoByIdUseCase";
import { Aluno } from "../entites/Aluno";

export class FindAlunoByIdController {
  constructor(
    private readonly findAlunoByIdUseCase: FindAlunoByIdUseCase = new FindAlunoByIdUseCase(),
  ) {}

  async handle(
    request: Request,
    response: Response<FindAlunoByIdController.Response>,
  ): Promise<Response> {
    try {
      const { id } = request.params;

      const aluno = await this.findAlunoByIdUseCase.execute({
        alunoId: id as string,
      });

      return response.status(200).json(aluno);
    } catch (error) {
      return response.status(500).json({
        message:
          error instanceof Error ? error.message : "Erro interno do servidor",
      });
    }
  }
}

export namespace FindAlunoByIdController {
  export type SuccessResponse = {
    aluno: Aluno;
  };

  export type ErrorResponse = {
    message: string;
  };

  export type Response = SuccessResponse | ErrorResponse;
}
