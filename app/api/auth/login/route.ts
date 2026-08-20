import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  authCookieHeaders,
  findUserByIdentifier,
  hashRefreshToken,
  issueTokens,
  storeRefreshToken,
  toUser,
  verifyPassword,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

const loginSchema = z.object({
  identifier: z.string().min(1),
  password: z.string().min(1),
});

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, message: "Enter your email or username and password." }, { status: 400 });

  const user = await findUserByIdentifier(parsed.data.identifier);
  if (!user || !(await verifyPassword(parsed.data.password, user.passwordHash)))
    return NextResponse.json({ ok: false, message: "Invalid credentials." }, { status: 401 });

  const tokens = issueTokens(user);
  await storeRefreshToken(user.id, hashRefreshToken(tokens.refreshToken));

  const res = NextResponse.json({ ok: true, user: toUser(user) });
  for (const cookie of authCookieHeaders(tokens)) res.headers.append("Set-Cookie", cookie);
  return res;
}