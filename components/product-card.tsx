"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ImageOff } from "lucide-react";
import { formatPrice } from "@/lib/format";
import type { StoreProduct } from "@/lib/products";

type ProductCardProps = {
  product: StoreProduct;
  index: number;
  dark?: boolean;
};

export function ProductCard({ product, index, dark = false }: ProductCardProps) {
  const colors = Array.from(
    new Set(product.images.flatMap((image) => (image.color ? [image.color] : []))),
  );
  const [selectedColor, setSelectedColor] = useState(colors[0] ?? "");
  const image =
    product.images.find((candidate) => candidate.color === selectedColor) ??
    product.images[0];
  const selectedColorSizes = product.sizes.filter(
    (size) => size.color === (selectedColor || null),
  );
  const availableSizes = selectedColorSizes.filter((size) => size.stock > 0);

  return (
    <article className={`product-card${dark ? " product-card-dark" : ""}`}>
      <Link
        className="product-card-image"
        href={`/products/${product.slug}`}
        aria-label={`Ver ${product.brand} ${product.name}`}
      >
        {image ? (
          <Image
            src={image.url}
            alt={image.alt || `${product.brand} ${product.name}`}
            fill
            sizes="(max-width: 700px) 85vw, (max-width: 1100px) 44vw, 22vw"
            loading={index < 4 ? "eager" : "lazy"}
            className="product-image"
            unoptimized
          />
        ) : (
          <div className="product-image-empty" aria-label="Imagem não cadastrada">
            <ImageOff size={23} strokeWidth={1.3} />
          </div>
        )}
        <span className="product-card-index">0{index + 1}</span>
        {product.isPreview ? (
          <span className="product-tag">EM BREVE</span>
        ) : (
          product.isNewRelease && <span className="product-tag">RECÉM-CHEGADO</span>
        )}
        <span className="product-card-arrow" aria-hidden="true">
          <ArrowUpRight size={17} />
        </span>
      </Link>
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
                <span className="product-old-price">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
              <span>{formatPrice(product.price)}</span>
            </>
          )}
        </div>
      </div>
      {colors.length > 1 && (
        <label className="product-color-picker">
          <span>Cor</span>
          <select
            aria-label={`Cor de ${product.name}`}
            value={selectedColor}
            onChange={(event) => setSelectedColor(event.target.value)}
          >
            {colors.map((color) => (
              <option key={color} value={color}>
                {color}
              </option>
            ))}
          </select>
        </label>
      )}
      <p className="product-size-note">
        {product.isPreview
          ? `Numerações ${Array.from(new Set(selectedColorSizes.map((size) => size.size))).join(", ")} · estoque em breve`
          : availableSizes.length
          ? `${availableSizes.length} numerações disponíveis`
          : "Em breve"}
      </p>
    </article>
  );
}
