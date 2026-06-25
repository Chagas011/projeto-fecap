import { BookOpen, Plus, Users } from "lucide-react";

import { CardKips } from "./components/CardKips";
import { Header } from "./components/Header";
import { Button } from "./components/ui/button";

import { toast } from "sonner";
import { AlunosTable } from "./components/AlunosTable";
import { DeleteDialog } from "./components/DeleteDialog";
import { FormDialog } from "./components/FormDialog";
import { Search } from "./components/Search";
import { Toaster } from "./components/ui/sonner";
import { Spinner } from "./components/ui/spinner";
import type { CreateAlunoFormData } from "./formSchema";
import { useAlunos } from "./hooks/useAlunos";
import { useCreateAluno } from "./hooks/useCreateAluno";
import { useDeleteAluno } from "./hooks/useDeleteAluno";
import { useUpdateAluno } from "./hooks/useUpdateAluno";
function App() {
  const state = useAlunos();

  const { mutate, isPending } = useCreateAluno();
  const { mutate: update, isPending: isPendingUpdate } = useUpdateAluno();
  const { mutate: deleteMutate, isPending: isPendingDelete } = useDeleteAluno();

  const pending = isPending || isPendingUpdate;

  function handleSubmit(data: CreateAlunoFormData) {
    if (state.mode === "create") {
      mutate(
        {
          curso: data.curso,
          idade: data.idade,
          nome: data.nome,
        },
        {
          onSuccess: () => {
            toast.success("Aluno cadastrado com sucesso!");
            state.setOpenForm(false);
            state.setSelectedAluno(null);
          },
          onError: () => {
            toast.error("Erro ao cadastrar aluno");
          },
        },
      );
      return;
    }
    update(
      {
        data: {
          nome: data.nome,
          idade: data.idade,
          curso: data.curso,
        },
        alunoId: state.selectedAluno!.id,
      },
      {
        onSuccess: () => {
          toast.success("Aluno atualizado com sucesso!");
          state.setOpenForm(false);
          state.setSelectedAluno(null);
        },
        onError: () => {
          toast.error("Erro ao atualizar aluno");
        },
      },
    );
  }

  function handleConfirmDelete() {
    deleteMutate(
      {
        alunoId: state.selectedAluno!.id,
      },
      {
        onSuccess: () => {
          toast.success("Aluno removido com sucesso!");
          state.setOpenDelete(false);
          state.setSelectedAluno(null);
        },
        onError: () => {
          toast.error("Erro ao remover aluno");
        },
      },
    );
  }

  if (state.isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Spinner />
          <span className="text-muted-foreground">Carregando alunos...</span>
        </div>
      </div>
    );
  }
  return (
    <div>
      <Toaster richColors position="top-right" />
      <Header />

      <section className="flex justify-between mt-20 px-10">
        <div>
          <h1 className="font-bold text-2xl">Gerenciamento de alunos</h1>
          <p className="text-gray-500">
            Cadastre, edite e gerencie os alunos da instituição.
          </p>
        </div>

        <div>
          <Button className="h-12" onClick={state.handleCreate}>
            <Plus />
            Novo aluno
          </Button>
        </div>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mx-auto p-10">
        <CardKips
          Icon={Users}
          label="Total de Alunos"
          value={String(state.filteredAlunos?.length ?? 0)}
        />
        <CardKips
          Icon={BookOpen}
          label="Média de idade"
          value={state.averageAge}
        />
      </div>

      <div className="p-10">
        <Search onChange={state.setSearch} value={state.search} />
      </div>

      <div className="p-10">
        <AlunosTable
          alunos={state.filteredAlunos ?? []}
          openDelete={state.handleDelete}
          openEdit={state.handleEdit}
        />
      </div>

      <FormDialog
        open={state.openForm}
        mode={state.mode}
        aluno={state.selectedAluno ?? undefined}
        onOpenChange={state.setOpenForm}
        onSubmit={handleSubmit}
        isPending={pending}
      />

      <DeleteDialog
        onConfirm={handleConfirmDelete}
        isPending={isPendingDelete}
        alunoNome={state.selectedAluno?.nome}
        onOpenChange={state.setOpenDelete}
        open={state.openDelete}
      />
    </div>
  );
}

export default App;
