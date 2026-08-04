import type { CSSProperties } from "react";

export type PfpShape = "circle" | "square" | "rounded-square" | "diamond" | "hexagon";

export const PFP_SHAPES: PfpShape[] = [
  "circle",
  "square",
  "rounded-square",
  "diamond",
  "hexagon",
];

export function getPfpShapeStyle(shape: PfpShape): CSSProperties {
  switch (shape) {
    case "circle":
      return { borderRadius: "9999px" };
    case "square":
      return { borderRadius: "0px" };
    case "rounded-square":
      return { borderRadius: "20%" };
    case "diamond":
      return { clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" };
    case "hexagon":
      return {
        clipPath:
          "polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)",
      };
    default:
      return { borderRadius: "9999px" };
  }
}

export function randomPfpShape(): PfpShape {
  return PFP_SHAPES[Math.floor(Math.random() * PFP_SHAPES.length)];
}
