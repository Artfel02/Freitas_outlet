"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart-provider";

export function StoreHeader() {
  const { itemCount } = useCart();

  return (
    <header className="store-header store-header-simple">
      <Link className="wordmark" href="/products" aria-label="Freitas Outlet, produtos">
        FREITAS OUTLET<span className="wordmark-period">.</span>
      </Link>
      <nav className="main-nav" aria-label="Navegação principal">
        <Link href="/products">Produtos</Link>
      </nav>
      <div className="header-actions">
        <Link className="cart-link" href="/cart" aria-label={`Sacola com ${itemCount} itens`}>
          <ShoppingBag size={19} strokeWidth={1.5} />
          <span>Sacola</span>
          <span className="cart-count" aria-live="polite">
            {itemCount}
          </span>
        </Link>
      </div>
    </header>
  );
}
