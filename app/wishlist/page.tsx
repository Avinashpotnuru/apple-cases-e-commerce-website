"use client";
import { useCartStore } from "@/lib/store";
import { ProductCard } from "@/components/product-card";
import Link from "next/link";
export default function Wishlist() {
  const products = useCartStore((s) => s.wishlist);
  return (
    <main className="page py-12">
      <p className="eyebrow">Saved for later</p>
      <h1 className="display mt-2 text-5xl">Wishlist</h1>
      {products.length ? (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard product={p} key={p.id} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-3xl border border-dashed py-20 text-center">
          No saved cases yet.{" "}
          <Link className="font-bold underline" href="/shop">
            Explore the shop
          </Link>
        </div>
      )}
    </main>
  );
}
