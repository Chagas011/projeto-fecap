import { deleteAluno } from "@/services/alunos/deleteAluno";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useDeleteAluno = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteAluno,
    onSuccess: () => {
      // Atualiza a listagem após uma alteração sem necessidade
      // de refresh manual da página.
      queryClient.invalidateQueries({
        queryKey: ["alunos"],
      });
    },
  });
};
