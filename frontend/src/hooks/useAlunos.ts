import type { Aluno } from "@/types/Aluno";
import { useState } from "react";
import { useListAlunos } from "./useListAlunos";

// Centraliza estados e regras de apresentação da tela
// (filtros, seleção de registros e controle de modais).
export function useAlunos() {
  const [search, setSearch] = useState("");
  const { data, isLoading } = useListAlunos();
  const [openForm, setOpenForm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedAluno, setSelectedAluno] = useState<Aluno | null>(null);
  const [mode, setMode] = useState<"create" | "edit">("create");

  // A busca é feita tanto pelo nome quanto pelo curso para facilitar
  // a localização de alunos sem a necessidade de múltiplos filtros.
  const filteredAlunos = data?.alunos.filter((aluno) => {
    const matchSearch =
      aluno.nome.toLowerCase().includes(search.toLowerCase()) ||
      aluno.curso.toLowerCase().includes(search.toLowerCase());

    return matchSearch;
  });

  // Média exibida no dashboard.
  // Caso não existam alunos cadastrados retorna 0 para evitar divisão por zero.
  const averageAge =
    filteredAlunos && filteredAlunos.length > 0
      ? (
          filteredAlunos.reduce((acc, aluno) => acc + aluno.idade, 0) /
          filteredAlunos.length
        ).toFixed(1)
      : "0";

  function handleDelete(aluno: Aluno) {
    setSelectedAluno(aluno);
    setOpenDelete(true);
  }

  function handleEdit(aluno: Aluno) {
    setMode("edit");
    setSelectedAluno(aluno);
    setOpenForm(true);
  }

  function handleCreate() {
    setMode("create");
    setSelectedAluno(null);
    setOpenForm(true);
  }
  return {
    search,
    setSearch,
    filteredAlunos,
    averageAge,
    isLoading,
    openForm,
    setOpenForm,
    openDelete,
    setOpenDelete,
    selectedAluno,
    setSelectedAluno,
    mode,
    setMode,
    handleCreate,
    handleEdit,
    handleDelete,
  };
}
