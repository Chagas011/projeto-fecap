import { Request, Response } from "express";

import { CreateAlunoUseCase } from "@/application/useCases/CreateAlunoUseCase";
import { Aluno } from "../entites/Aluno";
import { createAlunoSchema } from "./schema/createAlunoSchema";

export class CreateAlunoController {
  constructor(
    private readonly createAlunoUseCase: CreateAlunoUseCase = new CreateAlunoUseCase(),
  ) {}

  async handle(
    request: Request,
    response: Response<CreateAlunoController.Response>,
  ): Promise<Response> {
    try {
      const data = createAlunoSchema.parse(request.body);

      const aluno = await this.createAlunoUseCase.execute(data);

      return response.status(201).json(aluno);
    } catch (error) {
      return response.status(500).json({
        message: error instanceof Error ? error.message : "Erro interno",
      });
    }
  }
}

export namespace CreateAlunoController {
  export type SuccessResponse = {
    aluno: Aluno;
  };

  export type ErrorResponse = {
    message: string;
  };

  export type Response = SuccessResponse | ErrorResponse;
}
