import { notFound, redirect } from "next/navigation";
import { ProductDetailExperience } from "@/components/product-detail-experience";
import { getProductBySlug } from "@/lib/products";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: "Produto não encontrado | Freitas Outlet" };
  }

  return {
    title: `${product.brand} ${product.name} | Freitas Outlet`,
    description: product.description.slice(0, 160),
    openGraph: {
      title: `${product.brand} ${product.name}`,
      description: product.description.slice(0, 160),
      images: product.images[0] ? [product.images[0].url] : [],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  if (slug !== product.slug) redirect(`/products/${product.slug}`);

  return (
    <main className="product-detail-page">
      <ProductDetailExperience product={product} />
    </main>
  );
}
