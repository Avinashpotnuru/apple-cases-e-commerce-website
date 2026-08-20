"use client";
import { useEffect, useState } from "react";
import { Product } from "@/types/product";
import { ProductCard } from "@/components/product-card";
// CSR + API: debounced search keeps the shell responsive without a navigation per keystroke.
export default function Search() {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<Product[]>([]);
  useEffect(() => {
    const t = setTimeout(() => {
      if (query.trim())
        fetch(`/api/search?q=${encodeURIComponent(query)}`)
          .then((r) => r.json())
          .then(setItems);
    }, 300);
    return () => clearTimeout(t);
  }, [query]);
  return (
    <main className="page py-12">
      <p className="eyebrow">Find your case</p>
      <h1 className="display mt-2 text-5xl">Search</h1>
      <input
        autoFocus
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Try ‘floral’ or ‘clear’"
        className="mt-8 w-full border-b-2 border-[#15211d] bg-transparent py-4 text-2xl outline-none"
      />
      {query && (
        <p className="mt-6 text-sm text-stone-500">
          {items.length} results for “{query}”
        </p>
      )}
      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 lg:grid-cols-4">
        {items.map((p) => (
          <ProductCard product={p} key={p.id} />
        ))}
      </div>
    </main>
  );
}
