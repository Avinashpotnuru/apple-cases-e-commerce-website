import { NextRequest, NextResponse } from "next/server";
import {
  authCookieHeaders,
  findUserById,
  hashRefreshToken,
  hasRefreshToken,
  issueTokens,
  REFRESH_COOKIE,
  revokeRefreshToken,
  storeRefreshToken,
  toUser,
  verifyRefreshToken,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;
  if (!refreshToken) return NextResponse.json({ ok: false, message: "Not signed in." }, { status: 401 });

  let payload;
  try {
    payload = verifyRefreshToken(refreshToken);
  } catch {
    return NextResponse.json({ ok: false, message: "Session expired. Sign in again." }, { status: 401 });
  }

  const user = await findUserById(payload.id);
  const tokenHash = hashRefreshToken(refreshToken);
  if (!user || !(await hasRefreshToken(user.id, tokenHash)))
    return NextResponse.json({ ok: false, message: "Session expired. Sign in again." }, { status: 401 });

  await revokeRefreshToken(user.id, tokenHash);
  const tokens = issueTokens(user);
  await storeRefreshToken(user.id, hashRefreshToken(tokens.refreshToken));

  const res = NextResponse.json({ ok: true, user: toUser(user) });
  for (const cookie of authCookieHeaders(tokens)) res.headers.append("Set-Cookie", cookie);
  return res;
}