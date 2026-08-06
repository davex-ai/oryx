"use client";

import { getPfpShapeStyle, PfpShape } from "@/lib/pfpShapes";
import { Theme } from "@/lib/themes";

export interface PfpFrameConfig {
  mode: "theme" | "custom";
  color: string;
  thickness: number;
  glow: boolean;
}

export default function PfpFrame({
  url,
  shape,
  theme,
  frame,
  size = 112,
}: {
  url?: string;
  shape: PfpShape;
  theme: Theme;
  frame?: PfpFrameConfig;
  size?: number;
}) {
  const safeFrame: PfpFrameConfig = frame ?? { mode: "theme", color: theme.accent, thickness: 6, glow: true };
  const shapeStyle = getPfpShapeStyle(shape);
  const frameColor = safeFrame.mode === "custom" ? safeFrame.color : theme.accent;
  const thickness = safeFrame.thickness;
  const total = size + thickness * 2;

  return (
    <div className="relative mx-auto" style={{ width: total, height: total }}>
      <div
        className="absolute inset-0"
        style={{
          ...shapeStyle,
          backgroundColor: frameColor,
          filter: safeFrame.glow ? `drop-shadow(0 0 18px ${frameColor}aa)` : undefined,
        }}
      />
      <div
        className="absolute overflow-hidden bg-neutral-800"
        style={{
          ...shapeStyle,
          top: thickness,
          left: thickness,
          width: size,
          height: size,
        }}
      >
        {url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={url} alt="" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-3xl text-neutral-500">
            ?
          </div>
        )}
      </div>
    </div>
  );
}
