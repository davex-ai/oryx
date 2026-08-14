import {
  FaTiktok,
  FaInstagram,
  FaSnapchat,
  FaXTwitter,
  FaGithub,
  FaMedium,
  FaGlobe,
  FaLink,
  FaSpotify,
  FaYoutube,
  FaLinkedin,
  FaFacebook,
  FaPinterest,
  FaThreads,
  FaDiscord,
  FaTwitch,
  FaReddit,
  FaTelegram,
  FaWhatsapp,
} from "react-icons/fa6";
import { SiHuggingface } from "react-icons/si";
import type { IconType } from "react-icons";

export type PlatformKey =
  | "tiktok"
  | "instagram"
  | "snapchat"
  | "x"
  | "github"
  | "medium"
  | "huggingface"
  | "spotify"
  | "youtube"
  | "linkedin"
  | "facebook"
  | "pinterest"
  | "threads"
  | "discord"
  | "twitch"
  | "reddit"
  | "telegram"
  | "whatsapp"
  | "portfolio"
  | "custom";

interface PlatformDef {
  key: PlatformKey;
  label: string;
  icon: IconType;
  match: RegExp[];
}

const PLATFORM_DEFS: PlatformDef[] = [
  { key: "tiktok", label: "TikTok", icon: FaTiktok, match: [/tiktok\.com/i] },
  { key: "instagram", label: "Instagram", icon: FaInstagram, match: [/instagram\.com/i] },
  { key: "snapchat", label: "Snapchat", icon: FaSnapchat, match: [/snapchat\.com/i] },
  { key: "x", label: "X", icon: FaXTwitter, match: [/(?:twitter|x)\.com/i] },
  { key: "github", label: "GitHub", icon: FaGithub, match: [/github\.com/i] },
  { key: "medium", label: "Medium", icon: FaMedium, match: [/medium\.com/i] },
  {
    key: "huggingface",
    label: "Hugging Face",
    icon: SiHuggingface,
    match: [/huggingface\.co/i],
  },
  { key: "spotify", label: "Spotify", icon: FaSpotify, match: [/spotify\.com/i] },
  { key: "youtube", label: "YouTube", icon: FaYoutube, match: [/(?:youtube\.com|youtu\.be)/i] },
  { key: "linkedin", label: "LinkedIn", icon: FaLinkedin, match: [/linkedin\.com/i] },
  { key: "facebook", label: "Facebook", icon: FaFacebook, match: [/facebook\.com|fb\.com/i] },
  { key: "pinterest", label: "Pinterest", icon: FaPinterest, match: [/pinterest\.com/i] },
  { key: "threads", label: "Threads", icon: FaThreads, match: [/threads\.net/i] },
  { key: "discord", label: "Discord", icon: FaDiscord, match: [/discord\.(?:gg|com)/i] },
  { key: "twitch", label: "Twitch", icon: FaTwitch, match: [/twitch\.tv/i] },
  { key: "reddit", label: "Reddit", icon: FaReddit, match: [/reddit\.com/i] },
  { key: "telegram", label: "Telegram", icon: FaTelegram, match: [/(?:telegram\.org|t\.me)/i] },
  { key: "whatsapp", label: "WhatsApp", icon: FaWhatsapp, match: [/(?:whatsapp\.com|wa\.me)/i] },
];

export function detectPlatform(url: string): { key: PlatformKey; label: string } {
  for (const def of PLATFORM_DEFS) {
    if (def.match.some((re) => re.test(url))) {
      return { key: def.key, label: def.label };
    }
  }
  try {
    const u = new URL(url);
    const knownHosts = PLATFORM_DEFS.flatMap((d) => d.match);
    const isKnown = knownHosts.some((re) => re.test(u.hostname));
    if (!isKnown) return { key: "portfolio", label: "Website" };
  } catch {
  }
  return { key: "custom", label: "Link" };
}

export function getPlatformIcon(key: PlatformKey): IconType {
  if (key === "portfolio") return FaGlobe;
  if (key === "custom") return FaLink;
  const def = PLATFORM_DEFS.find((d) => d.key === key);
  return def?.icon ?? FaLink;
}

export function getPlatformLabel(key: PlatformKey): string {
  if (key === "portfolio") return "Website";
  if (key === "custom") return "Link";
  const def = PLATFORM_DEFS.find((d) => d.key === key);
  return def?.label ?? "Link";
}

/**
 * Derives a human-friendly default label straight from a URL's hostname,
 * e.g. "https://medium.com/@davex.ai" -> "Medium", "https://open.spotify.com/..." -> "Spotify".
 * Used as the fallback shown/stored when the user hasn't set a custom label.
 */
export function labelFromUrl(url: string): string {
  try {
    const { hostname } = new URL(url);
    // strip a leading "www." and any subdomain like "open." in open.spotify.com
    const parts = hostname.replace(/^www\./i, "").split(".");
    // take the first segment before the first remaining "." as requested
    const word = parts[0] || hostname;
    return word.charAt(0).toUpperCase() + word.slice(1);
  } catch {
    return "Link";
  }
}

/**
 * Preferred display label for a link: known platform label if detected,
 * otherwise the word derived from the URL itself.
 */
export function getDefaultLabel(key: PlatformKey, url: string): string {
  if (key === "portfolio" || key === "custom") return labelFromUrl(url);
  return getPlatformLabel(key);
}
