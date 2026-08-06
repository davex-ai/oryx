import { ProfileDoc } from "@/models/Profile";
import { randomThemeId } from "./themes";

const DEFAULTS = {
  pfpFrame: { mode: "theme" as const, color: "#39ff14", thickness: 6, glow: true },
  background: {
    mode: "theme" as const,
    wallpaperId: null,
    customUrl: null,
    liveVideoUrl: null,
    unsplashPhotoId: null,
    unsplashPhotographerName: null,
    unsplashPhotographerUrl: null,
  },
  buttonStyle: {
    mode: "theme" as const,
    backgroundColor: "#000000",
    textColor: "#ffffff",
    opacity: 1,
    borderRadius: 12,
    shape: "rectangle" as const,
    glass: false,
  },
  layout: { mode: "default" as const, positions: {} },
  loadAnimationId: "fade",
  loadMusicUrl: "",
  loadMusicVolume: 0.5,
  stintId: null,
};

export async function backfillProfile(doc: any): Promise<boolean> {
  let changed = false;

  if (!doc.pfpFrame) {
    doc.pfpFrame = DEFAULTS.pfpFrame;
    changed = true;
  }
  if (!doc.background) {
    doc.background = DEFAULTS.background;
    changed = true;
  }
  if (!doc.buttonStyle) {
    doc.buttonStyle = DEFAULTS.buttonStyle;
    changed = true;
  } else {
    if (doc.buttonStyle.shape === undefined) {
      doc.buttonStyle.shape = "rectangle";
      changed = true;
    }
    if (doc.buttonStyle.glass === undefined) {
      doc.buttonStyle.glass = false;
      changed = true;
    }
  }
  if (!doc.layout) {
    doc.layout = DEFAULTS.layout;
    changed = true;
  }
  if (doc.loadAnimationId === undefined) {
    doc.loadAnimationId = DEFAULTS.loadAnimationId;
    changed = true;
  }
  if (doc.loadMusicUrl === undefined) {
    doc.loadMusicUrl = DEFAULTS.loadMusicUrl;
    changed = true;
  }
  if (doc.loadMusicVolume === undefined) {
    doc.loadMusicVolume = DEFAULTS.loadMusicVolume;
    changed = true;
  }
  if (doc.stintId === undefined) {
    doc.stintId = DEFAULTS.stintId;
    changed = true;
  }
  if (!doc.themeId) {
    doc.themeId = randomThemeId();
    changed = true;
  }

  if (changed) {
    await doc.save();
  }

  return changed;
}
