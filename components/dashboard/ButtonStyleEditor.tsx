"use client";

export interface ButtonStyleConfig {
  mode: "theme" | "custom";
  backgroundColor: string;
  textColor: string;
  opacity: number;
  borderRadius: number;
}

export default function ButtonStyleEditor({
  value,
  onChange,
}: {
  value: ButtonStyleConfig;
  onChange: (style: ButtonStyleConfig) => void;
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
          Custom
        </button>
      </div>

      {value.mode === "custom" && (
        <div className="space-y-3 bg-neutral-900 rounded-xl p-4 border border-neutral-800">
          <div className="flex items-center justify-between">
            <label className="text-xs text-neutral-400">Background color</label>
            <input
              type="color"
              value={value.backgroundColor}
              onChange={(e) => onChange({ ...value, backgroundColor: e.target.value })}
              className="w-10 h-8 rounded cursor-pointer bg-transparent"
            />
          </div>
          <div className="flex items-center justify-between">
            <label className="text-xs text-neutral-400">Text color</label>
            <input
              type="color"
              value={value.textColor}
              onChange={(e) => onChange({ ...value, textColor: e.target.value })}
              className="w-10 h-8 rounded cursor-pointer bg-transparent"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs text-neutral-400">
                Transparency / glass look
              </label>
              <span className="text-xs text-neutral-500">
                {Math.round(value.opacity * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0.1}
              max={1}
              step={0.05}
              value={value.opacity}
              onChange={(e) => onChange({ ...value, opacity: Number(e.target.value) })}
              className="w-full accent-[#39ff14]"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs text-neutral-400">Corner roundness</label>
              <span className="text-xs text-neutral-500">{value.borderRadius}px</span>
            </div>
            <input
              type="range"
              min={0}
              max={32}
              step={1}
              value={value.borderRadius}
              onChange={(e) => onChange({ ...value, borderRadius: Number(e.target.value) })}
              className="w-full accent-[#39ff14]"
            />
          </div>

          {/* Live preview */}
          <div
            className="px-4 py-3 text-sm font-medium mt-2"
            style={{
              backgroundColor: value.backgroundColor,
              color: value.textColor,
              opacity: value.opacity,
              borderRadius: value.borderRadius,
            }}
          >
            Preview button
          </div>
        </div>
      )}
    </div>
  );
}
