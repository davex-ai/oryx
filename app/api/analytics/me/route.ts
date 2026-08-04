import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Profile from "@/models/Profile";
import { getCurrentUser } from "@/lib/currentUser";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  await connectDB();
  const profile = await Profile.findOne({ userId: user.sub }).lean();
  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  const p = profile as any;
  const links = (p.links || [])
    .map((l: any) => ({
      id: l.id,
      platform: l.platform,
      label: l.label,
      url: l.url,
      clickCount: l.clickCount || 0,
    }))
    .sort((a: any, b: any) => b.clickCount - a.clickCount);

  return NextResponse.json({
    pageViewCount: p.pageViewCount || 0,
    totalClicks: links.reduce((sum: number, l: any) => sum + l.clickCount, 0),
    links,
  });
}
