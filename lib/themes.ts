import { PfpShape } from "./pfpShapes";
import { StintId } from "./stints";
import { LoadAnimationId } from "./loadAnimations";
import { ButtonShape } from "@/components/LinkButton";

export type ThemeId =
  | "blackout"
  | "paperwhite"
  | "citrusburst"
  | "bubblegum"
  | "static"
  | "terracotta"
  | "deepsea"
  | "sunfade"
  | "mono"
  | "peachpunch"
  | "royalvelvet"
  | "arcade"
  | "sandstorm"
  | "glacier"
  | "midnight_bloom"
  | "solaris";

export interface ThemeOutfit {
  pfpShape: PfpShape;
  pfpFrameThickness: number;
  pfpFrameGlow: boolean;
  buttonShape: ButtonShape;
  buttonGlass: boolean;
  stintId: StintId;
  loadAnimationId: LoadAnimationId;
}

export interface Theme {
  id: ThemeId;
  label: string;
  background: string;
  text: string;
  subtext: string;
  accent: string;
  surface: string;
  surfaceBorder: string;
  noise?: boolean;
  outfit: ThemeOutfit;
}

export const THEMES: Record<ThemeId, Theme> = {
  blackout: {
    id: "blackout",
    label: "Blackout",
    background: "#050505",
    text: "#ffffff",
    subtext: "#a3a3a3",
    accent: "#d4ff4f",
    surface: "#161616",
    surfaceBorder: "#2a2a2a",
    outfit: {
      pfpShape: "circle",
      pfpFrameThickness: 5,
      pfpFrameGlow: true,
      buttonShape: "rounded",
      buttonGlass: false,
      stintId: "twinkling_cross",
      loadAnimationId: "fade",
    },
  },
  paperwhite: {
    id: "paperwhite",
    label: "Paperwhite",
    background: "#f7f5f0",
    text: "#1a1816",
    subtext: "#6b6560",
    accent: "#ff4d2e",
    surface: "#ffffff",
    surfaceBorder: "#e8e4db",
    outfit: {
      pfpShape: "rounded-square",
      pfpFrameThickness: 3,
      pfpFrameGlow: false,
      buttonShape: "rectangle",
      buttonGlass: false,
      stintId: "floating_dots",
      loadAnimationId: "slide_up",
    },
  },
  citrusburst: {
    id: "citrusburst",
    label: "Citrus Burst",
    background: "linear-gradient(160deg, #ffe000 0%, #ff8a00 55%, #00c853 100%)",
    text: "#0d1b02",
    subtext: "#1b3409",
    accent: "#0d1b02",
    surface: "#fffbe6",
    surfaceBorder: "#ffd400",
    outfit: {
      pfpShape: "hexagon",
      pfpFrameThickness: 8,
      pfpFrameGlow: true,
      buttonShape: "pill",
      buttonGlass: false,
      stintId: "cascading_blocks",
      loadAnimationId: "bounce_in",
    },
  },
  bubblegum: {
    id: "bubblegum",
    label: "Bubblegum",
    background: "linear-gradient(160deg, #ff6ec7 0%, #ff2fb0 45%, #8e2de2 100%)",
    text: "#ffffff",
    subtext: "#ffd6f2",
    accent: "#ffe600",
    surface: "#3a0e4d",
    surfaceBorder: "#6a1b9a",
    outfit: {
      pfpShape: "circle",
      pfpFrameThickness: 7,
      pfpFrameGlow: true,
      buttonShape: "pill",
      buttonGlass: true,
      stintId: "bubble_constant",
      loadAnimationId: "scale_in",
    },
  },
  static: {
    id: "static",
    label: "Static",
    background: "#18181a",
    text: "#f0f0f2",
    subtext: "#9c9ca3",
    accent: "#00e5ff",
    surface: "#232326",
    surfaceBorder: "#35353a",
    noise: true,
    outfit: {
      pfpShape: "square",
      pfpFrameThickness: 4,
      pfpFrameGlow: false,
      buttonShape: "square",
      buttonGlass: false,
      stintId: "glitch_square",
      loadAnimationId: "blur_in",
    },
  },
  terracotta: {
    id: "terracotta",
    label: "Terracotta",
    background: "linear-gradient(160deg, #c1440e 0%, #7a2b0a 100%)",
    text: "#fff3e6",
    subtext: "#ffd7b3",
    accent: "#ffb347",
    surface: "#8f3410",
    surfaceBorder: "#b8501a",
    outfit: {
      pfpShape: "rounded-square",
      pfpFrameThickness: 6,
      pfpFrameGlow: true,
      buttonShape: "rounded",
      buttonGlass: false,
      stintId: "folding_origami",
      loadAnimationId: "rotate_in",
    },
  },
  deepsea: {
    id: "deepsea",
    label: "Deep Sea",
    background: "linear-gradient(180deg, #001220 0%, #00314d 60%, #005f73 100%)",
    text: "#e6fbff",
    subtext: "#7fdbff",
    accent: "#00ffc8",
    surface: "#00253d",
    surfaceBorder: "#004d6e",
    outfit: {
      pfpShape: "circle",
      pfpFrameThickness: 6,
      pfpFrameGlow: true,
      buttonShape: "pill",
      buttonGlass: true,
      stintId: "pulsing_wave",
      loadAnimationId: "blur_in",
    },
  },
  sunfade: {
    id: "sunfade",
    label: "Sunfade",
    background: "linear-gradient(160deg, #ff5f6d 0%, #ff9a44 55%, #ffc93c 100%)",
    text: "#3a0d02",
    subtext: "#5c1a0a",
    accent: "#3a0d02",
    surface: "#fff0d9",
    surfaceBorder: "#ffb26b",
    outfit: {
      pfpShape: "circle",
      pfpFrameThickness: 5,
      pfpFrameGlow: false,
      buttonShape: "rounded",
      buttonGlass: false,
      stintId: "floating_dots",
      loadAnimationId: "slide_down",
    },
  },
  mono: {
    id: "mono",
    label: "Mono",
    background: "#dcdcdc",
    text: "#0a0a0a",
    subtext: "#4a4a4a",
    accent: "#0a0a0a",
    surface: "#ffffff",
    surfaceBorder: "#b0b0b0",
    outfit: {
      pfpShape: "square",
      pfpFrameThickness: 3,
      pfpFrameGlow: false,
      buttonShape: "rectangle",
      buttonGlass: false,
      stintId: "diamond_rotate",
      loadAnimationId: "fade",
    },
  },
  peachpunch: {
    id: "peachpunch",
    label: "Peach Punch",
    background: "linear-gradient(160deg, #120014 0%, #4a0e3d 60%, #ff2d78 130%)",
    text: "#ffe9f2",
    subtext: "#ff9ec4",
    accent: "#39ff14",
    surface: "#2a0a24",
    surfaceBorder: "#5c1650",
    noise: true,
    outfit: {
      pfpShape: "diamond",
      pfpFrameThickness: 7,
      pfpFrameGlow: true,
      buttonShape: "pill",
      buttonGlass: true,
      stintId: "swirling_vortex",
      loadAnimationId: "flip_in",
    },
  },
  royalvelvet: {
    id: "royalvelvet",
    label: "Royal Velvet",
    background: "linear-gradient(160deg, #1a0033 0%, #3d0066 55%, #5c0099 100%)",
    text: "#f5e6ff",
    subtext: "#c9a3e6",
    accent: "#ffd700",
    surface: "#2b0052",
    surfaceBorder: "#4d0080",
    outfit: {
      pfpShape: "diamond",
      pfpFrameThickness: 8,
      pfpFrameGlow: true,
      buttonShape: "rounded",
      buttonGlass: false,
      stintId: "orbiting_rings",
      loadAnimationId: "curtain",
    },
  },
  arcade: {
    id: "arcade",
    label: "Arcade",
    background: "linear-gradient(160deg, #0d0221 0%, #190644 50%, #2e0854 100%)",
    text: "#00ffea",
    subtext: "#ff00e5",
    accent: "#ffe600",
    surface: "#190644",
    surfaceBorder: "#3d0f7a",
    noise: true,
    outfit: {
      pfpShape: "square",
      pfpFrameThickness: 6,
      pfpFrameGlow: true,
      buttonShape: "square",
      buttonGlass: false,
      stintId: "spinning_gear",
      loadAnimationId: "bounce_in",
    },
  },
  sandstorm: {
    id: "sandstorm",
    label: "Sandstorm",
    background: "linear-gradient(160deg, #e8c88a 0%, #c9974f 55%, #8a5a2b 100%)",
    text: "#2b1a0a",
    subtext: "#5c4020",
    accent: "#8a2b0a",
    surface: "#f5e6c8",
    surfaceBorder: "#c9974f",
    outfit: {
      pfpShape: "hexagon",
      pfpFrameThickness: 5,
      pfpFrameGlow: false,
      buttonShape: "rectangle",
      buttonGlass: false,
      stintId: "cascading_blocks",
      loadAnimationId: "slide_up",
    },
  },
  glacier: {
    id: "glacier",
    label: "Glacier",
    background: "linear-gradient(160deg, #e0f7ff 0%, #a8d8ea 55%, #6fb8d9 100%)",
    text: "#04293a",
    subtext: "#1a5276",
    accent: "#00b4d8",
    surface: "#ffffff",
    surfaceBorder: "#a8d8ea",
    outfit: {
      pfpShape: "circle",
      pfpFrameThickness: 4,
      pfpFrameGlow: true,
      buttonShape: "pill",
      buttonGlass: true,
      stintId: "pulsing_wave",
      loadAnimationId: "scale_in",
    },
  },
  midnight_bloom: {
    id: "midnight_bloom",
    label: "Midnight Bloom",
    background: "linear-gradient(160deg, #0a1128 0%, #1c2f5e 50%, #3d1e6d 100%)",
    text: "#e8e8ff",
    subtext: "#a8a8d9",
    accent: "#ff6ec7",
    surface: "#1c2f5e",
    surfaceBorder: "#3d1e6d",
    outfit: {
      pfpShape: "circle",
      pfpFrameThickness: 6,
      pfpFrameGlow: true,
      buttonShape: "rounded",
      buttonGlass: true,
      stintId: "morphing_blob",
      loadAnimationId: "blur_in",
    },
  },
  solaris: {
    id: "solaris",
    label: "Solaris",
    background: "linear-gradient(160deg, #ff4e00 0%, #ec9f05 55%, #ffde59 100%)",
    text: "#2b0a00",
    subtext: "#5c2400",
    accent: "#2b0a00",
    surface: "#fff3d6",
    surfaceBorder: "#ec9f05",
    outfit: {
      pfpShape: "hexagon",
      pfpFrameThickness: 7,
      pfpFrameGlow: true,
      buttonShape: "pill",
      buttonGlass: false,
      stintId: "waving_ribbon",
      loadAnimationId: "rotate_in",
    },
  },
};

export const THEME_LIST = Object.values(THEMES);

export function getTheme(id: ThemeId): Theme {
  return THEMES[id] ?? THEMES.blackout;
}

export function randomThemeId(): ThemeId {
  const ids = Object.keys(THEMES) as ThemeId[];
  return ids[Math.floor(Math.random() * ids.length)];
}
