"use client";

import Image from "next/image";
import { ImageOff } from "lucide-react";
import type { StoreProduct } from "@/lib/products";

type ProductDetailImageGalleryProps = {
  images: StoreProduct["images"];
  brand: string;
  name: string;
  selectedColor: string;
};

export function ProductDetailImageGallery({
  images,
  brand,
  name,
  selectedColor,
}: ProductDetailImageGalleryProps) {
  const image =
    images.find((candidate) => candidate.color === selectedColor) ?? images[0];

  return (
    <div className="product-detail-image">
      {image ? (
        <Image
          src={image.url}
          alt={image.alt || `${brand} ${name}`}
          fill
          priority
          sizes="(max-width: 850px) 100vw, 58vw"
          className="product-image"
          unoptimized
        />
      ) : (
        <div className="product-detail-no-image">
          <ImageOff size={30} strokeWidth={1.2} />
          <span>Imagem em preparação</span>
        </div>
      )}
      {selectedColor && (
        <span className="detail-image-color" aria-live="polite">
          {selectedColor}
        </span>
      )}
      <span className="detail-image-number">
        FREITAS OUTLET / {String(images.length).padStart(2, "0")}
      </span>
    </div>
  );
}
