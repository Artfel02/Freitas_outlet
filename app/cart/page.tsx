import { CartView } from "@/components/cart-view";

export const metadata = {
  title: "Sacola | Freitas Outlet",
};

export default function CartPage() {
  return (
    <main className="cart-page">
      <div className="cart-page-heading">
        <p className="eyebrow">FREITAS OUTLET / SUA ESCOLHA</p>
        <h1>Sacola<span>.</span></h1>
      </div>
      <CartView />
    </main>
  );
}
