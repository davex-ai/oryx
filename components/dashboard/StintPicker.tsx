"use client";

import { STINT_LIST, StintId } from "@/lib/stints";

export default function StintPicker({
  value,
  onChange,
}: {
  value: StintId | null;
  onChange: (id: StintId | null) => void;
}) {
  return (
    <div className="space-y-2">
      <button
        onClick={() => onChange(null)}
        className={`w-full text-left px-4 py-2.5 rounded-xl border text-sm ${
          value === null
            ? "border-[#39ff14] bg-neutral-900"
            : "border-neutral-800 bg-neutral-900/50 text-neutral-400"
        }`}
      >
        None
      </button>
      <div className="grid grid-cols-2 gap-2">
        {STINT_LIST.map((s) => (
          <button
            key={s.id}
            onClick={() => onChange(s.id)}
            className={`px-3 py-2 rounded-lg text-xs border text-left ${
              value === s.id
                ? "border-[#39ff14] bg-neutral-900"
                : "border-neutral-800 text-neutral-400"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
