"use client";
import Image from "next/image";
import { Heart, Minus, Plus, Star, Truck } from "lucide-react";
import { Product } from "@/types/product";
import { formatPrice } from "@/lib/utils";
import { useState } from "react";
import { useCartStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
export function ProductDetail({ product }: { product: Product }) {
  const [model, setModel] = useState(product.models[0]);
  const [color, setColor] = useState(product.colors[0].name);
  const [quantity, setQuantity] = useState(1);
  const [image, setImage] = useState(product.images[0]);
  const add = useCartStore((s) => s.add);
  const saved = useCartStore((s) => s.wishlist.some((x) => x.id === product.id));
  const toggle = useCartStore((s) => s.toggleWishlist);
  return (
    <main className="page py-8 md:py-12">
      <div className="grid gap-9 lg:grid-cols-[1.08fr_.92fr]">
        <div className="grid gap-3">
          <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-stone-200">
            <Image
              src={image}
              alt={product.name}
              fill
              priority
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 55vw"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((i) => (
                <button
                  onClick={() => setImage(i)}
                  className="relative h-20 w-20 overflow-hidden rounded-xl border-2 border-transparent focus:border-[#15211d]"
                  key={i}
                >
                  <Image src={i} alt="Product view" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="lg:pl-8">
          <p className="eyebrow">{product.collection}</p>
          <div className="mt-2 flex items-start justify-between">
            <h1 className="display text-5xl">{product.name}</h1>
            <button onClick={() => toggle(product)} aria-label="Toggle wishlist" className="rounded-full border p-3">
              <Heart size={20} fill={saved ? "#ff7558" : "none"} className={saved ? "text-[#ff7558]" : ""} />
            </button>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm">
            <Star size={15} fill="#ff7558" className="text-[#ff7558]" />
            <b>{product.rating}</b>
            <span className="text-stone-500">{product.reviewCount} reviews</span>
          </div>
          <p className="mt-5 max-w-md leading-7 text-stone-600">{product.description}</p>
          <div className="mt-7 flex items-baseline gap-3">
            <b className="text-2xl">{formatPrice(product.price)}</b>
            <s className="text-stone-400">{formatPrice(product.originalPrice)}</s>
            <span className="rounded-full bg-[#d8fa63] px-2 py-1 text-[10px] font-bold">
              {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
            </span>
          </div>
          <div className="mt-8">
            <label className="text-sm font-bold">iPhone model</label>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.models.map((m) => (
                <button
                  key={m}
                  onClick={() => setModel(m)}
                  className={`rounded-full border px-3 py-2 text-xs font-semibold ${model === m ? "border-[#15211d] bg-[#15211d] text-white" : ""}`}
                >
                  {m.replace("iPhone ", "")}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-7">
            <label className="text-sm font-bold">
              Color: <span className="font-normal text-stone-500">{color}</span>
            </label>
            <div className="mt-3 flex gap-3">
              {product.colors.map((c) => (
                <button
                  aria-label={c.name}
                  title={c.name}
                  key={c.name}
                  onClick={() => setColor(c.name)}
                  style={{ backgroundColor: c.hex }}
                  className={`h-9 w-9 rounded-full ring-offset-2 ${color === c.name ? "ring-2 ring-[#15211d]" : ""}`}
                />
              ))}
            </div>
          </div>
          <div className="mt-7 flex gap-3">
            <div className="flex items-center rounded-full border">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3"
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>
              <span className="w-7 text-center text-sm font-bold">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="p-3" aria-label="Increase quantity">
                <Plus size={16} />
              </button>
            </div>
            <Button className="flex-1" onClick={() => add({ product, model, color, quantity })}>
              Add to cart · {formatPrice(product.price * quantity)}
            </Button>
          </div>
          <div className="mt-8 border-t pt-6">
            <p className="text-sm font-bold">Why you’ll love it</p>
            <ul className="mt-3 space-y-2 text-sm text-stone-600">
              {product.features.map((f) => (
                <li className="flex gap-2" key={f}>
                  <Truck size={16} className="shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
