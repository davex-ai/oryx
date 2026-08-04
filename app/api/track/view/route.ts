import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Profile from "@/models/Profile";

export async function POST(req: NextRequest) {
  const { username } = await req.json();
  if (!username) {
    return NextResponse.json({ error: "Missing username" }, { status: 400 });
  }

  await connectDB();
  await Profile.updateOne(
    { username: username.toLowerCase() },
    { $inc: { pageViewCount: 1 } }
  );

  return NextResponse.json({ ok: true });
}
