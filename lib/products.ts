import { getPrisma } from "@/lib/db/prisma";
import {
  getPublicCatalogDescription,
  getPublicCatalogProducts as groupPublicCatalog,
  PRODUCT_SIZES,
  PUBLIC_PRODUCT_SLUG_ALIASES,
} from "@/lib/public-catalog";

export type StoreProduct = {
  id: string;
  name: string;
  slug: string;
  brand: string;
  description: string;
  price: number;
  compareAtPrice: number | null;
  isFeatured: boolean;
  isNewRelease: boolean;
  isPreview: boolean;
  category: { name: string; slug: string };
  images: {
    id: string;
    url: string;
    alt: string | null;
    color: string | null;
    isPrimary: boolean;
  }[];
  sizes: { id: string; size: string; color: string | null; stock: number }[];
};

type ProductFilters = {
  category?: string;
  collection?: "featured" | "new";
  search?: string;
  gender?: "MEN" | "WOMEN" | "KIDS" | "UNISEX";
  limit?: number;
};

function toStoreProduct(product: Awaited<ReturnType<typeof queryProducts>>[number]): StoreProduct {
  return {
    ...product,
    price: product.price.toNumber(),
    compareAtPrice: product.compareAtPrice?.toNumber() ?? null,
    isPreview: false,
  };
}

function getPublicCatalogProducts(filters: ProductFilters = {}): StoreProduct[] {
  const search = filters.search?.trim().toLocaleLowerCase("pt-BR");

  return groupPublicCatalog().map((item, index) => ({
      id: `public-product-${item.slug}`,
      name: item.name,
      slug: item.slug,
      brand: item.brand,
      description: getPublicCatalogDescription(item),
      price: 0,
      compareAtPrice: null,
      isFeatured: index < 4,
      isNewRelease: false,
      isPreview: true,
      category: { name: "Tênis", slug: "tenis" },
      images: item.variants.flatMap((variant, variantIndex) =>
        variant.files.map((filename, fileIndex) => ({
          id: `public-image-${filename}`,
          url: `/${filename}`,
          alt: `${item.brand} ${item.name} - ${variant.color}`,
          color: variant.color,
          isPrimary: variantIndex === 0 && fileIndex === 0,
        })),
      ),
      sizes: item.variants.flatMap((variant) =>
        PRODUCT_SIZES.map((size) => ({
          id: `public-size-${item.slug}-${variant.color}-${size}`,
          size,
          color: variant.color,
          stock: 0,
        })),
      ),
    }))
    .filter((product) => {
      if (filters.collection === "featured" && !product.isFeatured) return false;
      if (filters.collection === "new" && !product.isNewRelease) return false;
      if (filters.category && product.category.slug !== filters.category) return false;
      if (filters.gender && filters.gender !== "UNISEX") return false;
      if (
        search &&
        !`${product.brand} ${product.name} ${product.description}`
          .toLocaleLowerCase("pt-BR")
          .includes(search)
      ) {
        return false;
      }
      return true;
    })
    .slice(0, filters.limit ?? 24);
}

async function queryProducts(filters: ProductFilters) {
  const prisma = getPrisma();
  const search = filters.search?.trim();

  return prisma.product.findMany({
    where: {
      isActive: true,
      ...(filters.collection === "featured" ? { isFeatured: true } : {}),
      ...(filters.collection === "new" ? { isNewRelease: true } : {}),
      ...(filters.category ? { category: { slug: filters.category } } : {}),
      ...(filters.gender ? { gender: filters.gender } : {}),
      ...(search
        ? {
            OR: [
              { name: { contains: search, mode: "insensitive" } },
              { brand: { contains: search, mode: "insensitive" } },
              { description: { contains: search, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    include: {
      category: { select: { name: true, slug: true } },
      images: {
        orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }],
      },
      sizes: {
        where: { stock: { gt: 0 } },
        orderBy: { size: "asc" },
      },
    },
    orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
    take: filters.limit ?? 24,
  });
}

export async function getProducts(filters: ProductFilters = {}): Promise<StoreProduct[]> {
  if (!process.env.DATABASE_URL) {
    return getPublicCatalogProducts(filters);
  }

  const prisma = getPrisma();
  const products = await queryProducts(filters);
  if (products.length) return products.map(toStoreProduct);

  const activeProductsCount = await prisma.product.count({
    where: { isActive: true },
  });
  return activeProductsCount ? [] : getPublicCatalogProducts(filters);
}

export async function getProductBySlug(slug: string): Promise<StoreProduct | null> {
  const canonicalSlug = PUBLIC_PRODUCT_SLUG_ALIASES[slug] ?? slug;

  if (!process.env.DATABASE_URL) {
    return (
      getPublicCatalogProducts().find((product) => product.slug === canonicalSlug) ??
      null
    );
  }

  const prisma = getPrisma();
  const product = await prisma.product.findFirst({
    where: { slug: canonicalSlug, isActive: true },
    include: {
      category: { select: { name: true, slug: true } },
      images: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] },
      sizes: { orderBy: { size: "asc" } },
    },
  });

  if (product) return toStoreProduct(product);

  const activeProductsCount = await prisma.product.count({
    where: { isActive: true },
  });
  return activeProductsCount
    ? null
    : getPublicCatalogProducts().find((item) => item.slug === canonicalSlug) ?? null;
}

export async function getCategories() {
  if (!process.env.DATABASE_URL) {
    return [{ id: "public-category-tenis", name: "Tênis", slug: "tenis" }];
  }

  return getPrisma().category.findMany({
    where: { isActive: true },
    select: { id: true, name: true, slug: true },
    orderBy: { name: "asc" },
  });
}

export async function getStorefrontData() {
  if (!process.env.DATABASE_URL) {
    return {
      configured: false,
      categories: await getCategories(),
      featured: await getProducts({ collection: "featured", limit: 4 }),
      newReleases: await getProducts({ collection: "new", limit: 2 }),
    };
  }

  const [categories, featured, newReleases] = await Promise.all([
    getCategories(),
    getProducts({ collection: "featured", limit: 4 }),
    getProducts({ collection: "new", limit: 2 }),
  ]);

  return { configured: true, categories, featured, newReleases };
}
