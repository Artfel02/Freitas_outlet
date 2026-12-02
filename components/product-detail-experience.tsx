"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, Clock3 } from "lucide-react";
import { ProductDetailImageGallery } from "@/components/product-detail-image-gallery";
import { ProductPurchasePanel } from "@/components/product-purchase-panel";
import { formatPrice } from "@/lib/format";
import type { StoreProduct } from "@/lib/products";

export function ProductDetailExperience({ product }: { product: StoreProduct }) {
  const colors = Array.from(
    new Set(product.images.flatMap((image) => (image.color ? [image.color] : []))),
  );
  const [selectedColor, setSelectedColor] = useState(colors[0] ?? "");
  const selectedImage =
    product.images.find((image) => image.color === selectedColor) ?? product.images[0];

  return (
    <>
      <Link className="back-link" href="/products">
        <ArrowLeft size={16} /> Voltar à coleção
      </Link>
      <div className="product-detail-grid">
        <div className="product-detail-visual">
          <ProductDetailImageGallery
            images={product.images}
            brand={product.brand}
            name={product.name}
            selectedColor={selectedColor}
          />
          {colors.length > 0 && (
            <section className="detail-color-picker" aria-label="Cores do produto">
              <div className="detail-color-heading">
                <span>ESCOLHA A COR</span>
                <strong>{selectedColor}</strong>
              </div>
              <div className="detail-color-options">
                {colors.map((color) => {
                  const colorImage = product.images.find(
                    (image) => image.color === color,
                  );

                  return (
                    <button
                      className={`detail-color-option${selectedColor === color ? " detail-color-option-selected" : ""}`}
                      key={color}
                      type="button"
                      aria-label={`Selecionar cor ${color}`}
                      aria-pressed={selectedColor === color}
                      onClick={() => setSelectedColor(color)}
                    >
                      <span className="detail-color-thumbnail">
                        {colorImage && (
                          <Image
                            src={colorImage.url}
                            alt=""
                            fill
                            sizes="64px"
                            unoptimized
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        <section className="product-detail-info" aria-label="Detalhes do produto">
          <p className="eyebrow">
            {product.category.name} <span aria-hidden="true">/</span> {product.brand}
          </p>
          <div className="product-detail-title">
            <h1>{product.name}</h1>
            <span className={`detail-status${product.isPreview ? " detail-status-pending" : ""}`}>
              {product.isPreview ? (
                <>
                  <Clock3 size={13} /> Em breve
                </>
              ) : (
                <>
                  <Check size={13} /> Disponível
                </>
              )}
            </span>
          </div>
          <div className="detail-price-row">
            {product.isPreview ? (
              <span className="detail-price detail-price-pending">
                Preço em confirmação
              </span>
            ) : (
              <>
                <span className="detail-price">{formatPrice(product.price)}</span>
                {product.compareAtPrice !== null && (
                  <span className="detail-old-price">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                )}
              </>
            )}
          </div>
          <p className="detail-description">{product.description}</p>
          <ProductPurchasePanel
            key={selectedColor}
            product={product}
            selectedColor={selectedColor || null}
            selectedImageUrl={selectedImage?.url ?? null}
          />
        </section>
      </div>
    </>
  );
}
