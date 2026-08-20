import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getDatabase } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

const contactSchema = z.object({ name: z.string().min(2), email: z.string().email(), message: z.string().min(10) });

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success)
    return NextResponse.json({ ok: false, message: "Please check the fields and try again." }, { status: 400 });

  const db = await getDatabase();
  await db.collection("contactMessages").insertOne({ ...parsed.data, createdAt: new Date(), resolved: false });

  return NextResponse.json({ ok: true, message: "Thanks. Our care team will reply within one business day." });
}