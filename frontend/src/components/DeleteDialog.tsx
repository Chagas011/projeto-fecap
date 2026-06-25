import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "./ui/button";

interface DeleteDialogProps {
  open: boolean;
  isPending?: boolean;
  alunoNome?: string;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

export function DeleteDialog({
  open,
  isPending,
  alunoNome,
  onOpenChange,
  onConfirm,
}: DeleteDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Excluir aluno</DialogTitle>

          <DialogDescription className="">
            <div className="text-center">
              <p>
                Tem certeza que deseja excluir
                <p className="">
                  {alunoNome ? ` o aluno "${alunoNome}"` : " este aluno"} ?
                </p>
              </p>

              <div className="mt-3">
                <p>Esta ação não poderá ser desfeita.</p>
              </div>
            </div>
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="flex">
          <DialogClose asChild>
            <Button
              variant="outline"
              disabled={isPending}
              className="flex flex-1"
            >
              Cancelar
            </Button>
          </DialogClose>

          <Button
            variant="destructive"
            disabled={isPending}
            onClick={onConfirm}
            className="flex flex-1"
          >
            {isPending ? "Excluindo..." : "Excluir"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
