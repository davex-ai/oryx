import { NextRequest, NextResponse } from "next/server";
import { getAuthSDK } from "@/lib/auth";
import { setAuthCookies } from "@/lib/cookies";
import { ensureProfile } from "@/lib/ensureProfile";
import jwt from "jsonwebtoken";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    const sdk = await getAuthSDK();
    const ctx = sdk.createContext(req as any);

    const { accessToken, refreshToken } = await ctx.auth.login(email, password);
    await setAuthCookies(accessToken, refreshToken);

    const decoded = jwt.decode(accessToken) as { sub: string; email: string } | null;
    if (decoded?.sub) {
      await ensureProfile(decoded.sub, decoded.email || email);
    }

    return NextResponse.json({ message: "Logged in" });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Login failed" },
      { status: 401 }
    );
  }
}
