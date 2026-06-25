import { createAluno } from "@/services/alunos/createAluno";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useCreateAluno = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createAluno,
    onSuccess: () => {
      // Atualiza a listagem após uma alteração sem necessidade
      // de refresh manual da página.
      queryClient.invalidateQueries({
        queryKey: ["alunos"],
      });
    },
  });
};
