CREATE TYPE "TechnologyStatus" AS ENUM ('AVAILABLE', 'IN_USE', 'UNDER_MAINTENANCE', 'UNAVAILABLE');
CREATE TYPE "RequestPriority" AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'URGENT');
CREATE TYPE "RequestStatus" AS ENUM ('OPEN', 'UNDER_REVIEW', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED');

CREATE TABLE "assistive_technologies" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL DEFAULT 1,
    "availableQuantity" INTEGER NOT NULL DEFAULT 1,
    "status" "TechnologyStatus" NOT NULL DEFAULT 'AVAILABLE',
    "campusId" TEXT NOT NULL DEFAULT 'acopiara',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "assistive_technologies_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "requests" (
    "id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "priority" "RequestPriority" NOT NULL DEFAULT 'MEDIUM',
    "status" "RequestStatus" NOT NULL DEFAULT 'OPEN',
    "campusId" TEXT NOT NULL DEFAULT 'acopiara',
    "requesterId" TEXT,
    "technologyId" UUID,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "requests_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "follow_ups" (
    "id" UUID NOT NULL,
    "description" TEXT NOT NULL,
    "outcome" TEXT,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "responsibleId" TEXT,
    "status" TEXT NOT NULL DEFAULT 'RECORDED',
    "requestId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "follow_ups_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "assistive_technologies_campusId_idx" ON "assistive_technologies"("campusId");
CREATE INDEX "assistive_technologies_type_idx" ON "assistive_technologies"("type");
CREATE INDEX "assistive_technologies_status_idx" ON "assistive_technologies"("status");
CREATE INDEX "requests_campusId_idx" ON "requests"("campusId");
CREATE INDEX "requests_status_idx" ON "requests"("status");
CREATE INDEX "requests_priority_idx" ON "requests"("priority");
CREATE INDEX "requests_technologyId_idx" ON "requests"("technologyId");
CREATE INDEX "follow_ups_requestId_idx" ON "follow_ups"("requestId");
CREATE INDEX "follow_ups_date_idx" ON "follow_ups"("date");

ALTER TABLE "requests" ADD CONSTRAINT "requests_technologyId_fkey" FOREIGN KEY ("technologyId") REFERENCES "assistive_technologies"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "follow_ups" ADD CONSTRAINT "follow_ups_requestId_fkey" FOREIGN KEY ("requestId") REFERENCES "requests"("id") ON DELETE CASCADE ON UPDATE CASCADE;
