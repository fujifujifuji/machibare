/*
  Warnings:

  - Made the column `name` on table `inquiries` required. This step will fail if there are existing NULL values in that column.
  - Made the column `email` on table `inquiries` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `inquiries` MODIFY `name` VARCHAR(50) NOT NULL,
    MODIFY `email` VARCHAR(254) NOT NULL;
