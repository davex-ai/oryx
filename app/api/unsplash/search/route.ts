import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/currentUser";

export async function GET(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const query = req.nextUrl.searchParams.get("q");
  if (!query) {
    return NextResponse.json({ error: "Missing query" }, { status: 400 });
  }

  const accessKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!accessKey) {
    return NextResponse.json({ error: "Unsplash not configured" }, { status: 503 });
  }

  const res = await fetch(
    `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=12`,
    { headers: { Authorization: `Client-ID ${accessKey}` } }
  );

  if (!res.ok) {
    return NextResponse.json({ error: "Unsplash request failed" }, { status: 502 });
  }

  const data = await res.json();

  const results = (data.results || []).map((photo: any) => ({
    id: photo.id,
    thumbUrl: photo.urls.small,
    fullUrl: photo.urls.regular,
    photographerName: photo.user?.name,
    photographerUrl: photo.user?.links?.html,
    downloadLocation: photo.links?.download_location,
  }));

  return NextResponse.json({ results });
}
