"use client";

import { apiFetch } from "@/lib/apiClient";

import { useState } from "react";
import { WALLPAPER_PRESETS } from "@/lib/wallpapers";

export interface BackgroundConfig {
  mode: "theme" | "wallpaper" | "custom" | "live";
  wallpaperId: string | null;
  customUrl: string | null;
  liveVideoUrl?: string | null;
  unsplashPhotoId?: string | null;
  unsplashPhotographerName?: string | null;
  unsplashPhotographerUrl?: string | null;
}

interface UnsplashResult {
  id: string;
  thumbUrl: string;
  fullUrl: string;
  photographerName: string;
  photographerUrl: string;
  downloadLocation: string;
}

export default function BackgroundPicker({
  value,
  onChange,
}: {
  value: BackgroundConfig;
  onChange: (bg: BackgroundConfig) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [unsplashQuery, setUnsplashQuery] = useState("");
  const [unsplashResults, setUnsplashResults] = useState<UnsplashResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [unsplashError, setUnsplashError] = useState("");

  async function handleUpload(file: File) {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("kind", "wallpaper");
      const res = await apiFetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (res.ok) {
        onChange({ mode: "custom", wallpaperId: null, customUrl: data.url });
      }
    } finally {
      setUploading(false);
    }
  }

  async function handleLiveUpload(file: File) {
    setUploading(true);
    if (file.size > 200 * 1024) {
      alert("Live wallpapers are capped at 200KB for performance. Pick a shorter/smaller clip.");
      setUploading(false);
      return;
    }
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("kind", "video");
      const res = await apiFetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (res.ok) {
        onChange({ mode: "live", wallpaperId: null, customUrl: null, liveVideoUrl: data.url });
      }
    } finally {
      setUploading(false);
    }
  }

  async function searchUnsplash() {
    if (!unsplashQuery.trim()) return;
    setSearching(true);
    setUnsplashError("");
    try {
      const res = await apiFetch(`/api/unsplash/search?q=${encodeURIComponent(unsplashQuery)}`);
      const data = await res.json();
      if (!res.ok) {
        setUnsplashError(data.error || "Search failed");
        setUnsplashResults([]);
        return;
      }
      setUnsplashResults(data.results);
    } finally {
      setSearching(false);
    }
  }

  async function pickUnsplash(photo: UnsplashResult) {
    await apiFetch("/api/unsplash/track-download", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ downloadLocation: photo.downloadLocation }),
    });
    onChange({
      mode: "custom",
      wallpaperId: null,
      customUrl: photo.fullUrl,
      unsplashPhotoId: photo.id,
      unsplashPhotographerName: photo.photographerName,
      unsplashPhotographerUrl: photo.photographerUrl,
    });
  }

  return (
    <div className="space-y-5">
      <button
        onClick={() => onChange({ mode: "theme", wallpaperId: null, customUrl: null })}
        className={`w-full text-left px-4 py-2.5 rounded-xl border text-sm ${
          value.mode === "theme"
            ? "border-[#39ff14] bg-neutral-900"
            : "border-neutral-800 bg-neutral-900/50 text-neutral-400"
        }`}
      >
        Match my theme (default)
      </button>

      <div>
        <p className="text-xs text-neutral-400 mb-2">Curated gallery</p>
        <div className="grid grid-cols-4 gap-2">
          {WALLPAPER_PRESETS.map((w) => (
            <button
              key={w.id}
              onClick={() => onChange({ mode: "wallpaper", wallpaperId: w.id, customUrl: null })}
              className={`aspect-square rounded-lg border-2 ${
                value.mode === "wallpaper" && value.wallpaperId === w.id
                  ? "border-[#39ff14]"
                  : "border-transparent"
              }`}
              style={{ background: w.css }}
              title={w.label}
            />
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs text-neutral-400 mb-2">Search Unsplash</p>
        <div className="flex gap-2">
          <input
            value={unsplashQuery}
            onChange={(e) => setUnsplashQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && searchUnsplash()}
            placeholder="sunset, city, nature..."
            className="flex-1 rounded-xl bg-neutral-900 border border-neutral-800 px-3 py-2 text-sm outline-none focus:border-[#39ff14]"
          />
          <button
            onClick={searchUnsplash}
            disabled={searching}
            className="rounded-xl bg-neutral-800 px-4 text-sm"
          >
            {searching ? "..." : "Search"}
          </button>
        </div>
        {unsplashError && <p className="text-xs text-red-400 mt-1">{unsplashError}</p>}
        {unsplashResults.length > 0 && (
          <div className="grid grid-cols-4 gap-2 mt-2">
            {unsplashResults.map((p) => (
              <button
                key={p.id}
                onClick={() => pickUnsplash(p)}
                className={`aspect-square rounded-lg overflow-hidden border-2 ${
                  value.unsplashPhotoId === p.id ? "border-[#39ff14]" : "border-transparent"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.thumbUrl} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
        {value.mode === "custom" && value.unsplashPhotographerName && (
          <p className="text-[11px] text-neutral-500 mt-1">
            Photo by{" "}
            <a
              href={value.unsplashPhotographerUrl || "#"}
              target="_blank"
              className="underline"
            >
              {value.unsplashPhotographerName}
            </a>{" "}
            on Unsplash
          </p>
        )}
      </div>

      <div>
        <p className="text-xs text-neutral-400 mb-2">Live wallpaper (short looping clip, capped for speed)</p>
        <label className="block">
          <span className="inline-block px-3 py-2 rounded-lg bg-neutral-800 cursor-pointer text-xs">
            {uploading ? "Uploading..." : "Upload live wallpaper"}
          </span>
          <input
            type="file"
            accept="video/*"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && handleLiveUpload(e.target.files[0])}
            disabled={uploading}
          />
        </label>
        {value.mode === "live" && value.liveVideoUrl && (
          <video
            src={value.liveVideoUrl}
            muted
            loop
            autoPlay
            playsInline
            className="w-full max-h-32 rounded-lg mt-2 object-cover"
          />
        )}
      </div>

      <div>
        <p className="text-xs text-neutral-400 mb-2">Or upload a static image</p>
        <input
          type="file"
          accept="image/*"
          className="block w-full text-xs text-neutral-400 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-neutral-800 file:text-white file:text-xs"
          onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0])}
          disabled={uploading}
        />
      </div>
    </div>
  );
}
