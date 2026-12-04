import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, LockKeyhole, PackageCheck } from "lucide-react";
import { PaymentView } from "@/components/payment-view";
import { PaymentVisual } from "@/components/payment-visual";

export const metadata: Metadata = {
  title: "Pagamento | Freitas",
  description: "Finalize seu pedido com pagamento seguro.",
};

export default function CheckoutPage() {
  return (
    <main className="page-shell payment-page">
      <div className="payment-topline">
        <Link href="/cart" className="payment-back"><ArrowLeft size={15} /> Voltar à sacola</Link>
        <span><LockKeyhole size={13} /> PAGAMENTO SEGURO</span>
      </div>
      <div className="payment-layout">
        <section className="payment-main">
          <p className="eyebrow">FREITAS / FINALIZAÇÃO</p>
          <h1>Seu próximo passo começa aqui.</h1>
          <p className="payment-intro">Informe seu e-mail para acompanhar o pedido. O pagamento é concluído com segurança pela Stripe.</p>
          <PaymentView />
          <div className="payment-assurance"><LockKeyhole size={16} /><span>Seus dados de pagamento são processados com segurança pela Stripe.</span></div>
        </section>
        <aside className="payment-visual" aria-label="Tênis em visualização tridimensional">
          <div className="payment-orbit payment-orbit-one" />
          <div className="payment-orbit payment-orbit-two" />
          <PaymentVisual />
          <div className="payment-visual-caption"><PackageCheck size={15} /><span>ESTOQUE ILIMITADO</span></div>
          <span className="payment-visual-index">F / 01</span>
        </aside>
      </div>
    </main>
  );
}
