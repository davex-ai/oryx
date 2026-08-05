"use client";

import { apiFetch } from "@/lib/apiClient";

import { useState } from "react";

export function PfpUploader({
  value,
  onChange,
}: {
  value: string;
  onChange: (url: string) => void;
}) {
  const [uploading, setUploading] = useState(false);

  async function handleUpload(file: File) {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("kind", "pfp");
      const res = await apiFetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (res.ok) onChange(data.url);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="flex items-center gap-4">
      <div className="w-16 h-16 rounded-full overflow-hidden bg-neutral-800 shrink-0">
        {value && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="w-full h-full object-cover" />
        )}
      </div>
      <label className="text-xs text-neutral-400">
        <span className="inline-block px-3 py-2 rounded-lg bg-neutral-800 cursor-pointer hover:bg-neutral-700">
          {uploading ? "Uploading..." : "Change photo"}
        </span>
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0])}
          disabled={uploading}
        />
      </label>
    </div>
  );
}

export function VideoUploader({
  value,
  onChange,
}: {
  value: string;
  onChange: (url: string) => void;
}) {
  const [uploading, setUploading] = useState(false);

  async function handleUpload(file: File) {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("kind", "video");
      const res = await apiFetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (res.ok) onChange(data.url);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-2">
      {value && (
        <video src={value} controls className="w-full max-h-52 rounded-lg bg-black" />
      )}
      <label className="block">
        <span className="inline-block px-3 py-2 rounded-lg bg-neutral-800 cursor-pointer hover:bg-neutral-700 text-xs">
          {uploading ? "Uploading..." : value ? "Replace video" : "Upload flagship video"}
        </span>
        <input
          type="file"
          accept="video/*"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0])}
          disabled={uploading}
        />
      </label>
      {value && (
        <button onClick={() => onChange("")} className="text-xs text-red-400/70 hover:text-red-400">
          Remove video
        </button>
      )}
    </div>
  );
}

export function MusicUploader({
  value,
  volume,
  onChangeUrl,
  onChangeVolume,
}: {
  value: string;
  volume: number;
  onChangeUrl: (url: string) => void;
  onChangeVolume: (v: number) => void;
}) {
  const [uploading, setUploading] = useState(false);

  async function handleUpload(file: File) {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("kind", "music");
      const res = await apiFetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (res.ok) onChangeUrl(data.url);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-3">
      {value && <audio src={value} controls className="w-full" />}
      <label className="block">
        <span className="inline-block px-3 py-2 rounded-lg bg-neutral-800 cursor-pointer hover:bg-neutral-700 text-xs">
          {uploading ? "Uploading..." : value ? "Replace track" : "Upload load music"}
        </span>
        <input
          type="file"
          accept="audio/*"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0])}
          disabled={uploading}
        />
      </label>
      {value && (
        <>
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs text-neutral-400">Volume</label>
              <span className="text-xs text-neutral-500">{Math.round(volume * 100)}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => onChangeVolume(Number(e.target.value))}
              className="w-full accent-[#39ff14]"
            />
          </div>
          <button onClick={() => onChangeUrl("")} className="text-xs text-red-400/70 hover:text-red-400">
            Remove track
          </button>
          <p className="text-[11px] text-neutral-500">
            Browsers block audio from playing automatically until the visitor interacts with the page (taps/clicks anywhere). This is a browser rule, not something we can bypass.
          </p>
        </>
      )}
    </div>
  );
}
