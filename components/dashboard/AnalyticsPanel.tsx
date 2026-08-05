"use client";

import { apiFetch } from "@/lib/apiClient";

import { useEffect, useState } from "react";

interface LinkStat {
  id: string;
  platform: string;
  label?: string;
  url: string;
  clickCount: number;
}

export default function AnalyticsPanel() {
  const [data, setData] = useState<{ pageViewCount: number; totalClicks: number; links: LinkStat[] } | null>(null);

  useEffect(() => {
    apiFetch("/api/analytics/me")
      .then((res) => res.json())
      .then((d) => setData(d));
  }, []);

  if (!data) return <p className="text-sm text-neutral-500">Loading...</p>;

  const maxClicks = Math.max(1, ...data.links.map((l) => l.clickCount));

  return (
    <div className="space-y-4">
      <div className="flex gap-6">
        <div>
          <p className="text-2xl font-bold">{data.pageViewCount}</p>
          <p className="text-xs text-neutral-500">Page views</p>
        </div>
        <div>
          <p className="text-2xl font-bold">{data.totalClicks}</p>
          <p className="text-xs text-neutral-500">Total link clicks</p>
        </div>
      </div>

      <div className="space-y-2">
        {data.links.map((l) => (
          <div key={l.id} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-neutral-300">{l.label || l.platform}</span>
              <span className="text-neutral-500">{l.clickCount}</span>
            </div>
            <div className="h-1.5 bg-neutral-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#39ff14] rounded-full"
                style={{ width: `${(l.clickCount / maxClicks) * 100}%` }}
              />
            </div>
          </div>
        ))}
        {data.links.length === 0 && (
          <p className="text-xs text-neutral-500">No links yet.</p>
        )}
      </div>

      <p className="text-[11px] text-neutral-600">
        Visible only to you. Never shown on your public page.
      </p>
    </div>
  );
}
