"use client";

export interface ButtonStyleConfig {
  mode: "theme" | "custom";
  backgroundColor: string;
  textColor: string;
  opacity: number;
  borderRadius: number;
  shape: "rectangle" | "pill" | "rounded" | "square";
  glass: boolean;
}

const SHAPES = [
  { id: "rectangle", label: "Rectangle" },
  { id: "rounded", label: "Rounded" },
  { id: "pill", label: "Pill" },
  { id: "square", label: "Square" },
] as const;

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
        <div className="space-y-4 bg-neutral-900 rounded-xl p-4 border border-neutral-800">
          <div>
            <p className="text-xs text-neutral-400 mb-2">Shape</p>
            <div className="grid grid-cols-4 gap-2">
              {SHAPES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => onChange({ ...value, shape: s.id })}
                  className={`py-2 text-xs border ${
                    value.shape === s.id
                      ? "border-[#39ff14] bg-neutral-800"
                      : "border-neutral-800 text-neutral-400"
                  }`}
                  style={{
                    borderRadius: s.id === "pill" ? 999 : s.id === "square" ? 4 : s.id === "rounded" ? 16 : 6,
                  }}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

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

          <label className="flex items-center gap-2 text-xs text-neutral-400">
            <input
              type="checkbox"
              checked={value.glass}
              onChange={(e) => onChange({ ...value, glass: e.target.checked })}
              className="accent-[#39ff14]"
            />
            Glassmorphism (frosted blur look)
          </label>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs text-neutral-400">
                {value.glass ? "Glass tint strength" : "Background opacity"}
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

          {value.shape === "rectangle" && (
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
          )}

          <div
            className="px-4 py-3 text-sm font-medium mt-2"
            style={{
              backgroundColor: value.backgroundColor,
              color: value.textColor,
              opacity: value.glass ? 1 : value.opacity,
              borderRadius:
                value.shape === "pill" ? 999 : value.shape === "square" ? 4 : value.shape === "rounded" ? 16 : value.borderRadius,
              backdropFilter: value.glass ? "blur(14px)" : undefined,
            }}
          >
            Preview button
          </div>
        </div>
      )}
    </div>
  );
}
