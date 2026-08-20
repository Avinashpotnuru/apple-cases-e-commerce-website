import { Product } from "@/types/product";
import type { AdminOrder } from "@/lib/orders";

const baseUrl = process.env.APP_URL ?? "http://localhost:3000";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    cache: "no-store",
  });
  if (res.status === 404) return null as T;
  if (!res.ok) throw new Error(`API request to ${path} failed with status ${res.status}`);
  return res.json() as Promise<T>;
}

export function getProducts(): Promise<Product[]> {
  return request<Product[]>("/api/products");
}

export function getProduct(slug: string): Promise<Product | null> {
  return request<Product | null>(`/api/products/${encodeURIComponent(slug)}`);
}

export function getProductsForCollection(slug: string): Promise<Product[]> {
  return request<Product[]>(`/api/products?collection=${encodeURIComponent(slug)}`);
}

export function getProductsForModel(model: string): Promise<Product[]> {
  return request<Product[]>(`/api/products?model=${encodeURIComponent(model)}`);
}

export function getModels(): Promise<string[]> {
  return request<string[]>("/api/models");
}

export function searchProducts(query: string): Promise<Product[]> {
  return request<Product[]>(`/api/products?search=${encodeURIComponent(query)}`);
}

export function getAdminOrders(): Promise<AdminOrder[]> {
  return request<AdminOrder[]>("/api/orders");
}