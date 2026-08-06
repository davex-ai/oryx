import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Profile from "@/models/Profile";
import { getCurrentUser } from "@/lib/currentUser";
import { backfillProfile } from "@/lib/backfillProfile";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  await connectDB();
  const profile = await Profile.findOne({ userId: user.id });
  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  await backfillProfile(profile);

  return NextResponse.json({ profile });
}

const EDITABLE_FIELDS = [
  "username",
  "displayName",
  "bio",
  "pfpUrl",
  "pfpShape",
  "pfpFrame",
  "themeId",
  "background",
  "stintId",
  "loadAnimationId",
  "buttonStyle",
  "links",
  "flagshipVideoUrl",
  "loadMusicUrl",
  "loadMusicVolume",
  "collage",
  "layout",
] as const;

export async function PATCH(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const body = await req.json();
  const updates: Record<string, unknown> = {};
  for (const field of EDITABLE_FIELDS) {
    if (field in body) updates[field] = body[field];
  }

  if (updates.links && Array.isArray(updates.links) && updates.links.length > 50) {
    return NextResponse.json({ error: "Too many links" }, { status: 400 });
  }

  if (
    updates.collage &&
    typeof updates.collage === "object" &&
    updates.collage !== null &&
    "images" in updates.collage &&
    Array.isArray((updates.collage as any).images) &&
    (updates.collage as any).images.length > 30
  ) {
    return NextResponse.json({ error: "Too many collage images" }, { status: 400 });
  }

  await connectDB();

  if (typeof updates.username === "string") {
    const clean = updates.username.toLowerCase().trim();
    if (!/^[a-z0-9_.]{3,30}$/.test(clean)) {
      return NextResponse.json(
        { error: "Username must be 3-30 chars: letters, numbers, _ or ." },
        { status: 400 }
      );
    }
    const taken = await Profile.findOne({ username: clean, userId: { $ne: user.id } });
    if (taken) {
      return NextResponse.json({ error: "Username already taken" }, { status: 409 });
    }
    updates.username = clean;
  }

  const profile = await Profile.findOneAndUpdate(
    { userId: user.id },
    { $set: updates },
    { returnDocument: "after" }
  );

  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  return NextResponse.json({ profile });
}
