import {
  FaTiktok,
  FaInstagram,
  FaSnapchat,
  FaXTwitter,
  FaGithub,
  FaMedium,
  FaGlobe,
  FaLink,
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
