"use client";

import { useEffect, useRef, useState } from "react";

export default function LoadMusicPlayer({ url, volume }: { url: string; volume: number }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (started || !audioRef.current) return;

    function tryPlay() {
      if (!audioRef.current || started) return;
      audioRef.current.volume = volume;
      audioRef.current
        .play()
        .then(() => setStarted(true))
        .catch(() => {});
    }

    tryPlay();

    const onInteract = () => {
      tryPlay();
    };

    window.addEventListener("click", onInteract, { once: true });
    window.addEventListener("touchstart", onInteract, { once: true });
    window.addEventListener("keydown", onInteract, { once: true });

    return () => {
      window.removeEventListener("click", onInteract);
      window.removeEventListener("touchstart", onInteract);
      window.removeEventListener("keydown", onInteract);
    };
  }, [started, volume]);

  if (!url) return null;

  return (
    <>
      <audio ref={audioRef} src={url} loop />
      <button
        onClick={() => {
          if (!audioRef.current) return;
          const next = !muted;
          audioRef.current.muted = next;
          setMuted(next);
        }}
        className="fixed bottom-4 right-4 z-20 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm text-white text-sm flex items-center justify-center"
        aria-label={muted ? "Unmute" : "Mute"}
      >
        {muted ? "🔇" : "🔊"}
      </button>
    </>
  );
}
