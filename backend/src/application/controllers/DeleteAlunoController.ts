import { Request, Response } from "express";

import { DeleteAlunoUseCase } from "@/application/useCases/DeleteAlunoUseCase";
export class DeleteAlunoController {
  constructor(
    private readonly deleteAlunoUseCase: DeleteAlunoUseCase = new DeleteAlunoUseCase(),
  ) {}

  async handle(
    request: Request,
    response: Response<DeleteAlunoController.Response>,
  ): Promise<Response> {
    try {
      const { id } = request.params;

      await this.deleteAlunoUseCase.execute({
        alunoId: id as string,
      });

      return response.status(204).json();
    } catch (error) {
      return response.status(500).json({
        message:
          error instanceof Error ? error.message : "Erro interno do servidor",
      });
    }
  }
}

export namespace DeleteAlunoController {
  export type SuccessResponse = void;

  export type ErrorResponse = {
    message: string;
  };

  export type Response = SuccessResponse | ErrorResponse;
}
