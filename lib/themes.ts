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
  | "peachpunch";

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
