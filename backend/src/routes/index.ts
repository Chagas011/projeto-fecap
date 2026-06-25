import { UpdateAlunoController } from "@/application/controllers/UpdateAlunoController";
import { Router } from "express";
import { CreateAlunoController } from "../application/controllers/CreateAlunoController";
import { DeleteAlunoController } from "../application/controllers/DeleteAlunoController";
import { FindAlunoByIdController } from "../application/controllers/FindAlunoByIdController";
import { ListAlunoController } from "../application/controllers/ListAlunoController";

const routes = Router();

const createAlunoController = new CreateAlunoController();
const listAlunoController = new ListAlunoController();
const findAlunoByIdController = new FindAlunoByIdController();
const deleteAlunoController = new DeleteAlunoController();
const updateAlunoController = new UpdateAlunoController();
routes.post(
  "/api/alunos",
  createAlunoController.handle.bind(createAlunoController),
);

routes.get("/api/alunos", listAlunoController.handle.bind(listAlunoController));

routes.get(
  "/api/alunos/:id",
  findAlunoByIdController.handle.bind(findAlunoByIdController),
);

routes.delete(
  "/api/alunos/:id",
  deleteAlunoController.handle.bind(deleteAlunoController),
);

routes.put(
  "/api/alunos/:id",
  updateAlunoController.handle.bind(updateAlunoController),
);

export { routes };
