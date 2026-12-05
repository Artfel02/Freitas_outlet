"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ImageOff } from "lucide-react";

type ProductImage = {
  url: string;
  alt: string | null;
  color: string | null;
};

type ProductCardInteractiveProps = {
  slug: string;
  brand: string;
  name: string;
  isPreview: boolean;
  isNewRelease: boolean;
  images: ProductImage[];
  sizesByColor: Record<string, number>;
  index: number;
  eager: boolean;
  dark: boolean;
  children: ReactNode;
};

export function ProductCardInteractive({
  slug,
  brand,
  name,
  isPreview,
  isNewRelease,
  images,
  sizesByColor,
  index,
  eager,
  dark,
  children,
}: ProductCardInteractiveProps) {
  const colors = Array.from(new Set(images.flatMap((image) => (image.color ? [image.color] : []))));
  const [selectedColor, setSelectedColor] = useState(colors[0] ?? "");
  const image = images.find((candidate) => candidate.color === selectedColor) ?? images[0];
  const availableSizes = sizesByColor[selectedColor] ?? sizesByColor[""] ?? 0;

  return (
    <article className={`product-card${dark ? " product-card-dark" : ""}`}>
      <Link
        className="product-card-image"
        href={`/products/${slug}`}
        aria-label={`Ver ${brand} ${name}`}
      >
        {image ? (
          <Image
            src={image.url}
            alt={image.alt || `${brand} ${name}`}
            fill
            sizes="(max-width: 700px) 85vw, (max-width: 1100px) 44vw, 22vw"
            loading={eager ? "eager" : "lazy"}
            className="product-image"
            unoptimized
          />
        ) : (
          <div className="product-image-empty" aria-label="Imagem não cadastrada">
            <ImageOff size={23} strokeWidth={1.3} />
          </div>
        )}
        <span className="product-card-index">0{index + 1}</span>
        {isPreview ? (
          <span className="product-tag">EM BREVE</span>
        ) : (
          isNewRelease && <span className="product-tag">RECÉM-CHEGADO</span>
        )}
        <span className="product-card-arrow" aria-hidden="true">
          <ArrowUpRight size={17} />
        </span>
      </Link>
      {children}
      {colors.length > 1 && (
        <label className="product-color-picker">
          <span>Cor</span>
          <select
            aria-label={`Cor de ${name}`}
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
      <p className="product-size-note">{`${availableSizes} numerações · estoque ilimitado`}</p>
    </article>
  );
}
