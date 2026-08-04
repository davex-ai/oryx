"use client";

import { useState } from "react";
import { detectPlatform, getPlatformIcon, getPlatformLabel } from "@/lib/platforms";
import type { LinkItem } from "@/lib/useProfile";

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

export default function LinksEditor({
  links,
  onChange,
}: {
  links: LinkItem[];
  onChange: (links: LinkItem[]) => void;
}) {
  const [newUrl, setNewUrl] = useState("");

  function addLink() {
    if (!newUrl.trim()) return;
    let url = newUrl.trim();
    if (!/^https?:\/\//i.test(url)) url = `https://${url}`;

    const { key } = detectPlatform(url);
    const next: LinkItem = {
      id: uid(),
      platform: key,
      url,
      order: links.length,
    };
    onChange([...links, next]);
    setNewUrl("");
  }

  function removeLink(id: string) {
    onChange(links.filter((l) => l.id !== id).map((l, i) => ({ ...l, order: i })));
  }

  function moveLink(id: string, dir: -1 | 1) {
    const idx = links.findIndex((l) => l.id === id);
    const newIdx = idx + dir;
    if (newIdx < 0 || newIdx >= links.length) return;
    const copy = [...links];
    [copy[idx], copy[newIdx]] = [copy[newIdx], copy[idx]];
    onChange(copy.map((l, i) => ({ ...l, order: i })));
  }

  function updateLabel(id: string, label: string) {
    onChange(links.map((l) => (l.id === id ? { ...l, label } : l)));
  }

  const sorted = [...links].sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input
          value={newUrl}
          onChange={(e) => setNewUrl(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addLink()}
          placeholder="Paste a link (tiktok.com/@you, github.com/you, ...)"
          className="flex-1 rounded-xl bg-neutral-900 border border-neutral-800 px-4 py-2.5 text-sm outline-none focus:border-[#39ff14]"
        />
        <button
          onClick={addLink}
          className="rounded-xl bg-[#39ff14] text-black font-semibold px-4 text-sm shrink-0"
        >
          Add
        </button>
      </div>

      <div className="space-y-2">
        {sorted.map((link, i) => {
          const Icon = getPlatformIcon(link.platform as any);
          return (
            <div
              key={link.id}
              className="flex items-center gap-3 bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2.5"
            >
              <Icon size={18} className="shrink-0 text-neutral-400" />
              <div className="flex-1 min-w-0">
                <input
                  value={link.label ?? ""}
                  onChange={(e) => updateLabel(link.id, e.target.value)}
                  placeholder={getPlatformLabel(link.platform as any)}
                  className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-500"
                />
                <p className="text-xs text-neutral-500 truncate">{link.url}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => moveLink(link.id, -1)}
                  disabled={i === 0}
                  className="text-neutral-500 hover:text-white disabled:opacity-20 px-1"
                >
                  ↑
                </button>
                <button
                  onClick={() => moveLink(link.id, 1)}
                  disabled={i === sorted.length - 1}
                  className="text-neutral-500 hover:text-white disabled:opacity-20 px-1"
                >
                  ↓
                </button>
                <button
                  onClick={() => removeLink(link.id)}
                  className="text-red-400/70 hover:text-red-400 px-1 text-sm"
                >
                  ✕
                </button>
              </div>
            </div>
          );
        })}
        {sorted.length === 0 && (
          <p className="text-sm text-neutral-500 text-center py-4">No links yet</p>
        )}
      </div>
    </div>
  );
}
