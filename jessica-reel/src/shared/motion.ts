import {Easing, interpolate, spring} from 'remotion';

export const easeInOut = Easing.bezier(0.45, 0, 0.2, 1);
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);

/** Clamped interpolation from `from` to `to` between frames a..b. */
export const tween = (f: number, a: number, b: number, from = 0, to = 1, easing = easeInOut) =>
  interpolate(f, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});

/** Springy 0→1 starting at frame `at`. */
export const pop = (f: number, at: number, fps = 30, damping = 13, stiffness = 150) =>
  spring({frame: f - at, fps, config: {damping, stiffness, mass: 0.8}});

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
