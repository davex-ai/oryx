export type LoadAnimationId =
  | "fade"
  | "slide_up"
  | "slide_down"
  | "scale_in"
  | "stagger_in"
  | "blur_in"
  | "rotate_in"
  | "bounce_in"
  | "flip_in"
  | "curtain";

export interface LoadAnimationDef {
  id: LoadAnimationId;
  label: string;
  className: string;
}

export const LOAD_ANIMATIONS: LoadAnimationDef[] = [
  { id: "fade", label: "Fade in", className: "oryx-load-fade" },
  { id: "slide_up", label: "Slide up", className: "oryx-load-slide-up" },
  { id: "slide_down", label: "Slide down", className: "oryx-load-slide-down" },
  { id: "scale_in", label: "Scale in", className: "oryx-load-scale" },
  { id: "stagger_in", label: "Stagger in", className: "oryx-load-stagger" },
  { id: "blur_in", label: "Blur in", className: "oryx-load-blur" },
  { id: "rotate_in", label: "Rotate in", className: "oryx-load-rotate" },
  { id: "bounce_in", label: "Bounce in", className: "oryx-load-bounce" },
  { id: "flip_in", label: "Flip in", className: "oryx-load-flip" },
  { id: "curtain", label: "Curtain reveal", className: "oryx-load-curtain" },
];

export function getLoadAnimation(id: LoadAnimationId): LoadAnimationDef {
  return LOAD_ANIMATIONS.find((a) => a.id === id) ?? LOAD_ANIMATIONS[0];
}

export function randomLoadAnimationId(): LoadAnimationId {
  return LOAD_ANIMATIONS[Math.floor(Math.random() * LOAD_ANIMATIONS.length)].id;
}
