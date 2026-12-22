-- AlterTable
ALTER TABLE `apps` ADD COLUMN `company` VARCHAR(100) NULL,
    ADD COLUMN `description` TEXT NULL,
    ADD COLUMN `official_url` VARCHAR(255) NULL;
