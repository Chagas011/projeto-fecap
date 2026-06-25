import type { Aluno } from "@/types/Aluno";
import { Pencil, Trash2 } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

interface IAlunosTableProps {
  alunos: Aluno[];
  openEdit: (aluno: Aluno) => void;
  openDelete: (aluno: Aluno) => void;
}

export function AlunosTable({
  alunos,
  openEdit,
  openDelete,
}: IAlunosTableProps) {
  return (
    <div className="rounded-lg border bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nome</TableHead>
            <TableHead>Idade</TableHead>
            <TableHead>Curso</TableHead>
            <TableHead className="w-[140px] text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {alunos.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={4}
                className="text-center text-muted-foreground py-10"
              >
                Nenhum aluno encontrado.
              </TableCell>
            </TableRow>
          ) : (
            alunos.map((aluno) => (
              <TableRow key={aluno.id} className="h-16">
                <TableCell className="font-medium text-foreground">
                  {aluno.nome}
                </TableCell>
                <TableCell>{aluno.idade} anos</TableCell>
                <TableCell>
                  <Badge>{aluno.curso}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => openEdit(aluno)}
                      aria-label="Editar aluno"
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:text-destructive"
                      onClick={() => openDelete(aluno)}
                      aria-label="Excluir aluno"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
