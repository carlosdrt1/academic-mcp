-- CreateEnum
CREATE TYPE "LoanStatus" AS ENUM ('ACTIVE', 'RETURNED', 'OVERDUE', 'CANCELLED');

-- CreateEnum
CREATE TYPE "SolicitationStatus" AS ENUM ('OPEN', 'UNDER_REVIEW', 'FULFILLED', 'REJECTED', 'CANCELLED');

-- CreateTable
CREATE TABLE "materiais" (
    "id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "author" TEXT,
    "category" TEXT NOT NULL,
    "type" TEXT,
    "description" TEXT,
    "accessibleFormat" TEXT,
    "totalQuantity" INTEGER NOT NULL DEFAULT 1,
    "availableQuantity" INTEGER NOT NULL DEFAULT 1,
    "campusId" TEXT NOT NULL DEFAULT 'acopiara',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "materiais_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "loans" (
    "id" UUID NOT NULL,
    "userId" TEXT NOT NULL,
    "loanDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "dueDate" TIMESTAMP(3) NOT NULL,
    "returnedAt" TIMESTAMP(3),
    "status" "LoanStatus" NOT NULL DEFAULT 'ACTIVE',
    "materialId" UUID NOT NULL,
    "campusId" TEXT NOT NULL DEFAULT 'acopiara',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "loans_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "solicitations" (
    "id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "requestingSector" TEXT NOT NULL,
    "requesterId" TEXT,
    "status" "SolicitationStatus" NOT NULL DEFAULT 'OPEN',
    "campusId" TEXT NOT NULL DEFAULT 'acopiara',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "solicitations_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "materiais_campusId_idx" ON "materiais"("campusId");

-- CreateIndex
CREATE INDEX "materiais_title_idx" ON "materiais"("title");

-- CreateIndex
CREATE INDEX "materiais_category_idx" ON "materiais"("category");

-- CreateIndex
CREATE INDEX "materiais_accessibleFormat_idx" ON "materiais"("accessibleFormat");

-- CreateIndex
CREATE INDEX "loans_userId_idx" ON "loans"("userId");

-- CreateIndex
CREATE INDEX "loans_materialId_idx" ON "loans"("materialId");

-- CreateIndex
CREATE INDEX "loans_status_idx" ON "loans"("status");

-- CreateIndex
CREATE INDEX "solicitations_campusId_idx" ON "solicitations"("campusId");

-- CreateIndex
CREATE INDEX "solicitations_status_idx" ON "solicitations"("status");

-- CreateIndex
CREATE INDEX "solicitations_requestingSector_idx" ON "solicitations"("requestingSector");

-- AddForeignKey
ALTER TABLE "loans" ADD CONSTRAINT "loans_materialId_fkey" FOREIGN KEY ("materialId") REFERENCES "materiais"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
