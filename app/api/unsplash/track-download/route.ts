import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/currentUser";

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { downloadLocation } = await req.json();
  const accessKey = process.env.UNSPLASH_ACCESS_KEY;

  if (!downloadLocation || !accessKey) {
    return NextResponse.json({ error: "Missing data" }, { status: 400 });
  }

  await fetch(downloadLocation, {
    headers: { Authorization: `Client-ID ${accessKey}` },
  });

  return NextResponse.json({ ok: true });
}
