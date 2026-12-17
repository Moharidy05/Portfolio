import { DAMP } from './constants';

/**
 * Critically damped exponential interpolation per frame.
 */
export function stepDamp(current: number, target: number, dt: number, damp = DAMP): number {
  const alpha = 1 - Math.exp(-damp * Math.min(Math.max(dt, 0), 0.1));
  return current + (target - current) * alpha;
}

/**
 * Approximation of cubic-bezier(0.2, 0.8, 0.2, 1) (--ease-swift) for JS timelines.
 */
export function easeSwift(t: number): number {
  const clamped = Math.min(Math.max(t, 0), 1);
  return 1 - Math.pow(1 - clamped, 3);
}
