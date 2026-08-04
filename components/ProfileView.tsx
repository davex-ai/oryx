"use client";

import { useEffect, useMemo } from "react";
import { getTheme, randomThemeId, ThemeId } from "@/lib/themes";
import { getWallpaper } from "@/lib/wallpapers";
import { PfpShape, randomPfpShape } from "@/lib/pfpShapes";
import { StintId, randomStintId } from "@/lib/stints";
import { LoadAnimationId, getLoadAnimation, randomLoadAnimationId } from "@/lib/loadAnimations";
import PfpFrame from "@/components/PfpFrame";
import LinkButton, { ButtonStyleConfig } from "@/components/LinkButton";
import Collage, { CollageImage } from "@/components/Collage";
import FlagshipVideo from "@/components/FlagshipVideo";
import StintOverlay from "@/components/StintOverlay";
import { PlatformKey } from "@/lib/platforms";

interface ProfileData {
  username: string;
  displayName?: string;
  bio?: string;
  pfpUrl?: string;
  pfpShape: PfpShape;
  themeId: ThemeId;
  background: {
    mode: "theme" | "wallpaper" | "custom" | "live";
    wallpaperId?: string | null;
    customUrl?: string | null;
    liveVideoUrl?: string | null;
    unsplashPhotographerName?: string | null;
    unsplashPhotographerUrl?: string | null;
  };
  stintId?: StintId | null;
  loadAnimationId?: LoadAnimationId;
  buttonStyle: ButtonStyleConfig;
  links: { id: string; platform: PlatformKey; url: string; label?: string; order: number }[];
  flagshipVideoUrl?: string;
  collage: {
    layout: "grid" | "masonry" | "stack" | "filmstrip";
    images: CollageImage[];
  };
  isFounderChaosMode?: boolean;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function ProfileView({ profile }: { profile: ProfileData }) {
  const { themeId, pfpShape, collageImages, stintId, loadAnimationId } = useMemo(() => {
    if (!profile.isFounderChaosMode) {
      return {
        themeId: profile.themeId,
        pfpShape: profile.pfpShape,
        collageImages: profile.collage.images,
        stintId: profile.stintId ?? null,
        loadAnimationId: profile.loadAnimationId ?? "fade",
      };
    }
    return {
      themeId: randomThemeId(),
      pfpShape: randomPfpShape(),
      collageImages: shuffle(profile.collage.images),
      stintId: randomStintId(),
      loadAnimationId: randomLoadAnimationId(),
    };
  }, [profile]);

  useEffect(() => {
    fetch("/api/track/view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: profile.username }),
    }).catch(() => {});
  }, [profile.username]);

  function trackClick(linkId: string) {
    fetch("/api/track/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: profile.username, linkId }),
    }).catch(() => {});
  }

  const theme = getTheme(themeId);
  const wallpaper =
    profile.background.mode === "wallpaper" ? getWallpaper(profile.background.wallpaperId) : null;

  const backgroundStyle: React.CSSProperties =
    profile.background.mode === "wallpaper" && wallpaper
      ? { background: wallpaper.css }
      : profile.background.mode === "custom" && profile.background.customUrl
      ? {
          backgroundImage: `url(${profile.background.customUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }
      : profile.background.mode === "live"
      ? { background: theme.background }
      : { background: theme.background };

  const sortedLinks = [...profile.links].sort((a, b) => a.order - b.order);
  const loadAnim = getLoadAnimation(loadAnimationId);

  return (
    <div
      className="min-h-screen w-full flex justify-center relative"
      style={{ ...backgroundStyle, color: theme.text }}
    >
      {profile.background.mode === "live" && profile.background.liveVideoUrl && (
        <video
          src={profile.background.liveVideoUrl}
          autoPlay
          muted
          loop
          playsInline
          className="fixed inset-0 w-full h-full object-cover z-0"
        />
      )}

      {stintId && <StintOverlay stint={stintId} color={theme.accent} />}

      <div className={`w-full max-w-md px-5 py-12 space-y-6 relative z-10 ${loadAnim.className}`}>
        <div className="text-center space-y-3">
          <PfpFrame url={profile.pfpUrl} shape={pfpShape} theme={theme} />
          <div>
            <h1 className="text-lg font-bold">
              {profile.displayName || `@${profile.username}`}
            </h1>
            {profile.bio && (
              <p className="text-sm mt-1" style={{ color: theme.subtext }}>
                {profile.bio}
              </p>
            )}
          </div>
        </div>

        {profile.flagshipVideoUrl && (
          <FlagshipVideo url={profile.flagshipVideoUrl} theme={theme} />
        )}

        {collageImages.length > 0 && (
          <Collage images={collageImages} layout={profile.collage.layout} theme={theme} />
        )}

        <div className="space-y-2.5">
          {sortedLinks.map((link) => (
            <div key={link.id} onClick={() => trackClick(link.id)} className="oryx-click-feedback">
              <LinkButton
                url={link.url}
                platform={link.platform}
                label={link.label}
                theme={theme}
                buttonStyle={profile.buttonStyle}
              />
            </div>
          ))}
        </div>

        {sortedLinks.length === 0 && !profile.flagshipVideoUrl && collageImages.length === 0 && (
          <p className="text-center text-sm" style={{ color: theme.subtext }}>
            This page is still being set up.
          </p>
        )}

        {profile.background.mode === "custom" && profile.background.unsplashPhotographerName && (
          <p className="text-center text-[11px] opacity-50">
            Background photo by{" "}
            <a href={profile.background.unsplashPhotographerUrl || "#"} target="_blank" className="underline">
              {profile.background.unsplashPhotographerName}
            </a>{" "}
            on Unsplash
          </p>
        )}

        <div className="pt-6 text-center">
          <span className="text-[11px] opacity-40">made with Oryx</span>
        </div>
      </div>
    </div>
  );
}
