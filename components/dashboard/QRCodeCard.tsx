"use client";

import { QRCodeSVG } from "qrcode.react";

export default function QRCodeCard({ username }: { username: string }) {
  const appUrl = typeof window !== "undefined" ? window.location.origin : "";
  const fullUrl = `${appUrl}/${username}`;

  function download() {
    const svg = document.getElementById("oryx-qr-svg");
    if (!svg) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);
    const blob = new Blob([source], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `oryx-${username}-qr.svg`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="bg-white p-4 rounded-xl">
        <QRCodeSVG id="oryx-qr-svg" value={fullUrl} size={160} />
      </div>
      <p className="text-xs text-neutral-400">{fullUrl}</p>
      <button
        onClick={download}
        className="text-xs px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700"
      >
        Download QR
      </button>
    </div>
  );
}
