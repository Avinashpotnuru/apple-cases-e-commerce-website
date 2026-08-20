import { NextRequest, NextResponse } from "next/server";
import { clearAuthCookieHeaders, hashRefreshToken, REFRESH_COOKIE, revokeRefreshToken, verifyRefreshToken } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;
  if (refreshToken) {
    try {
      const payload = verifyRefreshToken(refreshToken);
      await revokeRefreshToken(payload.id, hashRefreshToken(refreshToken));
    } catch {
      // Ignore invalid tokens; the cookies are cleared regardless.
    }
  }
  const res = NextResponse.json({ ok: true });
  for (const cookie of clearAuthCookieHeaders()) res.headers.append("Set-Cookie", cookie);
  return res;
}