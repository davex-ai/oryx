import { NextResponse } from "next/server";
import { getAuthSDK } from "@/lib/auth";

export async function GET() {
  const sdk = await getAuthSDK();
  const url = sdk.oauth.getAuthUrl("google");
  return NextResponse.redirect(url);
}
