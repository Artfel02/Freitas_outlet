import { readdir } from "node:fs/promises";
import { resolve } from "node:path";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/client";
import {
  getPublicCatalogDescription,
  getPublicCatalogProducts,
  PRODUCT_SIZES,
  PUBLIC_CATALOG,
  PUBLIC_CATALOG_IGNORED_FILES,
  PUBLIC_CATALOG_RETIRED_PRODUCT_SLUGS,
  PUBLIC_PRODUCTS_IGNORED_FILES,
} from "../lib/public-catalog";

const connectionString =
  process.env.DATABASE_URL ??
  "postgresql://forme:forme_dev_only@localhost:5432/forme?schema=public";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

async function main() {
try {
  const category = await prisma.category.upsert({
    where: { slug: "feminino" },
    update: { name: "Feminino", isActive: true },
    create: {
      name: "Feminino",
      slug: "feminino",
      description: "Tênis femininos da Freitas Outlet.",
      isActive: true,
    },
  });

  const product = await prisma.product.upsert({
    where: { slug: "tenis-branco-detalhe-rosa" },
    update: {
      name: "Tênis Branco com detalhe rosa",
      brand: "Nike",
      description:
        "Tênis claro com detalhes rosados e cabedal texturizado. Modelo feminino, indicado para uso cotidiano.",
      gender: "WOMEN",
      categoryId: category.id,
    },
    create: {
      name: "Tênis Branco com detalhe rosa",
      slug: "tenis-branco-detalhe-rosa",
      brand: "Nike",
      description:
        "Tênis claro com detalhes rosados e cabedal texturizado. Modelo feminino, indicado para uso cotidiano.",
      price: 0,
      compareAtPrice: null,
      gender: "WOMEN",
      isFeatured: false,
      isNewRelease: false,
      isActive: false,
      categoryId: category.id,
    },
  });

  await prisma.productImage.upsert({
    where: { id: "seed-tenis-branco-detalhe-rosa" },
    update: {
      url: "/nike-air-max-branco-lilas-e-rosa-002.png",
      alt: "Tênis branco com detalhe rosa ao lado da caixa",
      sortOrder: 0,
      isPrimary: true,
    },
    create: {
      id: "seed-tenis-branco-detalhe-rosa",
      productId: product.id,
      url: "/nike-air-max-branco-lilas-e-rosa-002.png",
      alt: "Tênis branco com detalhe rosa ao lado da caixa",
      sortOrder: 0,
      isPrimary: true,
    },
  });

  const catalogCategory = await prisma.category.upsert({
    where: { slug: "tenis" },
    update: {
      name: "Tênis",
      description: "Tênis importados das fotos disponíveis no catálogo.",
      isActive: true,
    },
    create: {
      name: "Tênis",
      slug: "tenis",
      description: "Tênis importados das fotos disponíveis no catálogo.",
      isActive: true,
    },
  });

  const publicCatalog = PUBLIC_CATALOG;

  const publicImages = (await readdir(resolve(process.cwd(), "public")))
    .filter((filename) => /\.(jpe?g|png)$/i.test(filename))
    .sort();
  const publicProductImages = (
    await readdir(resolve(process.cwd(), "public", "products"))
  )
    .filter((filename) => /\.(jpe?g|png)$/i.test(filename))
    .sort();
  const groupedCatalog = getPublicCatalogProducts(publicCatalog);
  const catalogFiles = groupedCatalog.flatMap((item) =>
    item.variants.flatMap((variant) => variant.files),
  );
  const catalogImages = catalogFiles
    .filter((file) => file.directory === "public")
    .map((file) => file.filename)
    .sort();
  const catalogProductImages = catalogFiles
    .filter((file) => file.directory === "products")
    .map((file) => file.filename)
    .sort();
  const ignoredImages = new Set(PUBLIC_CATALOG_IGNORED_FILES);
  const ignoredProductImages = new Set(PUBLIC_PRODUCTS_IGNORED_FILES);
  const unregisteredImages = publicImages.filter(
    (filename) =>
      !catalogImages.includes(filename) && !ignoredImages.has(filename),
  );
  const unregisteredProductImages = publicProductImages.filter(
    (filename) =>
      !catalogProductImages.includes(filename) &&
      !catalogImages.includes(filename) &&
      !ignoredProductImages.has(filename),
  );
  const missingImages = catalogImages.filter(
    (filename) => !publicImages.includes(filename),
  );
  const missingIgnoredImages = PUBLIC_CATALOG_IGNORED_FILES.filter(
    (filename) => !publicImages.includes(filename),
  );
  const missingProductImages = catalogProductImages.filter(
    (filename) => !publicProductImages.includes(filename),
  );
  const missingIgnoredProductImages = PUBLIC_PRODUCTS_IGNORED_FILES.filter(
    (filename) => !publicProductImages.includes(filename),
  );

  if (
    unregisteredImages.length ||
    unregisteredProductImages.length ||
    missingImages.length ||
    missingIgnoredImages.length ||
    missingProductImages.length ||
    missingIgnoredProductImages.length
  ) {
    throw new Error(
      `A importação de fotos não corresponde à pasta public. ` +
        `Sem cadastro em public: ${unregisteredImages.join(", ")}. ` +
        `Sem cadastro em public/products: ${unregisteredProductImages.join(", ")}. ` +
        `Arquivos ausentes em public: ${missingImages.join(", ")}. ` +
        `Arquivos ignorados ausentes em public: ${missingIgnoredImages.join(", ")}. ` +
        `Arquivos ausentes em public/products: ${missingProductImages.join(", ")}. ` +
        `Arquivos ignorados ausentes em public/products: ${missingIgnoredProductImages.join(", ")}.`,
    );
  }

  const catalogSlugs = Array.from(
    new Set([
      ...groupedCatalog.flatMap((item) => item.legacySlugs),
      ...PUBLIC_CATALOG_RETIRED_PRODUCT_SLUGS,
    ]),
  );
  const existingCatalogProducts = await prisma.product.findMany({
    where: { slug: { in: catalogSlugs } },
    select: { id: true, slug: true, isActive: true, price: true },
  });
  const existingCatalogProductIds = existingCatalogProducts.map(
    (item) => item.id,
  );
  const cartItemCount = await prisma.cartItem.count({
    where: { productId: { in: existingCatalogProductIds } },
  });

  if (cartItemCount > 0) {
    throw new Error(
      "Não é possível reorganizar o catálogo enquanto houver itens desses produtos em sacolas.",
    );
  }

  const stockedSize = await prisma.productSize.findFirst({
    where: { productId: { in: existingCatalogProductIds }, stock: { gt: 0 } },
    select: { productId: true, size: true, color: true },
  });

  if (stockedSize) {
    throw new Error(
      `Não é possível reorganizar o catálogo: o produto ${stockedSize.productId} ` +
        `ainda tem estoque ${stockedSize.size} ${stockedSize.color ?? ""}.`,
    );
  }

  const configuredProduct = existingCatalogProducts.find(
    (item) => item.isActive || item.price.toNumber() > 0,
  );

  if (configuredProduct) {
    throw new Error(
      `Não é possível reorganizar o catálogo: ${configuredProduct.slug} ` +
        "está ativo ou possui preço configurado.",
    );
  }

  let importedImageCount = 0;

  for (const item of groupedCatalog) {
    const { slug, name } = item;
    const description = getPublicCatalogDescription(item);

    const importedProduct = await prisma.product.upsert({
      where: { slug },
      update: {
        name,
        brand: item.brand,
        description,
        gender: "UNISEX",
        categoryId: catalogCategory.id,
      },
      create: {
        name,
        slug,
        brand: item.brand,
        description,
        price: 0,
        gender: "UNISEX",
        isFeatured: false,
        isNewRelease: false,
        isActive: false,
        categoryId: catalogCategory.id,
      },
    });

    await prisma.productImage.deleteMany({
      where: {
        productId: importedProduct.id,
        id: { startsWith: "public-" },
      },
    });

    let sortOrder = 0;
    for (const variant of item.variants) {
      for (const file of variant.files) {
        const { filename, url } = file;
        const alt = `${item.brand} ${name} - ${variant.color}`;
        const imageData = {
          productId: importedProduct.id,
          url,
          alt,
          color: variant.color,
          sortOrder,
          isPrimary: sortOrder === 0,
        };
        const existingImage = await prisma.productImage.findFirst({ where: { url } });

        if (existingImage) {
          await prisma.productImage.update({
            where: { id: existingImage.id },
            data: imageData,
          });
        } else {
          const imageId = `public-${filename
            .replace(/\.[^.]+$/, "")
            .replace(/[^a-zA-Z0-9-]/g, "-")
            .toLowerCase()}`;

          await prisma.productImage.upsert({
            where: { id: imageId },
            update: imageData,
            create: { id: imageId, ...imageData },
          });
        }

        sortOrder += 1;
        importedImageCount += 1;
      }
    }

    await syncProductSizes(
      importedProduct.id,
      item.variants.map((variant) => variant.color),
    );

    const duplicateProducts = await prisma.product.findMany({
      where: {
        slug: {
          in: item.legacySlugs.filter((legacySlug) => legacySlug !== slug),
        },
      },
      select: { id: true },
    });

    for (const duplicate of duplicateProducts) {
      await prisma.productImage.updateMany({
        where: { productId: duplicate.id },
        data: { productId: importedProduct.id },
      });
      await prisma.productSize.deleteMany({
        where: { productId: duplicate.id },
      });
      await prisma.product.delete({ where: { id: duplicate.id } });
    }
  }

  const retiredProducts = await prisma.product.findMany({
    where: { slug: { in: PUBLIC_CATALOG_RETIRED_PRODUCT_SLUGS } },
    select: { id: true },
  });

  if (retiredProducts.length) {
    const retiredProductIds = retiredProducts.map((item) => item.id);
    await prisma.productImage.deleteMany({
      where: { productId: { in: retiredProductIds } },
    });
    await prisma.product.updateMany({
      where: { id: { in: retiredProductIds } },
      data: { isActive: false },
    });
  }

  console.log(
    `Catálogo importado: ${groupedCatalog.length} modelos e ${importedImageCount} fotos.`,
  );
} finally {
  await prisma.$disconnect();
}
}

