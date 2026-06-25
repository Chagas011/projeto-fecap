/*
  Warnings:

  - The primary key for the `alunos` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- AlterTable
ALTER TABLE "alunos" DROP CONSTRAINT "alunos_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "alunos_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "alunos_id_seq";
