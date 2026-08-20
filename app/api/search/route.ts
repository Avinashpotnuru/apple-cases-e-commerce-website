import { searchProducts } from "@/lib/catalog";
import { NextRequest, NextResponse } from "next/server";
export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q")?.toLowerCase().trim() ?? "";
  return NextResponse.json(q ? await searchProducts(q) : []);
}
