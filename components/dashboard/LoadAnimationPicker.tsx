"use client";

import { LOAD_ANIMATIONS, LoadAnimationId } from "@/lib/loadAnimations";

export default function LoadAnimationPicker({
  value,
  onChange,
}: {
  value: LoadAnimationId;
  onChange: (id: LoadAnimationId) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {LOAD_ANIMATIONS.map((a) => (
        <button
          key={a.id}
          onClick={() => onChange(a.id)}
          className={`px-3 py-2 rounded-lg text-xs border text-left ${
            value === a.id
              ? "border-[#39ff14] bg-neutral-900"
              : "border-neutral-800 text-neutral-400"
          }`}
        >
          {a.label}
        </button>
      ))}
    </div>
  );
}
