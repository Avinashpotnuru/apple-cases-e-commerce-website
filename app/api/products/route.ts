import { NextRequest, NextResponse } from "next/server";
import { getProducts, getProductsForCollection, getProductsForModel, searchProducts } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const search = searchParams.get("search");
  const model = searchParams.get("model");
  const collection = searchParams.get("collection");

  if (search) return NextResponse.json(await searchProducts(search));
  if (model) return NextResponse.json(await getProductsForModel(model));
  if (collection) return NextResponse.json(await getProductsForCollection(collection));
  return NextResponse.json(await getProducts());
}