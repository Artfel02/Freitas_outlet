"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Clock3, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import type { StoreProduct } from "@/lib/products";

type ProductPurchasePanelProps = {
  product: StoreProduct;
  selectedColor: string | null;
  selectedImageUrl: string | null;
};

export function ProductPurchasePanel({
  product,
  selectedColor,
  selectedImageUrl,
}: ProductPurchasePanelProps) {
  const router = useRouter();
  const { addItem } = useCart();
  const selectedColorSizes = product.sizes.filter(
    (size) => size.color === selectedColor,
  );
  const availableSizes = selectedColorSizes.filter((size) => size.stock > 0);
  const [selectedSizeId, setSelectedSizeId] = useState("");
  const [message, setMessage] = useState("");

  function handleAdd() {
    const selected = availableSizes.find((size) => size.id === selectedSizeId);
    if (!selected) {
      setMessage("Selecione uma numeração disponível.");
      return;
    }

    const result = addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      imageUrl: selectedImageUrl,
      color: selectedColor,
      price: product.price,
      sizeId: selected.id,
      size: selected.size,
      stock: selected.stock,
    });

    if (!result.ok) {
      setMessage(result.message ?? "Não foi possível adicionar este item.");
      return;
    }

    setMessage("Adicionado à sacola.");
    return true;
  }

  function handleBuyNow() {
    if (handleAdd()) router.push("/cart");
  }

  return (
    <>
      <div className="size-picker">
        <div className="size-picker-heading">
          <span>NUMERAÇÃO</span>
          <span>BR · 38–43</span>
        </div>
        <div className="size-options">
          {selectedColorSizes.map((size) => (
            <button
              className={`size-option${selectedSizeId === size.id ? " size-option-selected" : ""}${size.stock <= 0 ? " size-option-unavailable" : ""}`}
              key={size.id}
              type="button"
              disabled={size.stock <= 0}
              aria-label={`Tamanho ${size.size}${size.stock <= 0 ? ", indisponível" : ""}`}
              aria-pressed={selectedSizeId === size.id}
              onClick={() => {
                setSelectedSizeId(size.id);
                setMessage("");
              }}
            >
              {size.size}
            </button>
          ))}
        </div>
        {product.isPreview && (
          <p className="size-picker-note">
            Numerações disponíveis após confirmação do estoque.
          </p>
        )}
      </div>

      <div
        className={`detail-availability${availableSizes.length ? " detail-availability-ready" : " detail-availability-pending"}`}
        role="status"
      >
        {availableSizes.length ? <Check size={16} /> : <Clock3 size={16} />}
        <span>
          {product.isPreview
            ? "Preço e estoque aguardam confirmação."
            : availableSizes.length
              ? "Estoque atualizado para as numerações disponíveis."
              : "Esta cor está sem estoque no momento."}
        </span>
      </div>

      {availableSizes.length > 0 && (
        <div className="purchase-actions">
          <button
            className="button button-dark purchase-button"
            type="button"
            onClick={handleAdd}
          >
            <ShoppingBag size={17} /> Adicionar à sacola <ArrowRight size={17} />
          </button>
          <button className="purchase-now" type="button" onClick={handleBuyNow}>
            Comprar agora
          </button>
        </div>
      )}
      <p className="purchase-feedback" role="status" aria-live="polite">
        {message}
      </p>
      <p className="detail-cart-note">
        Pagamento e entrega serão informados na etapa de finalização do pedido.
      </p>
    </>
  );
}
