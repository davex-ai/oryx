"use client";

import { getPlatformIcon, getPlatformLabel, PlatformKey } from "@/lib/platforms";
import { Theme } from "@/lib/themes";
import { hexToRgba } from "@/lib/color";

export type ButtonShape = "rectangle" | "pill" | "rounded" | "square";

export interface ButtonStyleConfig {
  mode: "theme" | "custom";
  backgroundColor: string;
  textColor: string;
  opacity: number;
  borderRadius: number;
  shape: ButtonShape;
  glass: boolean;
}

function shapeRadius(shape: ButtonShape, fallback: number): number {
  switch (shape) {
    case "pill":
      return 999;
    case "square":
      return 4;
    case "rounded":
      return 16;
    case "rectangle":
    default:
      return fallback;
  }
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
  const baseColor = isCustom ? buttonStyle.backgroundColor : theme.surface;
  const textColor = isCustom ? buttonStyle.textColor : theme.text;
  const alpha = isCustom ? buttonStyle.opacity : 1;
  const shape = isCustom ? buttonStyle.shape : "rectangle";
  const radius = shapeRadius(shape, isCustom ? buttonStyle.borderRadius : 16);
  const useGlass = isCustom && buttonStyle.glass;

  const background = alpha < 1 || useGlass ? hexToRgba(baseColor, alpha) : baseColor;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 px-4 py-3.5 transition-transform hover:scale-[1.02] active:scale-[0.98]"
      style={{
        backgroundColor: background,
        color: textColor,
        borderRadius: radius,
        border: useGlass
          ? "1px solid rgba(255,255,255,0.25)"
          : isCustom
          ? "none"
          : `1px solid ${theme.surfaceBorder}`,
        backdropFilter: useGlass ? "blur(14px) saturate(160%)" : undefined,
        WebkitBackdropFilter: useGlass ? "blur(14px) saturate(160%)" : undefined,
        boxShadow: useGlass ? "0 4px 24px rgba(0,0,0,0.15)" : undefined,
      }}
    >
      <Icon size={20} className="shrink-0" />
      <span className="text-sm font-medium truncate">{displayLabel}</span>
    </a>
  );
}
