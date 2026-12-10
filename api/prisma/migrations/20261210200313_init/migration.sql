-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('RESIDENT', 'WATER_OPERATOR', 'TECHNICIAN', 'COUNTY_COORDINATOR');

-- CreateEnum
CREATE TYPE "WaterPointType" AS ENUM ('BOREHOLE', 'WATER_KIOSK', 'COMMUNITY_TAP', 'PROTECTED_SPRING', 'WATER_TANK', 'OTHER');

-- CreateEnum
CREATE TYPE "WaterPointStatus" AS ENUM ('OPERATIONAL', 'UNDER_MAINTENANCE', 'NON_OPERATIONAL');

-- CreateEnum
CREATE TYPE "ReportCategory" AS ENUM ('PUMP_FAILURE', 'PIPE_LEAKAGE', 'NO_WATER', 'ELECTRICAL_FAILURE', 'CONTAMINATION_CONCERN', 'STRUCTURAL_DAMAGE', 'OTHER');

-- CreateEnum
CREATE TYPE "ReportSeverity" AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL');

-- CreateEnum
CREATE TYPE "ReportStatus" AS ENUM ('OPEN', 'ACKNOWLEDGED', 'ASSIGNED', 'IN_PROGRESS', 'RESOLVED', 'REJECTED');

-- CreateEnum
CREATE TYPE "AssignmentStatus" AS ENUM ('ASSIGNED', 'ACCEPTED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "phone" TEXT,
    "role" "UserRole" NOT NULL DEFAULT 'RESIDENT',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "communityId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Community" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "county" TEXT NOT NULL,
    "subCounty" TEXT,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Community_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WaterPoint" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "type" "WaterPointType" NOT NULL,
    "status" "WaterPointStatus" NOT NULL DEFAULT 'OPERATIONAL',
    "latitude" DECIMAL(9,6),
    "longitude" DECIMAL(9,6),
    "locationDescription" TEXT,
    "communityId" TEXT NOT NULL,
    "managerId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WaterPoint_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BreakdownReport" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "category" "ReportCategory" NOT NULL,
    "severity" "ReportSeverity" NOT NULL DEFAULT 'MEDIUM',
    "status" "ReportStatus" NOT NULL DEFAULT 'OPEN',
    "waterPointId" TEXT NOT NULL,
    "reportedById" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BreakdownReport_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MaintenanceAssignment" (
    "id" TEXT NOT NULL,
    "reportId" TEXT NOT NULL,
    "technicianId" TEXT NOT NULL,
    "assignedById" TEXT NOT NULL,
    "status" "AssignmentStatus" NOT NULL DEFAULT 'ASSIGNED',
    "assignedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completedAt" TIMESTAMP(3),

    CONSTRAINT "MaintenanceAssignment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MaintenanceUpdate" (
    "id" TEXT NOT NULL,
    "assignmentId" TEXT NOT NULL,
    "authorId" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "status" "AssignmentStatus",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MaintenanceUpdate_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WaterQualityTest" (
    "id" TEXT NOT NULL,
    "waterPointId" TEXT NOT NULL,
    "testedById" TEXT NOT NULL,
    "phLevel" DECIMAL(4,2),
    "turbidity" DECIMAL(7,2),
    "eColiDetected" BOOLEAN,
    "notes" TEXT,
    "testedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "WaterQualityTest_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "User_communityId_idx" ON "User"("communityId");

-- CreateIndex
CREATE INDEX "User_role_idx" ON "User"("role");

-- CreateIndex
CREATE INDEX "Community_county_idx" ON "Community"("county");

-- CreateIndex
CREATE UNIQUE INDEX "Community_name_county_key" ON "Community"("name", "county");

-- CreateIndex
CREATE INDEX "WaterPoint_communityId_idx" ON "WaterPoint"("communityId");

-- CreateIndex
CREATE INDEX "WaterPoint_status_idx" ON "WaterPoint"("status");

-- CreateIndex
CREATE INDEX "WaterPoint_managerId_idx" ON "WaterPoint"("managerId");

-- CreateIndex
CREATE INDEX "BreakdownReport_waterPointId_idx" ON "BreakdownReport"("waterPointId");

-- CreateIndex
CREATE INDEX "BreakdownReport_reportedById_idx" ON "BreakdownReport"("reportedById");

-- CreateIndex
CREATE INDEX "BreakdownReport_status_idx" ON "BreakdownReport"("status");

-- CreateIndex
CREATE INDEX "BreakdownReport_severity_idx" ON "BreakdownReport"("severity");

-- CreateIndex
CREATE INDEX "MaintenanceAssignment_reportId_idx" ON "MaintenanceAssignment"("reportId");

-- CreateIndex
CREATE INDEX "MaintenanceAssignment_technicianId_status_idx" ON "MaintenanceAssignment"("technicianId", "status");

-- CreateIndex
CREATE INDEX "MaintenanceUpdate_assignmentId_idx" ON "MaintenanceUpdate"("assignmentId");

-- CreateIndex
CREATE INDEX "MaintenanceUpdate_authorId_idx" ON "MaintenanceUpdate"("authorId");

-- CreateIndex
CREATE INDEX "WaterQualityTest_waterPointId_testedAt_idx" ON "WaterQualityTest"("waterPointId", "testedAt");

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_communityId_fkey" FOREIGN KEY ("communityId") REFERENCES "Community"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WaterPoint" ADD CONSTRAINT "WaterPoint_communityId_fkey" FOREIGN KEY ("communityId") REFERENCES "Community"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WaterPoint" ADD CONSTRAINT "WaterPoint_managerId_fkey" FOREIGN KEY ("managerId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BreakdownReport" ADD CONSTRAINT "BreakdownReport_waterPointId_fkey" FOREIGN KEY ("waterPointId") REFERENCES "WaterPoint"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BreakdownReport" ADD CONSTRAINT "BreakdownReport_reportedById_fkey" FOREIGN KEY ("reportedById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MaintenanceAssignment" ADD CONSTRAINT "MaintenanceAssignment_reportId_fkey" FOREIGN KEY ("reportId") REFERENCES "BreakdownReport"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MaintenanceAssignment" ADD CONSTRAINT "MaintenanceAssignment_technicianId_fkey" FOREIGN KEY ("technicianId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MaintenanceAssignment" ADD CONSTRAINT "MaintenanceAssignment_assignedById_fkey" FOREIGN KEY ("assignedById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MaintenanceUpdate" ADD CONSTRAINT "MaintenanceUpdate_assignmentId_fkey" FOREIGN KEY ("assignmentId") REFERENCES "MaintenanceAssignment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MaintenanceUpdate" ADD CONSTRAINT "MaintenanceUpdate_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WaterQualityTest" ADD CONSTRAINT "WaterQualityTest_waterPointId_fkey" FOREIGN KEY ("waterPointId") REFERENCES "WaterPoint"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WaterQualityTest" ADD CONSTRAINT "WaterQualityTest_testedById_fkey" FOREIGN KEY ("testedById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
