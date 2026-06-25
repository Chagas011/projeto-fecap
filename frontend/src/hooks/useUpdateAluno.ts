import { updateAluno } from "@/services/alunos/updateAluno";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useUpdateAluno = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateAluno,
    onSuccess: () => {
      // Atualiza a listagem após uma alteração sem necessidade
      // de refresh manual da página.
      queryClient.invalidateQueries({
        queryKey: ["alunos"],
      });
    },
  });
};
