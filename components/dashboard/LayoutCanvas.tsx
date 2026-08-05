"use client";

import { useRef, useState } from "react";

export type SectionId = "pfp" | "bio" | "video" | "collage" | "links";

export interface LayoutPosition {
  x: number;
  y: number;
}

export type LayoutPositions = Record<SectionId, LayoutPosition>;

const SECTION_LABELS: Record<SectionId, string> = {
  pfp: "Profile picture",
  bio: "Name & bio",
  video: "Flagship video",
  collage: "Photo collage",
  links: "Links",
};

const DEFAULT_POSITIONS: LayoutPositions = {
  pfp: { x: 20, y: 0 },
  bio: { x: 20, y: 140 },
  video: { x: 20, y: 230 },
  collage: { x: 20, y: 420 },
  links: { x: 20, y: 560 },
};

const CANVAS_HEIGHT = 780;

export default function LayoutCanvas({
  mode,
  positions,
  onChange,
}: {
  mode: "default" | "custom";
  positions: Partial<LayoutPositions>;
  onChange: (mode: "default" | "custom", positions: LayoutPositions) => void;
}) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState<SectionId | null>(null);

  const merged: LayoutPositions = {
    pfp: positions.pfp ?? DEFAULT_POSITIONS.pfp,
    bio: positions.bio ?? DEFAULT_POSITIONS.bio,
    video: positions.video ?? DEFAULT_POSITIONS.video,
    collage: positions.collage ?? DEFAULT_POSITIONS.collage,
    links: positions.links ?? DEFAULT_POSITIONS.links,
  };

  function startDrag(id: SectionId) {
    if (mode !== "custom") return;
    setDragging(id);
  }

  function handlePointerMove(e: React.PointerEvent) {
    if (!dragging || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width - 100, e.clientX - rect.left - 60));
    const y = Math.max(0, Math.min(CANVAS_HEIGHT - 40, e.clientY - rect.top - 20));
    onChange(mode, { ...merged, [dragging]: { x, y } });
  }

  function stopDrag() {
    setDragging(null);
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <button
          onClick={() => onChange("default", merged)}
          className={`flex-1 py-2 rounded-lg text-sm border ${
            mode === "default"
              ? "border-[#39ff14] bg-neutral-900"
              : "border-neutral-800 text-neutral-400"
          }`}
        >
          Default layout
        </button>
        <button
          onClick={() => onChange("custom", merged)}
          className={`flex-1 py-2 rounded-lg text-sm border ${
            mode === "custom"
              ? "border-[#39ff14] bg-neutral-900"
              : "border-neutral-800 text-neutral-400"
          }`}
        >
          Freeform (drag to arrange)
        </button>
      </div>

      {mode === "custom" && (
        <div
          ref={canvasRef}
          onPointerMove={handlePointerMove}
          onPointerUp={stopDrag}
          onPointerLeave={stopDrag}
          className="relative bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden select-none"
          style={{ height: CANVAS_HEIGHT }}
        >
          {(Object.keys(merged) as SectionId[]).map((id) => (
            <div
              key={id}
              onPointerDown={() => startDrag(id)}
              className={`absolute px-3 py-2 rounded-lg text-xs font-medium border cursor-grab active:cursor-grabbing ${
                dragging === id
                  ? "border-[#39ff14] bg-neutral-700 z-10"
                  : "border-neutral-700 bg-neutral-800"
              }`}
              style={{ left: merged[id].x, top: merged[id].y, touchAction: "none" }}
            >
              {SECTION_LABELS[id]}
            </div>
          ))}
          <p className="absolute bottom-2 left-2 text-[10px] text-neutral-600">
            Drag each block to arrange your page. Layout applies on your public page.
          </p>
        </div>
      )}
    </div>
  );
}
