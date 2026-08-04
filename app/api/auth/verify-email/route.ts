import { NextRequest, NextResponse } from "next/server";
import { getAuthSDK } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const { token } = await req.json();
    if (!token) {
      return NextResponse.json({ error: "Missing token" }, { status: 400 });
    }

    const sdk = await getAuthSDK();
    const ctx = sdk.createContext(req as any);

    await ctx.auth.verifyEmail(token);

    return NextResponse.json({ message: "Email verified. You can now log in." });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Verification failed" },
      { status: 400 }
    );
  }
}
