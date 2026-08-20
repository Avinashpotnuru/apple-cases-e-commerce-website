"use client";
import Image from "next/image";
import Link from "next/link";
import { Heart, Minus, Plus, Trash2 } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
export function CartView() {
  const { items, remove, setQuantity, toggleWishlist } = useCartStore();
  const subtotal = items.reduce((n, x) => n + x.product.price * x.quantity, 0);
  if (!items.length)
    return (
      <div className="rounded-[2rem] border border-dashed py-20 text-center">
        <h2 className="display text-3xl">Your cart is empty.</h2>
        <p className="mt-2 text-sm text-stone-500">Find a case that feels like you.</p>
        <Link href="/shop">
          <Button className="mt-6">Shop cases</Button>
        </Link>
      </div>
    );
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
      <div className="divide-y">
        {items.map((x) => (
          <div className="flex gap-4 py-5" key={`${x.product.id}-${x.model}-${x.color}`}>
            <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-2xl">
              <Image src={x.product.image} alt={x.product.name} fill className="object-cover" />
            </div>
            <div className="flex flex-1 flex-col">
              <div className="flex justify-between">
                <div>
                  <p className="font-bold">{x.product.name}</p>
                  <p className="mt-1 text-xs text-stone-500">
                    {x.model} · {x.color}
                  </p>
                </div>
                <b>{formatPrice(x.product.price * x.quantity)}</b>
              </div>
              <div className="mt-auto flex items-center justify-between">
                <div className="flex items-center rounded-full border">
                  <button className="p-2" onClick={() => setQuantity(x.product.id, x.model, x.color, x.quantity - 1)}>
                    <Minus size={14} />
                  </button>
                  <span className="w-6 text-center text-xs font-bold">{x.quantity}</span>
                  <button className="p-2" onClick={() => setQuantity(x.product.id, x.model, x.color, x.quantity + 1)}>
                    <Plus size={14} />
                  </button>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => toggleWishlist(x.product)} aria-label="Move to wishlist">
                    <Heart size={17} />
                  </button>
                  <button onClick={() => remove(x.product.id, x.model, x.color)} aria-label="Remove">
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <aside className="h-fit rounded-[2rem] bg-white p-6">
        <h2 className="display text-2xl">Order summary</h2>
        <div className="mt-6 space-y-3 border-b pb-5 text-sm">
          <p className="flex justify-between">
            <span>Subtotal</span>
            <b>{formatPrice(subtotal)}</b>
          </p>
          <p className="flex justify-between">
            <span>Shipping</span>
            <span className="text-[#477a32]">Free</span>
          </p>
        </div>
        <p className="mt-5 flex justify-between text-lg font-bold">
          <span>Total</span>
          <span>{formatPrice(subtotal)}</span>
        </p>
        <Link href="/checkout">
          <Button className="mt-6 w-full">Secure checkout</Button>
        </Link>
      </aside>
    </div>
  );
}
