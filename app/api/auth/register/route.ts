import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  authCookieHeaders,
  createUser,
  findUserByEmail,
  hashRefreshToken,
  issueTokens,
  storeRefreshToken,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
});

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = registerSchema.safeParse(body);
  if (!parsed.success)
    return NextResponse.json({ ok: false, message: "Check your details and try again." }, { status: 400 });

  if (await findUserByEmail(parsed.data.email))
    return NextResponse.json({ ok: false, message: "An account with that email already exists." }, { status: 409 });

  const user = await createUser(parsed.data);
  const tokens = issueTokens(user);
  await storeRefreshToken(user.id, hashRefreshToken(tokens.refreshToken));

  const res = NextResponse.json({ ok: true, user }, { status: 201 });
  for (const cookie of authCookieHeaders(tokens)) res.headers.append("Set-Cookie", cookie);
  return res;
}