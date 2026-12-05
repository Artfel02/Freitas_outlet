export default function ProductsLoading() {
  return (
    <main className="catalog-page catalog-page-simple" aria-busy="true" aria-label="Carregando produtos">
      <header className="catalog-page-heading">
        <p className="eyebrow">FREITAS OUTLET / PRODUTOS</p>
        <h1>
          Escolha seu par<span>.</span>
        </h1>
        <p>Carregando modelos disponíveis...</p>
      </header>

      <section className="catalog-loading-grid" aria-hidden="true">
        {Array.from({ length: 9 }, (_, index) => (
          <div className="catalog-loading-card" key={index}>
            <div className="catalog-loading-image" />
            <div className="catalog-loading-line catalog-loading-line-short" />
            <div className="catalog-loading-line" />
          </div>
        ))}
      </section>
    </main>
  );
}
