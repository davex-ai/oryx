"use client";

import { apiFetch } from "@/lib/apiClient";

import { useState } from "react";
import type { CollageImageItem } from "@/lib/useProfile";

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

const LAYOUTS = [
  { id: "grid", label: "Grid" },
  { id: "masonry", label: "Masonry" },
  { id: "stack", label: "Stack" },
  { id: "filmstrip", label: "Filmstrip" },
] as const;

export default function CollageEditor({
  layout,
  images,
  onChange,
}: {
  layout: string;
  images: CollageImageItem[];
  onChange: (data: { layout: string; images: CollageImageItem[] }) => void;
}) {
  const [uploading, setUploading] = useState(false);

  async function handleUpload(files: FileList) {
    if (images.length + files.length > 12) {
      alert("Max 12 collage images");
      return;
    }
    setUploading(true);
    try {
      const uploaded: CollageImageItem[] = [];
      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("kind", "collage");
        const res = await apiFetch("/api/upload", { method: "POST", body: formData });
        const data = await res.json();
        if (res.ok) {
          uploaded.push({ id: uid(), url: data.url, order: images.length + uploaded.length });
        }
      }
      onChange({ layout, images: [...images, ...uploaded] });
    } finally {
      setUploading(false);
    }
  }

  function removeImage(id: string) {
    onChange({
      layout,
      images: images.filter((i) => i.id !== id).map((i, idx) => ({ ...i, order: idx })),
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {LAYOUTS.map((l) => (
          <button
            key={l.id}
            onClick={() => onChange({ layout: l.id, images })}
            className={`px-3 py-1.5 rounded-lg text-xs border ${
              layout === l.id
                ? "border-[#39ff14] bg-neutral-900"
                : "border-neutral-800 text-neutral-400"
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>

      <label className="block">
        <span className="text-xs text-neutral-400">Add photos</span>
        <input
          type="file"
          accept="image/*"
          multiple
          className="mt-1 block w-full text-xs text-neutral-400 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-neutral-800 file:text-white file:text-xs"
          onChange={(e) => e.target.files && handleUpload(e.target.files)}
          disabled={uploading}
        />
      </label>
      {uploading && <p className="text-xs text-neutral-500">Uploading...</p>}

      <div className="grid grid-cols-4 gap-2">
        {images
          .sort((a, b) => a.order - b.order)
          .map((img) => (
            <div key={img.id} className="relative aspect-square rounded-lg overflow-hidden group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.url} alt="" className="w-full h-full object-cover" />
              <button
                onClick={() => removeImage(img.id)}
                className="absolute top-1 right-1 bg-black/70 rounded-full w-5 h-5 text-xs opacity-0 group-hover:opacity-100 transition"
              >
                ✕
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}
