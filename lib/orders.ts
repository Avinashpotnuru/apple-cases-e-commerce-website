import { getDatabase } from "@/lib/mongodb";

export type OrderStatus = "Confirmed" | "Packed" | "Shipped" | "Delivered";

export type Order = {
  id: string;
  customer: { name: string; email: string; address: string };
  items: { id: string; name: string; model: string; color: string; quantity: number; unitPrice: number }[];
  payment: "cod" | "card";
  total: number;
  status: OrderStatus;
  createdAt: Date;
};

export type AdminOrder = {
  id: string;
  customer: string;
  product: string;
  total: number;
  status: OrderStatus;
  placedAt: string;
};

export async function getAdminOrders(): Promise<AdminOrder[]> {
  const db = await getDatabase();
  const orders = await db
    .collection<Order>("orders")
    .find({}, { projection: { _id: 0 } })
    .sort({ createdAt: -1 })
    .toArray();
  return orders.map((order) => ({
    id: order.id,
    customer: order.customer.name,
    product: order.items.map((item) => `${item.name} · ${item.model}`).join(", "),
    total: order.total,
    status: order.status,
    placedAt: formatPlacedAt(order.createdAt),
  }));
}

function formatPlacedAt(date: Date) {
  const minutes = Math.max(1, Math.floor((Date.now() - new Date(date).getTime()) / 60_000));
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hr ago`;
  return `${Math.floor(hours / 24)} day ago`;
}
