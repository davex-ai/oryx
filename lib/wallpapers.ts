export interface WallpaperPreset {
  id: string;
  label: string;
  css: string; // CSS background value
}

export const WALLPAPER_PRESETS: WallpaperPreset[] = [
  {
    id: "grain-dark",
    label: "Grain",
    css: "radial-gradient(circle at 20% 20%, #2a2a2a 0%, #0a0a0a 60%)",
  },
  {
    id: "aurora",
    label: "Aurora",
    css: "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
  },
  {
    id: "candy-stripe",
    label: "Candy",
    css: "repeating-linear-gradient(45deg, #ffd6e8 0px, #ffd6e8 20px, #ffe8f0 20px, #ffe8f0 40px)",
  },
  {
    id: "citrus",
    label: "Citrus",
    css: "linear-gradient(160deg, #fde047 0%, #84cc16 100%)",
  },
  {
    id: "dusk",
    label: "Dusk",
    css: "linear-gradient(160deg, #3b0764 0%, #831843 60%, #9a3412 100%)",
  },
  {
    id: "mesh-blue",
    label: "Mesh",
    css: "radial-gradient(at 0% 0%, #38bdf8 0px, transparent 50%), radial-gradient(at 100% 0%, #818cf8 0px, transparent 50%), radial-gradient(at 100% 100%, #c084fc 0px, transparent 50%), radial-gradient(at 0% 100%, #f472b6 0px, transparent 50%), #0a0a0a",
  },
  {
    id: "concrete",
    label: "Concrete",
    css: "linear-gradient(160deg, #d4d4d4 0%, #a3a3a3 100%)",
  },
  {
    id: "vhs",
    label: "VHS",
    css: "linear-gradient(160deg, #1e1b4b 0%, #4c1d95 50%, #831843 100%)",
  },
];

export function getWallpaper(id: string | null | undefined): WallpaperPreset | null {
  if (!id) return null;
  return WALLPAPER_PRESETS.find((w) => w.id === id) ?? null;
}
