import { products } from "@/lib/products";
import JsonLd from "@/components/JsonLd";
import ProductDetailClient from "@/components/ProductDetailClient";
import { productData } from "@/lib/seo";
import { notFound } from "next/navigation";
import type { Metadata, ResolvingMetadata } from "next";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};
  const title = `${product.name} — Dhurta Products`;
  // A page's openGraph replaces the layout's whole, so the shared image is carried over.
  const { openGraph } = await parent;
  return {
    title,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}/` },
    openGraph: {
      title,
      description: product.description,
      url: `/products/${product.slug}/`,
      siteName: "Dhurta Products",
      type: "website",
      images: openGraph?.images,
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();
  return (
    <>
      <JsonLd data={productData(product)} />
      <ProductDetailClient product={product} />
    </>
  );
}
