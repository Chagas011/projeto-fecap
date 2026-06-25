import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

import { createAlunoSchema, type CreateAlunoFormData } from "@/formSchema";
import type { Aluno } from "@/types/Aluno";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
interface IFormDialogProps {
  open: boolean;
  mode: "create" | "edit";
  aluno?: Aluno;
  isPending?: boolean;

  onOpenChange: (open: boolean) => void;
  onSubmit: (data: CreateAlunoFormData) => void;
}

// Componente reutilizado para criação e edição de alunos.
//O comportamento é definido através da propriedade `mode`.

export function FormDialog({
  open,
  mode,
  aluno,
  isPending,
  onOpenChange,
  onSubmit,
}: IFormDialogProps) {
  // O schema do Zod é utilizado tanto para validação quanto para
  // inferência de tipos do formulário através do z.infer.
  const form = useForm<CreateAlunoFormData>({
    resolver: zodResolver(createAlunoSchema),
    defaultValues: {
      nome: "",
      idade: 0,
      curso: "",
    },
    mode: "onChange",
  });

  // O mesmo formulário é reutilizado para criação e edição.
  // Quando um aluno é selecionado para edição os dados são preenchidos
  // automaticamente através do reset do React Hook Form.
  useEffect(() => {
    if (mode === "edit" && aluno) {
      form.reset({
        nome: aluno.nome,
        idade: aluno.idade,
        curso: aluno.curso,
      });

      return;
    }

    form.reset({
      nome: "",
      idade: 0,
      curso: "",
    });
  }, [aluno, form, mode]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {mode === "create" ? "Cadastrar aluno" : "Editar aluno"}
          </DialogTitle>

          <DialogDescription>
            {mode === "create"
              ? "Preencha os dados do aluno."
              : "Atualize as informações do aluno."}
          </DialogDescription>
        </DialogHeader>

        <form id="form-aluno" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <FieldContent>
              <Controller
                name="nome"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="nome">Nome</FieldLabel>
                    <Input
                      {...field}
                      id="nome"
                      aria-invalid={fieldState.invalid}
                      placeholder="Digite o nome do aluno"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldContent>

            <FieldContent>
              <Controller
                name="idade"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="idade">Idade</FieldLabel>
                    <Input
                      id="idade"
                      type="number"
                      value={field.value ?? ""}
                      onChange={(e) =>
                        field.onChange(
                          e.target.value === ""
                            ? undefined
                            : Number(e.target.value),
                        )
                      }
                      aria-invalid={fieldState.invalid}
                      placeholder="Digite a idade do aluno"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldContent>

            <FieldContent>
              <Controller
                name="curso"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="curso">Curso</FieldLabel>
                    <Input
                      {...field}
                      id="curso"
                      aria-invalid={fieldState.invalid}
                      placeholder="Digite o curso"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldContent>
          </FieldGroup>
        </form>

        <DialogFooter className="flex">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="flex flex-1"
          >
            Cancelar
          </Button>

          <Button
            form="form-aluno"
            type="submit"
            disabled={isPending}
            className="flex flex-1"
          >
            {mode === "create" ? "Cadastrar" : "Salvar alterações"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
