import { NextRequest, NextResponse } from "next/server";
import { getAuthSDK } from "@/lib/auth";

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

    const user = await ctx.auth.signup(email, password);

    return NextResponse.json({
      message: "Account created. Check your email to verify before logging in.",
      user: { id: user.id, email: user.email },
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Signup failed" },
      { status: 400 }
    );
  }
}
