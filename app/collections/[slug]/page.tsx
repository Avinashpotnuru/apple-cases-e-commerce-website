import { getProductsForCollection } from "@/lib/api";
import { ProductCard } from "@/components/product-card";
export const dynamic = "force-dynamic";
export default async function Collection({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const title = slug.replaceAll("-", " ");
  const products = await getProductsForCollection(slug);
  return (
    <main className="page py-12">
      <p className="eyebrow">CaseAura collection</p>
      <h1 className="display mt-2 capitalize text-5xl">{title}</h1>
      <p className="mt-4 max-w-lg text-stone-600">
        Graphic cases with a personal edge, designed to turn an everyday object into your favorite accessory.
      </p>
      <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </main>
  );
}
