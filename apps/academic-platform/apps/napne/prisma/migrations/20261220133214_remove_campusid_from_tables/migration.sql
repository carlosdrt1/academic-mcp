/*
  Warnings:

  - You are about to drop the column `campusId` on the `assistive_technologies` table. All the data in the column will be lost.
  - You are about to drop the column `campusId` on the `requests` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "assistive_technologies_campusId_idx";

-- DropIndex
DROP INDEX "requests_campusId_idx";

-- AlterTable
ALTER TABLE "assistive_technologies" DROP COLUMN "campusId";

-- AlterTable
ALTER TABLE "requests" DROP COLUMN "campusId";
