import { getProduct } from "@/lib/api";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product-detail";
import type { Metadata } from "next";
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await getProduct((await params).slug);
  return p ? { title: p.name, description: p.description, openGraph: { images: [p.image] } } : {};
}
// ISR: product details are cached, while updates reach visitors without a full redeploy.
export default async function Product({ params }: { params: Promise<{ slug: string }> }) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
