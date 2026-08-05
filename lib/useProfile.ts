"use client";

import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "./apiClient";

export interface LinkItem {
  id: string;
  platform: string;
  url: string;
  label?: string;
  order: number;
}

export interface CollageImageItem {
  id: string;
  url: string;
  order: number;
}

export interface ProfileData {
  userId: string;
  username: string;
  displayName: string;
  bio: string;
  pfpUrl: string;
  pfpShape: string;
  pfpFrame: {
    mode: "theme" | "custom";
    color: string;
    thickness: number;
    glow: boolean;
  };
  themeId: string;
  background: {
    mode: "theme" | "wallpaper" | "custom" | "live";
    wallpaperId: string | null;
    customUrl: string | null;
    liveVideoUrl?: string | null;
    unsplashPhotoId?: string | null;
    unsplashPhotographerName?: string | null;
    unsplashPhotographerUrl?: string | null;
  };
  stintId: string | null;
  loadAnimationId: string;
  buttonStyle: {
    mode: "theme" | "custom";
    backgroundColor: string;
    textColor: string;
    opacity: number;
    borderRadius: number;
    shape: "rectangle" | "pill" | "rounded" | "square";
    glass: boolean;
  };
  links: LinkItem[];
  flagshipVideoUrl: string;
  loadMusicUrl: string;
  loadMusicVolume: number;
  collage: {
    layout: "grid" | "masonry" | "stack" | "filmstrip";
    images: CollageImageItem[];
  };
  layout: {
    mode: "default" | "custom";
    positions: Record<string, { x: number; y: number }>;
  };
  isFounderChaosMode: boolean;
}

export function useProfile() {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch("/api/profile/me");
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to load profile");
        return;
      }
      setProfile(data.profile);
      setError(null);
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const update = useCallback(async (patch: Partial<ProfileData>) => {
    setSaving(true);
    try {
      const res = await apiFetch("/api/profile/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (!res.ok) {
        return { ok: false as const, error: data.error || "Update failed" };
      }
      setProfile(data.profile);
      return { ok: true as const };
    } catch {
      return { ok: false as const, error: "Network error" };
    } finally {
      setSaving(false);
    }
  }, []);

  return { profile, loading, error, saving, update, refresh };
}
