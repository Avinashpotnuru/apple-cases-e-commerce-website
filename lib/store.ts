"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "@/types/product";
export type CartItem = { product: Product; model: string; color: string; quantity: number };
type Store = {
  items: CartItem[];
  wishlist: Product[];
  add: (item: CartItem) => void;
  remove: (id: string, model: string, color: string) => void;
  setQuantity: (id: string, model: string, color: string, quantity: number) => void;
  toggleWishlist: (product: Product) => void;
  clear: () => void;
};
export const useCartStore = create<Store>()(
  persist(
    (set) => ({
      items: [],
      wishlist: [],
      add: (item) =>
        set((s) => {
          const match = s.items.find(
            (x) => x.product.id === item.product.id && x.model === item.model && x.color === item.color,
          );
          return {
            items: match
              ? s.items.map((x) => (x === match ? { ...x, quantity: x.quantity + item.quantity } : x))
              : [...s.items, item],
          };
        }),
      remove: (id, model, color) =>
        set((s) => ({
          items: s.items.filter((x) => !(x.product.id === id && x.model === model && x.color === color)),
        })),
      setQuantity: (id, model, color, quantity) =>
        set((s) => ({
          items: s.items
            .map((x) => (x.product.id === id && x.model === model && x.color === color ? { ...x, quantity } : x))
            .filter((x) => x.quantity > 0),
        })),
      toggleWishlist: (product) =>
        set((s) => ({
          wishlist: s.wishlist.some((x) => x.id === product.id)
            ? s.wishlist.filter((x) => x.id !== product.id)
            : [...s.wishlist, product],
        })),
      clear: () => set({ items: [] }),
    }),
    { name: "caseaura-store" },
  ),
);
