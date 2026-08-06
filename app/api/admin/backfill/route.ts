import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Profile from "@/models/Profile";
import { getCurrentUser } from "@/lib/currentUser";

export async function POST() {
  const user = await getCurrentUser();
  if (!user || user.id !== process.env.FOUNDER_USER_ID) {
    return NextResponse.json({ error: "Not authorized" }, { status: 403 });
  }

  await connectDB();

  const profiles = await Profile.find({});
  let touched = 0;

  for (const p of profiles) {
    let changed = false;

    if (!p.pfpFrame) {
      p.pfpFrame = { mode: "theme", color: "#39ff14", thickness: 6, glow: true };
      changed = true;
    }
    if (!p.background) {
      p.background = { mode: "theme", wallpaperId: null, customUrl: null };
      changed = true;
    }
    if (!p.layout) {
      p.layout = { mode: "default", positions: {} };
      changed = true;
    }
    if (p.stintId === undefined) {
      p.stintId = null;
      changed = true;
    }
    if (!p.loadAnimationId) {
      p.loadAnimationId = "fade";
      changed = true;
    }
    if (p.loadMusicUrl === undefined) {
      p.loadMusicUrl = "";
      changed = true;
    }
    if (p.loadMusicVolume === undefined) {
      p.loadMusicVolume = 0.5;
      changed = true;
    }
    if (p.buttonStyle && (p.buttonStyle.shape === undefined || p.buttonStyle.glass === undefined)) {
      p.buttonStyle.shape = p.buttonStyle.shape ?? "rectangle";
      p.buttonStyle.glass = p.buttonStyle.glass ?? false;
      changed = true;
    }

    if (changed) {
      await p.save();
      touched += 1;
    }
  }

  return NextResponse.json({ ok: true, checked: profiles.length, updated: touched });
}
