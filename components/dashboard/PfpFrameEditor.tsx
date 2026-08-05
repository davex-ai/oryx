"use client";

import type { PfpFrameConfig } from "@/components/PfpFrame";

export default function PfpFrameEditor({
  value,
  onChange,
}: {
  value: PfpFrameConfig;
  onChange: (frame: PfpFrameConfig) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          onClick={() => onChange({ ...value, mode: "theme" })}
          className={`flex-1 py-2 rounded-lg text-sm border ${
            value.mode === "theme"
              ? "border-[#39ff14] bg-neutral-900"
              : "border-neutral-800 text-neutral-400"
          }`}
        >
          Match theme
        </button>
        <button
          onClick={() => onChange({ ...value, mode: "custom" })}
          className={`flex-1 py-2 rounded-lg text-sm border ${
            value.mode === "custom"
              ? "border-[#39ff14] bg-neutral-900"
              : "border-neutral-800 text-neutral-400"
          }`}
        >
          Custom color
        </button>
      </div>

      {value.mode === "custom" && (
        <div className="flex items-center justify-between bg-neutral-900 rounded-xl p-4 border border-neutral-800">
          <label className="text-xs text-neutral-400">Frame color</label>
          <input
            type="color"
            value={value.color}
            onChange={(e) => onChange({ ...value, color: e.target.value })}
            className="w-10 h-8 rounded cursor-pointer bg-transparent"
          />
        </div>
      )}

      <div>
        <div className="flex items-center justify-between mb-1">
          <label className="text-xs text-neutral-400">Frame thickness</label>
          <span className="text-xs text-neutral-500">{value.thickness}px</span>
        </div>
        <input
          type="range"
          min={0}
          max={20}
          step={1}
          value={value.thickness}
          onChange={(e) => onChange({ ...value, thickness: Number(e.target.value) })}
          className="w-full accent-[#39ff14]"
        />
      </div>

      <label className="flex items-center gap-2 text-xs text-neutral-400">
        <input
          type="checkbox"
          checked={value.glow}
          onChange={(e) => onChange({ ...value, glow: e.target.checked })}
          className="accent-[#39ff14]"
        />
        Glow effect
      </label>
    </div>
  );
}
