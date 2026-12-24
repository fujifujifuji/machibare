-- AlterTable
ALTER TABLE `posts` ADD COLUMN `partner_body_type` ENUM('SLIM', 'SLIGHTLY_SLIM', 'AVERAGE', 'GLAMOROUS', 'MUSCULAR', 'SLIGHTLY_CHUBBY', 'CHUBBY') NULL,
    ADD COLUMN `partner_drinking` ENUM('YES', 'SOMETIMES', 'NO') NULL,
    ADD COLUMN `partner_member_id` VARCHAR(50) NULL,
    ADD COLUMN `partner_occupation` VARCHAR(50) NULL,
    ADD COLUMN `partner_smoking` ENUM('YES', 'SOMETIMES', 'NO') NULL;
