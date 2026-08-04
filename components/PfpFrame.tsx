"use client";

import { getPfpShapeStyle, PfpShape } from "@/lib/pfpShapes";
import { Theme } from "@/lib/themes";

export default function PfpFrame({
  url,
  shape,
  theme,
  size = 112,
}: {
  url?: string;
  shape: PfpShape;
  theme: Theme;
  size?: number;
}) {
  const shapeStyle = getPfpShapeStyle(shape);

  return (
    <div
      className="relative mx-auto"
      style={{
        width: size + 12,
        height: size + 12,
      }}
    >
      {/* Frame glow — adapts to theme accent color */}
      <div
        className="absolute inset-0"
        style={{
          ...shapeStyle,
          boxShadow: `0 0 0 3px ${theme.accent}, 0 0 24px ${theme.accent}55`,
        }}
      />
      <div
        className="absolute overflow-hidden bg-neutral-800"
        style={{
          ...shapeStyle,
          top: 6,
          left: 6,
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
