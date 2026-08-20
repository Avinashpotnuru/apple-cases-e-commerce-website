import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getProducts } from "@/lib/catalog";
import { getAdminOrders } from "@/lib/orders";
import type { Order } from "@/lib/orders";
import { getDatabase } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

const checkoutSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  address: z.string().min(8),
  payment: z.enum(["cod", "card"]),
  items: z
    .array(
      z.object({ id: z.string(), model: z.string(), color: z.string(), quantity: z.number().int().min(1).max(10) }),
    )
    .min(1),
});

export async function GET() {
  return NextResponse.json(await getAdminOrders());
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success)
    return NextResponse.json({ ok: false, message: "Your order details are incomplete." }, { status: 400 });

  const products = await getProducts();
  const items = parsed.data.items.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    if (
      !product ||
      !product.models.includes(item.model) ||
      !product.colors.some((color) => color.name === item.color)
    ) {
      return null;
    }
    return { ...item, name: product.name, unitPrice: product.price };
  });
  if (items.some((item) => !item))
    return NextResponse.json({ ok: false, message: "We could not validate those products." }, { status: 400 });

  const validItems = items.filter((item): item is NonNullable<typeof item> => item !== null);
  const total = validItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  if (!total) return NextResponse.json({ ok: false, message: "We could not validate those products." }, { status: 400 });

  const orderId = `ORD-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${Math.floor(100 + Math.random() * 900)}`;
  const order: Order = {
    id: orderId,
    customer: { name: parsed.data.name, email: parsed.data.email, address: parsed.data.address },
    items: validItems,
    payment: parsed.data.payment,
    total,
    status: "Confirmed",
    createdAt: new Date(),
  };

  const db = await getDatabase();
  await db.collection<Order>("orders").insertOne(order);

  return NextResponse.json({ ok: true, orderId, total }, { status: 201 });
}