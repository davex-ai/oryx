"use client";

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
      const res = await fetch("/api/upload", { method: "POST", body: formData });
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
      const res = await fetch("/api/upload", { method: "POST", body: formData });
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
