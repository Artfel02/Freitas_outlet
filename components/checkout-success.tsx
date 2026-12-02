"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { useCart } from "@/components/cart-provider";

export function CheckoutSuccess() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <main className="cart-page">
      <section className="cart-empty">
        <Check size={31} strokeWidth={1.2} />
        <p className="eyebrow">FREITAS OUTLET / PEDIDO RECEBIDO</p>
        <h1>Obrigado pela sua compra.</h1>
        <p>
          A Stripe está confirmando o pagamento. Se escolheu Pix, confira a
          confirmação na tela da Stripe.
        </p>
        <Link className="button button-dark" href="/products">
          Voltar aos produtos
        </Link>
      </section>
    </main>
  );
}
