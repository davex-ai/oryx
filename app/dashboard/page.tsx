"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useProfile } from "@/lib/useProfile";
import LinksEditor from "@/components/dashboard/LinksEditor";
import ThemePicker from "@/components/dashboard/ThemePicker";
import BackgroundPicker from "@/components/dashboard/BackgroundPicker";
import PfpShapePicker from "@/components/dashboard/PfpShapePicker";
import PfpFrameEditor from "@/components/dashboard/PfpFrameEditor";
import ButtonStyleEditor from "@/components/dashboard/ButtonStyleEditor";
import CollageEditor from "@/components/dashboard/CollageEditor";
import StintPicker from "@/components/dashboard/StintPicker";
import LoadAnimationPicker from "@/components/dashboard/LoadAnimationPicker";
import QRCodeCard from "@/components/dashboard/QRCodeCard";
import AnalyticsPanel from "@/components/dashboard/AnalyticsPanel";
import LayoutCanvas from "@/components/dashboard/LayoutCanvas";
import { PfpUploader, VideoUploader, MusicUploader } from "@/components/dashboard/MediaUploaders";
import type { ThemeId } from "@/lib/themes";
import type { PfpShape } from "@/lib/pfpShapes";
import type { StintId } from "@/lib/stints";
import type { LoadAnimationId } from "@/lib/loadAnimations";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="bg-neutral-900/40 border border-neutral-800 rounded-2xl p-5 space-y-4">
      <h2 className="text-sm font-semibold text-neutral-300">{title}</h2>
      {children}
    </section>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const { profile, loading, error, saving, update } = useProfile();

  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [username, setUsername] = useState("");
  const [usernameMsg, setUsernameMsg] = useState("");

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName || "");
      setBio(profile.bio || "");
      setUsername(profile.username || "");
    }
  }, [profile]);

  if (loading) {
    return <div className="p-8 text-neutral-400 text-sm">Loading your page...</div>;
  }

  if (error || !profile) {
    return (
      <div className="p-8 text-red-400 text-sm">
        {error || "Something went wrong loading your profile."}
      </div>
    );
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }

  async function saveBasics() {
    const res = await update({ displayName, bio });
    if (!res.ok) alert(res.error);
  }

  async function saveUsername() {
    const res = await update({ username });
    setUsernameMsg(res.ok ? "Saved ✓" : res.error || "Failed");
    setTimeout(() => setUsernameMsg(""), 2500);
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Your page</h1>
          <a
            href={`/${profile.username}`}
            target="_blank"
            className="text-sm text-[#39ff14] underline"
          >
            /{profile.username} →
          </a>
        </div>
        <button
          onClick={handleLogout}
          className="text-sm text-neutral-400 hover:text-white"
        >
          Log out
        </button>
      </div>

      <Section title="Username">
        <div className="flex gap-2">
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="flex-1 rounded-xl bg-neutral-900 border border-neutral-800 px-4 py-2.5 text-sm outline-none focus:border-[#39ff14]"
          />
          <button
            onClick={saveUsername}
            className="rounded-xl bg-neutral-800 px-4 text-sm hover:bg-neutral-700"
          >
            Save
          </button>
        </div>
        {usernameMsg && <p className="text-xs text-neutral-400">{usernameMsg}</p>}
      </Section>

      <Section title="Profile basics">
        <div className="space-y-3">
          <PfpUploader
            value={profile.pfpUrl}
            onChange={(url) => update({ pfpUrl: url })}
          />
          <input
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="Display name"
            className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-4 py-2.5 text-sm outline-none focus:border-[#39ff14]"
          />
          <input
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="One-line intro"
            maxLength={160}
            className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-4 py-2.5 text-sm outline-none focus:border-[#39ff14]"
          />
          <button
            onClick={saveBasics}
            disabled={saving}
            className="rounded-xl bg-[#39ff14] text-black font-semibold px-4 py-2 text-sm disabled:opacity-50"
          >
            Save
          </button>
        </div>
      </Section>

      <Section title="Profile picture shape">
        <PfpShapePicker
          value={profile.pfpShape as PfpShape}
          onChange={(shape) => update({ pfpShape: shape })}
        />
      </Section>

      <Section title="Profile picture frame">
        <PfpFrameEditor
          value={profile.pfpFrame}
          onChange={(frame) => update({ pfpFrame: frame })}
        />
      </Section>

      <Section title="Theme">
        <ThemePicker
          value={profile.themeId as ThemeId}
          onChange={(id) => update({ themeId: id })}
        />
      </Section>

      <Section title="Background">
        <BackgroundPicker
          value={profile.background}
          onChange={(bg) => update({ background: bg })}
        />
      </Section>

      <Section title="Animated background effect">
        <StintPicker
          value={profile.stintId as StintId | null}
          onChange={(id) => update({ stintId: id as any })}
        />
      </Section>

      <Section title="Page load animation">
        <LoadAnimationPicker
          value={profile.loadAnimationId as LoadAnimationId}
          onChange={(id) => update({ loadAnimationId: id })}
        />
      </Section>

      <Section title="Link buttons">
        <ButtonStyleEditor
          value={profile.buttonStyle}
          onChange={(style) => update({ buttonStyle: style })}
        />
      </Section>

      <Section title="Links">
        <LinksEditor links={profile.links} onChange={(links) => update({ links })} />
      </Section>

      <Section title="Flagship video">
        <VideoUploader
          value={profile.flagshipVideoUrl}
          onChange={(url) => update({ flagshipVideoUrl: url })}
        />
      </Section>

      <Section title="Music on page load">
        <MusicUploader
          value={profile.loadMusicUrl}
          volume={profile.loadMusicVolume}
          onChangeUrl={(url) => update({ loadMusicUrl: url })}
          onChangeVolume={(v) => update({ loadMusicVolume: v })}
        />
      </Section>

      <Section title="Photo collage">
        <CollageEditor
          layout={profile.collage.layout}
          images={profile.collage.images}
          onChange={(data) =>
            update({ collage: { layout: data.layout as any, images: data.images } })
          }
        />
      </Section>

      <Section title="Page layout">
        <LayoutCanvas
          mode={profile.layout?.mode ?? "default"}
          positions={profile.layout?.positions ?? {}}
          onChange={(mode, positions) => update({ layout: { mode, positions } })}
        />
      </Section>

      <Section title="Share your page">
        <QRCodeCard username={profile.username} />
      </Section>

      <Section title="Analytics (private)">
        <AnalyticsPanel />
      </Section>
    </div>
  );
}
