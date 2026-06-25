import { Request, Response } from "express";

import { Aluno } from "../entites/Aluno";
import { UpdateAlunoUseCase } from "../useCases/UpdateAlunoUseCase";
import { updateAlunoSchema } from "./schema/updateAlunoSchema";

export class UpdateAlunoController {
  constructor(
    private readonly updateAlunoUseCase: UpdateAlunoUseCase = new UpdateAlunoUseCase(),
  ) {}

  async handle(
    request: Request,
    response: Response<UpdateAlunoController.Response>,
  ): Promise<Response> {
    try {
      const { id } = request.params;

      const { curso, idade, nome } = updateAlunoSchema.parse(request.body);

      const aluno = await this.updateAlunoUseCase.execute({
        alunoId: id as string,
        nome,
        idade,
        curso,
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

export namespace UpdateAlunoController {
  export type SuccessResponse = {
    aluno: Aluno;
  };

  export type ErrorResponse = {
    message: string;
  };

  export type Response = SuccessResponse | ErrorResponse;
}
