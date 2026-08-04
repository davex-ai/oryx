import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Profile from "@/models/Profile";

export async function POST(req: NextRequest) {
  const { username, linkId } = await req.json();
  if (!username || !linkId) {
    return NextResponse.json({ error: "Missing data" }, { status: 400 });
  }

  await connectDB();
  await Profile.updateOne(
    { username: username.toLowerCase(), "links.id": linkId },
    { $inc: { "links.$.clickCount": 1 } }
  );

  return NextResponse.json({ ok: true });
}