async function syncProductSizes(productId: string, colors: string[]) {
  const outOfRangeSizes = await prisma.productSize.findMany({
    where: { productId, size: { notIn: [...PRODUCT_SIZES] } },
    select: {
      size: true,
      cartItems: { select: { id: true }, take: 1 },
    },
  });
  const sizesInCarts = outOfRangeSizes
    .filter((size) => size.cartItems.length > 0)
    .map((size) => size.size);

  if (sizesInCarts.length) {
    throw new Error(
      `Não é possível remover numerações fora de 38 a 43 do produto ${productId}: ` +
        `${sizesInCarts.join(", ")} ainda estão em sacolas.`,
    );
  }

  await prisma.productSize.deleteMany({
    where: { productId, size: { notIn: [...PRODUCT_SIZES] } },
  });

  const legacySizes = await prisma.productSize.findMany({
    where: { productId, color: null },
    select: {
      size: true,
      stock: true,
      cartItems: { select: { id: true }, take: 1 },
    },
  });
  const legacySizesInUse = legacySizes.filter(
    (size) => size.stock > 0 || size.cartItems.length > 0,
  );

  if (legacySizesInUse.length) {
    throw new Error(
      `O produto ${productId} ainda tem estoque ou itens na sacola sem cor vinculada. ` +
        "Distribua esses dados por cor antes de sincronizar o catálogo.",
    );
  }

  await prisma.productSize.deleteMany({ where: { productId, color: null } });

  for (const color of Array.from(new Set(colors))) {
    for (const size of PRODUCT_SIZES) {
      await prisma.productSize.upsert({
        where: { productId_size_color: { productId, size, color } },
        update: {},
        create: { productId, size, color, stock: 0 },
      });
    }
  }
}

void main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
