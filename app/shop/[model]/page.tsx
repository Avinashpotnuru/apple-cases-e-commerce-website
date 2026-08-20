import { notFound } from "next/navigation";
import { getModels, getProductsForModel } from "@/lib/api";
import { ProductCard } from "@/components/product-card";
export const dynamic = "force-dynamic";
export default async function ModelShop({ params }: { params: Promise<{ model: string }> }) {
  const { model } = await params;
  const models = await getModels();
  const label = models.find((m) => m.toLowerCase().replaceAll(" ", "-") === model);
  if (!label) notFound();
  const products = await getProductsForModel(label);
  return (
    <main className="page py-12">
      <p className="eyebrow">Precision fit</p>
      <h1 className="display mt-2 text-5xl">{label} cases</h1>
      <p className="mt-4 max-w-xl text-stone-600">
        The right fit, considered from every angle. Every case below is compatible with {label}.
      </p>
      <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </main>
  );
}
