"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CreditCard, QrCode } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { formatPrice } from "@/lib/format";

export function PaymentView() {
  const { items, subtotal } = useCart();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!items.length) {
      setError("Sua sacola está vazia. Adicione um produto para continuar.");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, items: items.map(({ sizeId, quantity }) => ({ sizeId, quantity })) }),
      });
      const result = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !result.url) {
        setError(result.error ?? "Não foi possível iniciar o pagamento.");
        return;
      }
      window.location.assign(result.url);
    } catch {
      setError("Não foi possível conectar ao pagamento. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="payment-form-wrap">
      {!items.length && <p className="checkout-error" role="status">Sua sacola está vazia. <Link href="/products">Explore os tênis disponíveis.</Link></p>}
      <div className="payment-methods" aria-label="Formas de pagamento aceitas">
        <span><CreditCard size={16} /> Cartão</span><span><QrCode size={16} /> Pix</span>
      </div>
      <form className="payment-form" onSubmit={submit}>
        <label htmlFor="payment-email">E-mail para receber a confirmação</label>
        <input id="payment-email" autoComplete="email" type="email" required maxLength={254} placeholder="voce@email.com" value={email} onChange={(event) => setEmail(event.target.value)} />
        <button className="button button-dark" type="submit" disabled={loading || !items.length}>
          {loading ? "Preparando pagamento..." : <>Continuar para pagar <ArrowRight size={16} /></>}
        </button>
        {error && <p className="checkout-error" role="alert">{error}</p>}
      </form>
      <div className="payment-total"><span>{items.reduce((sum, item) => sum + item.quantity, 0)} {items.reduce((sum, item) => sum + item.quantity, 0) === 1 ? "item" : "itens"} na sacola</span><strong>{formatPrice(subtotal)}</strong></div>
      <p className="payment-shipping-note">Frete grátis. Endereço de entrega informado na próxima etapa.</p>
    </div>
  );
}
