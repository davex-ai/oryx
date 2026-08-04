"use client";

import { getPlatformIcon, getPlatformLabel, PlatformKey } from "@/lib/platforms";
import { Theme } from "@/lib/themes";

export interface ButtonStyleConfig {
  mode: "theme" | "custom";
  backgroundColor: string;
  textColor: string;
  opacity: number;
  borderRadius: number;
}

export default function LinkButton({
  url,
  platform,
  label,
  theme,
  buttonStyle,
}: {
  url: string;
  platform: PlatformKey;
  label?: string;
  theme: Theme;
  buttonStyle: ButtonStyleConfig;
}) {
  const Icon = getPlatformIcon(platform);
  const displayLabel = label?.trim() || getPlatformLabel(platform);

  const isCustom = buttonStyle.mode === "custom";
  const bg = isCustom ? buttonStyle.backgroundColor : theme.surface;
  const textColor = isCustom ? buttonStyle.textColor : theme.text;
  const opacity = isCustom ? buttonStyle.opacity : 1;
  const radius = isCustom ? buttonStyle.borderRadius : 16;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 px-4 py-3.5 transition-transform hover:scale-[1.02] active:scale-[0.98] backdrop-blur-sm"
      style={{
        backgroundColor: bg,
        color: textColor,
        opacity,
        borderRadius: radius,
        border: isCustom ? "none" : `1px solid ${theme.surfaceBorder}`,
      }}
    >
      <Icon size={20} className="shrink-0" />
      <span className="text-sm font-medium truncate">{displayLabel}</span>
    </a>
  );
}
