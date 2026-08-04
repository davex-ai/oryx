import { NextRequest, NextResponse } from "next/server";
import { getAuthSDK } from "@/lib/auth";
import { getRefreshToken, setAuthCookies, clearAuthCookies } from "@/lib/cookies";

export async function POST(req: NextRequest) {
  try {
    const refreshToken = await getRefreshToken();
    if (!refreshToken) {
      return NextResponse.json({ error: "No refresh token" }, { status: 401 });
    }

    const sdk = await getAuthSDK();
    const ctx = sdk.createContext(req as any);

    const result = await ctx.auth.refresh(refreshToken);
    await setAuthCookies(result.accessToken, result.refreshToken);

    return NextResponse.json({ message: "Session refreshed" });
  } catch (err: any) {
    await clearAuthCookies();
    return NextResponse.json(
      { error: err?.message || "Invalid session" },
      { status: 401 }
    );
  }
}
