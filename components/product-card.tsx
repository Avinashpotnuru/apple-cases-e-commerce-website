"use client";
import Image from "next/image";
import Link from "next/link";
import { Heart, Plus, Star } from "lucide-react";
import { Product } from "@/types/product";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/lib/store";
export function ProductCard({ product }: { product: Product }) {
  const add = useCartStore((s) => s.add);
  const wishlist = useCartStore((s) => s.wishlist.some((p) => p.id === product.id));
  const toggle = useCartStore((s) => s.toggleWishlist);
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);
  return (
    <article className="group relative">
      <div className="relative aspect-[.82] overflow-hidden rounded-[1.5rem] bg-stone-200">
        <Link href={`/product/${product.slug}`}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-[#d8fa63] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide">
            {product.badge}
          </span>
        )}
        <button
          onClick={() => toggle(product)}
          aria-label="Toggle wishlist"
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90"
        >
          <Heart size={17} fill={wishlist ? "#ff7558" : "none"} className={wishlist ? "text-[#ff7558]" : ""} />
        </button>
        <button
          onClick={() => add({ product, model: product.models[0], color: product.colors[0].name, quantity: 1 })}
          className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-[#15211d] text-white opacity-0 transition group-hover:opacity-100 focus:opacity-100"
          aria-label={`Add ${product.name} to cart`}
        >
          <Plus size={19} />
        </button>
      </div>
      <div className="pt-3">
        <div className="flex justify-between gap-2">
          <Link className="font-semibold" href={`/product/${product.slug}`}>
            {product.name}
          </Link>
          <span className="text-sm font-bold">{formatPrice(product.price)}</span>
        </div>
        <p className="mt-1 text-xs text-stone-500">{product.collection}</p>
        <div className="mt-2 flex items-center gap-1 text-xs">
          <Star size={12} fill="currentColor" className="text-[#ff7558]" />
          <span className="font-medium">{product.rating}</span>
          <span className="text-stone-500">({product.reviewCount})</span>
          <span className="ml-auto text-[10px] font-bold text-[#ff7558]">{discount}% OFF</span>
        </div>
      </div>
    </article>
  );
}
