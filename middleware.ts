import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const hasAccessToken = req.cookies.has("access_token");
  const hasRefreshToken = req.cookies.has("refresh_token");

  if (!hasAccessToken && !hasRefreshToken) {
    const loginUrl = new URL("/login", req.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
