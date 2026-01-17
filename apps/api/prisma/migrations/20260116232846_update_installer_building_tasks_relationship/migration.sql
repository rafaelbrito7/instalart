/*
  Warnings:

  - Added the required column `installerId` to the `Building` table without a default value. This is not possible if the table is not empty.
  - Added the required column `buildingId` to the `Task` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Building" ADD COLUMN     "installerId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Task" ADD COLUMN     "buildingId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Task" ADD CONSTRAINT "Task_buildingId_fkey" FOREIGN KEY ("buildingId") REFERENCES "Building"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Building" ADD CONSTRAINT "Building_installerId_fkey" FOREIGN KEY ("installerId") REFERENCES "InstallerProfile"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
