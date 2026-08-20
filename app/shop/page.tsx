import { getProducts } from "@/lib/api";
import { CatalogBrowser } from "@/components/catalog-browser";
// ISR: catalog changes periodically, so a cached page is preferable to SSR per visit.
export const dynamic = "force-dynamic";
export const metadata = { title: "Shop iPhone Cases", description: "Explore all CaseAura protective iPhone cases." };
export default async function Shop() {
  const products = await getProducts();
  return (
    <main className="page py-12">
      <p className="eyebrow">All cases</p>
      <h1 className="display mt-2 text-5xl">Pick your everyday.</h1>
      <CatalogBrowser products={products} />
    </main>
  );
}
