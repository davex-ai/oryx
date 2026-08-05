import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/currentUser";
import cloudinary from "@/lib/cloudinary";

const KIND_CONFIG = {
  pfp: { folder: "oryx/pfp", resourceType: "image", maxBytes: 5 * 1024 * 1024 },
  collage: { folder: "oryx/collage", resourceType: "image", maxBytes: 8 * 1024 * 1024 },
  wallpaper: { folder: "oryx/wallpaper", resourceType: "image", maxBytes: 8 * 1024 * 1024 },
  video: { folder: "oryx/video", resourceType: "video", maxBytes: 50 * 1024 * 1024 },
  music: { folder: "oryx/music", resourceType: "video", maxBytes: 10 * 1024 * 1024 },
} as const;

type Kind = keyof typeof KIND_CONFIG;

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const formData = await req.formData();
  const file = formData.get("file") as File | null;
  const kind = formData.get("kind") as Kind | null;

  if (!file || !kind || !(kind in KIND_CONFIG)) {
    return NextResponse.json({ error: "Missing file or invalid kind" }, { status: 400 });
  }

  const config = KIND_CONFIG[kind];

  if (file.size > config.maxBytes) {
    return NextResponse.json(
      { error: `File too large. Max ${Math.round(config.maxBytes / 1024 / 1024)}MB` },
      { status: 400 }
    );
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const uploadResult = await new Promise<any>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: config.folder,
        resource_type: config.resourceType,
        public_id: `${user.id}_${Date.now()}`,
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );
    stream.end(buffer);
  });

  return NextResponse.json({
    url: uploadResult.secure_url,
    publicId: uploadResult.public_id,
  });
}
