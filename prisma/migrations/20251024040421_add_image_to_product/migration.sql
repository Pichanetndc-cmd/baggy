/*
  Warnings:

  - You are about to drop the column `createdAt` on the `product` table. All the data in the column will be lost.
  - You are about to alter the column `price` on the `product` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,2)` to `Double`.

*/
-- AlterTable
ALTER TABLE `product` DROP COLUMN `createdAt`,
    ADD COLUMN `imageUrl` VARCHAR(191) NULL,
    MODIFY `price` DOUBLE NOT NULL;
