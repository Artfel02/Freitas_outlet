import Link from "next/link";
import { unstable_cache } from "next/cache";
import { ProductCard } from "@/components/product-card";
import { getProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

const getCachedCatalogProducts = unstable_cache(
  () => getProducts({ limit: 49 }),
  ["public-catalog-products-v2"],
  { revalidate: 60 },
);

export const metadata = {
  title: "Tênis | Freitas Outlet",
  description: "Escolha seu modelo, cor e numeração na Freitas Outlet.",
};

export default async function ProductsPage() {
  const products = await getCachedCatalogProducts();
  const productsByBrand = new Map<string, typeof products>();

  for (const product of products) {
    const brandProducts = productsByBrand.get(product.brand) ?? [];
    brandProducts.push(product);
    productsByBrand.set(product.brand, brandProducts);
  }

  const brandGroups = Array.from(productsByBrand.entries()).sort(([brandA], [brandB]) =>
    brandA.localeCompare(brandB, "pt-BR"),
  );
  const firstVisibleProducts = new Set(
    brandGroups.flatMap(([, brandProducts]) => brandProducts).slice(0, 4).map((product) => product.id),
  );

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
          <div className="catalog-brand-groups">
            {brandGroups.map(([brand, brandProducts]) => (
              <section className="catalog-brand-group" key={brand} aria-labelledby={`brand-${brand}`}>
                <header className="catalog-brand-heading">
                  <h2 id={`brand-${brand}`}>{brand}</h2>
                  <span>{brandProducts.length} {brandProducts.length === 1 ? "modelo" : "modelos"}</span>
                </header>
                <div className="product-grid catalog-product-grid">
                  {brandProducts.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={index}
                      eager={firstVisibleProducts.has(product.id)}
                    />
                  ))}
                </div>
              </section>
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
