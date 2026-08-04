import { NextRequest, NextResponse } from "next/server";
import { getAuthSDK, TENANT_ID } from "@/lib/auth";
import { setAuthCookies } from "@/lib/cookies";
import { ensureProfile } from "@/lib/ensureProfile";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const appUrl = process.env.APP_URL || "http://localhost:3000";

  if (!code) {
    return NextResponse.redirect(`${appUrl}/login?error=missing_code`);
  }

  try {
    const sdk = await getAuthSDK();
    const result = await sdk.oauth.handleOAuthLogin("google", code, TENANT_ID);

    await setAuthCookies(result.accessToken, result.refreshToken);
    await ensureProfile(result.user.id, result.user.email);

    return NextResponse.redirect(`${appUrl}/dashboard`);
  } catch (err: any) {
    return NextResponse.redirect(
      `${appUrl}/login?error=${encodeURIComponent(err?.message || "oauth_failed")}`
    );
  }
}
