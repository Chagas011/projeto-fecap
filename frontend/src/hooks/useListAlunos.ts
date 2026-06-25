import { listAlunos } from "@/services/alunos/listAlunos";
import { useQuery } from "@tanstack/react-query";

export function useListAlunos() {
  const { data, isLoading } = useQuery({
    queryKey: ["alunos"],
    queryFn: listAlunos,
  });

  return {
    data,
    isLoading,
  };
}
