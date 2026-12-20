/*
  Warnings:

  - You are about to drop the column `campusId` on the `loans` table. All the data in the column will be lost.
  - You are about to drop the column `campusId` on the `materiais` table. All the data in the column will be lost.
  - You are about to drop the column `campusId` on the `solicitations` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "materiais_campusId_idx";

-- DropIndex
DROP INDEX "solicitations_campusId_idx";

-- AlterTable
ALTER TABLE "loans" DROP COLUMN "campusId";

-- AlterTable
ALTER TABLE "materiais" DROP COLUMN "campusId";

-- AlterTable
ALTER TABLE "solicitations" DROP COLUMN "campusId";
