"use client";

import { Theme } from "@/lib/themes";

export default function FlagshipVideo({ url, theme }: { url: string; theme: Theme }) {
  if (!url) return null;

  return (
    <div
      className="rounded-2xl overflow-hidden border"
      style={{ borderColor: theme.surfaceBorder }}
    >
      <video
        src={url}
        controls
        playsInline
        preload="metadata"
        className="w-full max-h-[420px] bg-black"
      />
    </div>
  );
}
