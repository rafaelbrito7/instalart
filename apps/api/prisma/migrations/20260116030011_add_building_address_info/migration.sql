/*
  Warnings:

  - You are about to drop the column `address` on the `Building` table. All the data in the column will be lost.
  - Added the required column `city` to the `Building` table without a default value. This is not possible if the table is not empty.
  - Added the required column `neighborhood` to the `Building` table without a default value. This is not possible if the table is not empty.
  - Added the required column `number` to the `Building` table without a default value. This is not possible if the table is not empty.
  - Added the required column `state` to the `Building` table without a default value. This is not possible if the table is not empty.
  - Added the required column `street` to the `Building` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Building" DROP COLUMN "address",
ADD COLUMN     "city" TEXT NOT NULL,
ADD COLUMN     "complement" TEXT,
ADD COLUMN     "neighborhood" TEXT NOT NULL,
ADD COLUMN     "number" TEXT NOT NULL,
ADD COLUMN     "state" TEXT NOT NULL,
ADD COLUMN     "street" TEXT NOT NULL;
