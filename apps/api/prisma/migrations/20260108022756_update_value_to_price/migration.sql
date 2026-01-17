/*
  Warnings:

  - You are about to drop the column `value` on the `Task` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Task" DROP COLUMN "value",
ADD COLUMN     "price" DECIMAL(65,30);
