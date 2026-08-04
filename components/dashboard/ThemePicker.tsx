"use client";

import { THEME_LIST, ThemeId } from "@/lib/themes";

export default function ThemePicker({
  value,
  onChange,
}: {
  value: ThemeId;
  onChange: (id: ThemeId) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2.5">
      {THEME_LIST.map((theme) => (
        <button
          key={theme.id}
          onClick={() => onChange(theme.id)}
          className={`rounded-xl p-3 text-left border-2 transition ${
            value === theme.id ? "border-[#39ff14]" : "border-transparent"
          }`}
          style={{ background: theme.background }}
        >
          <div className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full shrink-0"
              style={{ background: theme.accent }}
            />
            <span className="text-xs font-medium" style={{ color: theme.text }}>
              {theme.label}
            </span>
          </div>
        </button>
      ))}
    </div>
  );
}
