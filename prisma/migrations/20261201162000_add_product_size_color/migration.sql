ALTER TABLE "ProductSize" ADD COLUMN "color" TEXT;

DROP INDEX "ProductSize_productId_size_key";

CREATE UNIQUE INDEX "ProductSize_productId_size_color_key"
ON "ProductSize"("productId", "size", "color");
