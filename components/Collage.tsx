"use client";

import { useState } from "react";
import { Theme } from "@/lib/themes";

export interface CollageImage {
  id: string;
  url: string;
  order: number;
}

type Layout = "grid" | "masonry" | "stack" | "filmstrip";

export default function Collage({
  images,
  layout,
  theme,
}: {
  images: CollageImage[];
  layout: Layout;
  theme: Theme;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sorted = [...images].sort((a, b) => a.order - b.order);

  if (sorted.length === 0) return null;

  return (
    <>
      <div
        className={
          layout === "grid"
            ? "grid grid-cols-3 gap-2"
            : layout === "masonry"
            ? "columns-2 gap-2 [&>*]:mb-2"
            : layout === "filmstrip"
            ? "flex gap-2 overflow-x-auto pb-2 snap-x"
            : "relative h-56" // stack
        }
      >
        {sorted.map((img, i) => (
          <button
            key={img.id}
            onClick={() => setOpenIndex(i)}
            className={
              layout === "stack"
                ? "absolute overflow-hidden rounded-2xl border-4"
                : layout === "filmstrip"
                ? "shrink-0 w-32 h-40 overflow-hidden rounded-xl snap-start border"
                : "overflow-hidden rounded-xl border aspect-square"
            }
            style={
              layout === "stack"
                ? {
                    top: `${i * 10}px`,
                    left: `${i * 18}px`,
                    width: 140,
                    height: 140,
                    zIndex: i,
                    borderColor: theme.surfaceBorder,
                    transform: `rotate(${(i % 2 === 0 ? -1 : 1) * (3 + i)}deg)`,
                  }
                : { borderColor: theme.surfaceBorder }
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.url} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6"
          onClick={() => setOpenIndex(null)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={sorted[openIndex].url}
            alt=""
            className="max-w-full max-h-full rounded-lg object-contain"
          />
        </div>
      )}
    </>
  );
}
