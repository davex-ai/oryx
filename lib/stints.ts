export type StintId =
  | "floating_dots"
  | "bubble_constant"
  | "diamond_rotate"
  | "cascading_blocks"
  | "orbiting_rings"
  | "morphing_blob"
  | "spinning_gear"
  | "pulsing_wave"
  | "folding_origami"
  | "glitch_square"
  | "twinkling_cross"
  | "swirling_vortex"
  | "waving_ribbon";

export interface StintDef {
  id: StintId;
  label: string;
}

export const STINT_LIST: StintDef[] = [
  { id: "floating_dots", label: "Floating dots" },
  { id: "bubble_constant", label: "Bubble constant" },
  { id: "diamond_rotate", label: "Rotating diamonds" },
  { id: "cascading_blocks", label: "Cascading blocks" },
  { id: "orbiting_rings", label: "Orbiting rings" },
  { id: "morphing_blob", label: "Morphing blob" },
  { id: "spinning_gear", label: "Spinning gear" },
  { id: "pulsing_wave", label: "Pulsing wave" },
  { id: "folding_origami", label: "Folding origami" },
  { id: "glitch_square", label: "Glitch square" },
  { id: "twinkling_cross", label: "Twinkling cross" },
  { id: "swirling_vortex", label: "Swirling vortex" },
  { id: "waving_ribbon", label: "Waving ribbon" },
];

export function randomStintId(): StintId {
  return STINT_LIST[Math.floor(Math.random() * STINT_LIST.length)].id;
}
