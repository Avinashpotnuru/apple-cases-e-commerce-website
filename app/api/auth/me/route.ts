import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE, findUserById, toUser, verifyAccessToken } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const token = request.cookies.get(ACCESS_COOKIE)?.value;
  if (!token) return NextResponse.json({ ok: false, message: "Not signed in." }, { status: 401 });

  let payload;
  try {
    payload = verifyAccessToken(token);
  } catch {
    return NextResponse.json({ ok: false, message: "Session expired." }, { status: 401 });
  }

  const user = await findUserById(payload.id);
  if (!user) return NextResponse.json({ ok: false, message: "Account not found." }, { status: 401 });

  return NextResponse.json({ ok: true, user: toUser(user) });
}