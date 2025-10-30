/*
  Warnings:

  - You are about to drop the column `createdAt` on the `customer` table. All the data in the column will be lost.
  - You are about to drop the column `imageUrl` on the `product` table. All the data in the column will be lost.
  - You are about to drop the column `sellerId` on the `product` table. All the data in the column will be lost.
  - You are about to drop the `seller` table. If the table is not empty, all the data it contains will be lost.
  - Made the column `customerId` on table `order` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `price` to the `OrderItem` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `order` DROP FOREIGN KEY `Order_customerId_fkey`;

-- DropForeignKey
ALTER TABLE `product` DROP FOREIGN KEY `Product_sellerId_fkey`;

-- DropIndex
DROP INDEX `Order_customerId_fkey` ON `order`;

-- DropIndex
DROP INDEX `Product_sellerId_fkey` ON `product`;

-- AlterTable
ALTER TABLE `customer` DROP COLUMN `createdAt`;

-- AlterTable
ALTER TABLE `order` MODIFY `customerId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `orderitem` ADD COLUMN `price` DOUBLE NOT NULL;

-- AlterTable
ALTER TABLE `product` DROP COLUMN `imageUrl`,
    DROP COLUMN `sellerId`;

-- DropTable
DROP TABLE `seller`;

-- AddForeignKey
ALTER TABLE `Order` ADD CONSTRAINT `Order_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `Customer`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
