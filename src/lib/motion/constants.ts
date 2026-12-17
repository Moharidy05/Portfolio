export const DAMP = 8;
export const MAX_TILT_DEG = 5;
export const MAX_TILT_RAD = (MAX_TILT_DEG * Math.PI) / 180;
export const PULSE_FPS = 30;
export const HOVER_SETTLE_MS = 300;
export const SWAP_CUT_MS = 100;
export const SWAP_DRAW_MS = 260;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
