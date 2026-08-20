import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getProduct } from "@/lib/catalog";
import { getAuthUser } from "@/lib/auth";
import { getDatabase } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

const updateSchema = z.object({
  price: z.number().positive(),
  originalPrice: z.number().positive().optional(),
});

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return NextResponse.json(null, { status: 404 });
  return NextResponse.json(product);
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const auth = await getAuthUser();
  if (!auth || auth.role !== "admin")
    return NextResponse.json({ ok: false, message: "Admins only." }, { status: 403 });

  const { slug } = await params;
  const existing = await getProduct(slug);
  if (!existing) return NextResponse.json(null, { status: 404 });

  const body = await request.json().catch(() => null);
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success)
    return NextResponse.json({ ok: false, message: "Invalid price. Use a positive number." }, { status: 400 });

  const db = await getDatabase();
  await db
    .collection("products")
    .updateOne(
      { slug },
      { $set: { price: parsed.data.price, originalPrice: parsed.data.originalPrice ?? existing.originalPrice } },
    );

  return NextResponse.json({ ok: true, product: await getProduct(slug) });
}