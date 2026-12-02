import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { getProducts } from "@/lib/products";

export const metadata = {
  title: "Tênis | Freitas Outlet",
  description: "Escolha seu modelo, cor e numeração na Freitas Outlet.",
};

export default async function ProductsPage() {
  const products = await getProducts({ limit: 49 });

  return (
    <main className="catalog-page catalog-page-simple">
      <header className="catalog-page-heading">
        <p className="eyebrow">FREITAS OUTLET / PRODUTOS</p>
        <h1>
          Escolha seu par<span>.</span>
        </h1>
        <p>Selecione o modelo e a cor para ver as opções disponíveis.</p>
      </header>

      <section className="catalog-results" aria-label="Produtos">
        <div className="catalog-results-heading">
          <span>
            {products.length} {products.length === 1 ? "modelo" : "modelos"}
          </span>
          <Link href="/cart">Sacola</Link>
        </div>
        {products.length ? (
          <div className="product-grid catalog-product-grid">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="catalog-state catalog-empty">
            <h2>Nenhum produto disponível.</h2>
            <p>Os modelos aparecerão aqui quando houver produtos publicados.</p>
          </div>
        )}
      </section>
    </main>
  );
}
