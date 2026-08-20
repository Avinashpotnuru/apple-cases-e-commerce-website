"use client";

import { SlidersHorizontal, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Product } from "@/types/product";
import { ProductCard } from "@/components/product-card";

type Sort = "popular" | "rating" | "low" | "high" | "discount";

const priceBands = [
  { label: "Under ₹1,400", min: 0, max: 1400 },
  { label: "₹1,400 - ₹1,600", min: 1400, max: 1600 },
  { label: "₹1,600 - ₹1,800", min: 1600, max: 1800 },
  { label: "Above ₹1,800", min: 1800, max: Infinity },
];

function discount(product: Product) {
  return Math.round((1 - product.price / product.originalPrice) * 100);
}

function FilterControls({
  collections,
  collection,
  setCollection,
  minimumRating,
  setMinimumRating,
  selectedPrices,
  togglePrice,
  minimumDiscount,
  setMinimumDiscount,
  reset,
}: {
  collections: string[];
  collection: string;
  setCollection: (value: string) => void;
  minimumRating: number;
  setMinimumRating: (value: number) => void;
  selectedPrices: number[];
  togglePrice: (index: number) => void;
  minimumDiscount: number;
  setMinimumDiscount: (value: number) => void;
  reset: () => void;
}) {
  return (
    <div className="space-y-7">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold">Filters</h2>
        <button onClick={reset} className="text-xs font-bold text-[#ff7558] underline underline-offset-2">
          Clear all
        </button>
      </div>
      <fieldset className="border-t pt-5">
        <legend className="text-xs font-bold uppercase tracking-wider">Collection</legend>
        <div className="mt-3 space-y-2.5">
          {["All", ...collections].map((value) => (
            <label className="flex cursor-pointer items-center gap-2.5 text-sm" key={value}>
              <input
                type="radio"
                name="collection"
                checked={collection === value}
                onChange={() => setCollection(value)}
                className="accent-[#15211d]"
              />
              {value}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="border-t pt-5">
        <legend className="text-xs font-bold uppercase tracking-wider">Customer rating</legend>
        <div className="mt-3 space-y-2.5">
          {[0, 4.5, 4.7, 4.8].map((value) => (
            <label className="flex cursor-pointer items-center gap-2.5 text-sm" key={value}>
              <input
                type="radio"
                name="rating"
                checked={minimumRating === value}
                onChange={() => setMinimumRating(value)}
                className="accent-[#15211d]"
              />
              {value === 0 ? "Any rating" : `${value} ★ & above`}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="border-t pt-5">
        <legend className="text-xs font-bold uppercase tracking-wider">Price</legend>
        <div className="mt-3 space-y-2.5">
          {priceBands.map((band, index) => (
            <label className="flex cursor-pointer items-center gap-2.5 text-sm" key={band.label}>
              <input
                type="checkbox"
                checked={selectedPrices.includes(index)}
                onChange={() => togglePrice(index)}
                className="accent-[#15211d]"
              />
              {band.label}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="border-t pt-5">
        <legend className="text-xs font-bold uppercase tracking-wider">Discount</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {[0, 15, 20].map((value) => (
            <button
              key={value}
              onClick={() => setMinimumDiscount(value)}
              className={`rounded-full border px-3 py-1.5 text-xs font-bold ${minimumDiscount === value ? "border-[#15211d] bg-[#15211d] text-white" : ""}`}
            >
              {value === 0 ? "Any" : `${value}%+ off`}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  );
}

export function CatalogBrowser({ products }: { products: Product[] }) {
  const collections = [...new Set(products.map((product) => product.collection))];
  const [query, setQuery] = useState("");
  const [collection, setCollection] = useState("All");
  const [minimumRating, setMinimumRating] = useState(0);
  const [selectedPrices, setSelectedPrices] = useState<number[]>([]);
  const [minimumDiscount, setMinimumDiscount] = useState(0);
  const [sort, setSort] = useState<Sort>("popular");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const reset = () => {
    setCollection("All");
    setMinimumRating(0);
    setSelectedPrices([]);
    setMinimumDiscount(0);
    setQuery("");
  };
  const togglePrice = (index: number) =>
    setSelectedPrices((current) =>
      current.includes(index) ? current.filter((value) => value !== index) : [...current, index],
    );
  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return products
      .filter((product) => collection === "All" || product.collection === collection)
      .filter((product) => product.rating >= minimumRating)
      .filter(
        (product) =>
          selectedPrices.length === 0 ||
          selectedPrices.some(
            (index) => product.price >= priceBands[index].min && product.price < priceBands[index].max,
          ),
      )
      .filter((product) => discount(product) >= minimumDiscount)
      .filter(
        (product) =>
          !normalizedQuery ||
          `${product.name} ${product.collection} ${product.description}`.toLowerCase().includes(normalizedQuery),
      )
      .sort((a, b) => {
        if (sort === "low") return a.price - b.price;
        if (sort === "high") return b.price - a.price;
        if (sort === "rating") return b.rating - a.rating;
        if (sort === "discount") return discount(b) - discount(a);
        return b.reviewCount - a.reviewCount;
      });
  }, [collection, minimumDiscount, minimumRating, products, query, selectedPrices, sort]);

  return (
    <div className="mt-8">
      <div className="flex flex-col gap-3 border-y py-4 sm:flex-row sm:items-center">
        <label className="flex min-w-0 flex-1 items-center gap-2 rounded-xl bg-stone-100 px-3 py-2.5">
          <Search size={17} className="text-stone-500" />
          <span className="sr-only">Search cases</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search cases"
            className="w-full bg-transparent text-sm outline-none"
          />
        </label>
        <div className="flex gap-2">
          <button
            onClick={() => setFiltersOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold lg:hidden"
          >
            <SlidersHorizontal size={16} /> Filters
          </button>
          <label className="flex items-center gap-2 rounded-xl border px-3 text-sm font-bold">
            Sort{" "}
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as Sort)}
              className="bg-transparent text-sm font-normal outline-none"
            >
              <option value="popular">Most popular</option>
              <option value="rating">Highest rated</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="discount">Best discount</option>
            </select>
          </label>
        </div>
      </div>
      <div className="mt-6 grid gap-8 lg:grid-cols-[230px_1fr]">
        <aside className="hidden h-fit rounded-2xl border bg-white p-5 lg:block">
          <FilterControls
            {...{
              collections,
              collection,
              setCollection,
              minimumRating,
              setMinimumRating,
              selectedPrices,
              togglePrice,
              minimumDiscount,
              setMinimumDiscount,
              reset,
            }}
          />
        </aside>
        <div>
          <p className="text-sm text-stone-500">
            <b className="text-[#15211d]">{filteredProducts.length}</b> cases found
          </p>
          {filteredProducts.length ? (
            <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-3xl border border-dashed py-20 text-center">
              <p className="display text-2xl">No cases match that filter.</p>
              <button onClick={reset} className="mt-3 text-sm font-bold underline">
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
      {filtersOpen && (
        <div className="fixed inset-0 z-[60] bg-[#15211d]/30 lg:hidden">
          <div className="ml-auto h-full w-full max-w-sm overflow-auto bg-[#f8f6ef] p-6 shadow-2xl">
            <div className="mb-7 flex items-center justify-between">
              <p className="text-lg font-bold">Filters</p>
              <button
                onClick={() => setFiltersOpen(false)}
                aria-label="Close filters"
                className="rounded-full border p-2"
              >
                <X size={18} />
              </button>
            </div>
            <FilterControls
              {...{
                collections,
                collection,
                setCollection,
                minimumRating,
                setMinimumRating,
                selectedPrices,
                togglePrice,
                minimumDiscount,
                setMinimumDiscount,
                reset,
              }}
            />
            <button
              onClick={() => setFiltersOpen(false)}
              className="mt-8 w-full rounded-full bg-[#15211d] py-3 text-sm font-bold text-white"
            >
              Show {filteredProducts.length} results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
