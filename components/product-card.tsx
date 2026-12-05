import type { ReactNode } from "react";
import Link from "next/link";
import { ProductCardInteractive } from "@/components/product-card-interactive";
import { formatPrice } from "@/lib/format";
import type { StoreProduct } from "@/lib/products";

type ProductCardProps = {
  product: StoreProduct;
  index: number;
  eager?: boolean;
  dark?: boolean;
};

export function ProductCard({ product, index, eager = false, dark = false }: ProductCardProps) {
  const images = product.images.map(({ url, alt, color }) => ({ url, alt, color }));
  const sizesByColor = product.sizes.reduce<Record<string, number>>((counts, size) => {
    const color = size.color ?? "";
    counts[color] = (counts[color] ?? 0) + 1;
    return counts;
  }, {});

  const info: ReactNode = (
    <div className="product-card-info">
      <div>
        <p className="product-brand">{product.brand}</p>
        <Link className="product-name" href={`/products/${product.slug}`}>
          {product.name}
        </Link>
      </div>
      <div className="product-prices">
        {product.isPreview ? (
          <span>Preço em breve</span>
        ) : (
          <>
            {product.compareAtPrice !== null && (
              <span className="product-old-price">{formatPrice(product.compareAtPrice)}</span>
            )}
            <span>{formatPrice(product.price)}</span>
          </>
        )}
      </div>
    </div>
  );

  return (
    <ProductCardInteractive
      slug={product.slug}
      brand={product.brand}
      name={product.name}
      isPreview={product.isPreview}
      isNewRelease={product.isNewRelease}
      images={images}
      sizesByColor={sizesByColor}
      index={index}
      eager={eager}
      dark={dark}
    >
      {info}
    </ProductCardInteractive>
  );
}
