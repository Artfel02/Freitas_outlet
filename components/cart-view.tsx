"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { formatPrice } from "@/lib/format";

export function CartView() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();
  if (!items.length) {
    return (
      <div className="cart-empty">
        <ShoppingBag size={31} strokeWidth={1.2} />
        <p className="eyebrow">SACOLA / VAZIA</p>
        <h1>Todo caminho começa com um passo.</h1>
        <p>Encontre o par que vai acompanhar o seu.</p>
        <Link className="button button-dark" href="/products">
          Explorar a coleção
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-layout">
      <section className="cart-lines" aria-label="Itens na sacola">
        {items.map((item) => (
          <article className="cart-line" key={item.key}>
            <Link className="cart-line-image" href={`/products/${item.slug}`}>
              {item.imageUrl ? (
                <Image
                  src={item.imageUrl}
                  alt={`${item.brand} ${item.name}`}
                  fill
                  sizes="120px"
                  unoptimized
                />
              ) : (
                <ShoppingBag size={22} strokeWidth={1.2} />
              )}
            </Link>
            <div className="cart-line-details">
              <span className="product-brand">{item.brand}</span>
              <Link className="product-name" href={`/products/${item.slug}`}>
                {item.name}
              </Link>
              <span className="cart-line-size">Tamanho {item.size} · BR</span>
              {item.color && (
                <span className="cart-line-color">Cor: {item.color}</span>
              )}
              <div className="cart-quantity">
                <button
                  type="button"
                  aria-label={`Diminuir quantidade de ${item.name}`}
                  disabled={item.quantity <= 1}
                  onClick={() => updateQuantity(item.key, item.quantity - 1)}
                >
                  <Minus size={13} />
                </button>
                <span aria-live="polite">{item.quantity}</span>
                <button
                  type="button"
                  aria-label={`Aumentar quantidade de ${item.name}`}
                  onClick={() => updateQuantity(item.key, item.quantity + 1)}
                >
                  <Plus size={13} />
                </button>
              </div>
            </div>
            <div className="cart-line-end">
              <span>{formatPrice(item.price * item.quantity)}</span>
              <button
                className="cart-remove"
                type="button"
                aria-label={`Remover ${item.name} da sacola`}
                onClick={() => removeItem(item.key)}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </article>
        ))}
        <Link className="text-link cart-continue" href="/products">
          Continuar explorando
        </Link>
      </section>

      <aside className="cart-summary">
        <p className="eyebrow">RESUMO DO PEDIDO</p>
        <div className="cart-summary-row">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="cart-summary-row">
          <span>Entrega</span>
          <span>Grátis</span>
        </div>
        <div className="cart-summary-total">
          <span>Total</span>
          <strong>{formatPrice(subtotal)}</strong>
        </div>
        <Link className="button button-dark cart-payment-link" href="/checkout">
          Ir para pagamento
        </Link>
        <p className="cart-checkout-note">
          Pagamento seguro com cartão ou Pix. Endereço de entrega coletado pela
          Stripe; frete grátis.
        </p>
      </aside>
    </div>
  );
}
