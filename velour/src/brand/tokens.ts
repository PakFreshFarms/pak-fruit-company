// VELOUR brand + format tokens. Every template reads from here so the whole
// library stays visually consistent.

export const FORMAT = {
  width: 1080,
  height: 1920,
  fps: 30,
} as const;

export const COLORS = {
  black: '#0E0E0E',
  charcoal: '#1A1A1A',
  cream: '#F5F0E8',
  gold: '#C9A961',
  // A lighter gold used only inside the light sweep highlight.
  goldLight: '#E9D9AE',
} as const;

// Instagram Reels safe zone. Nothing important may sit outside this box.
export const SAFE = {
  top: 250,
  bottom: 350,
  side: 80,
} as const;

export const SAFE_BOX = {
  left: SAFE.side,
  right: FORMAT.width - SAFE.side,
  top: SAFE.top,
  bottom: FORMAT.height - SAFE.bottom,
  width: FORMAT.width - SAFE.side * 2,
  height: FORMAT.height - SAFE.top - SAFE.bottom,
} as const;

// Vertical anchor points (centre of a text line) inside the safe zone.
export const TEXT_ANCHORS = {
  // Lower third: sits over the bottom gradient, well above the IG caption area.
  lower: 1330,
  // Optical centre for typography-only scenes (slightly above true centre).
  center: 930,
  upper: 520,
} as const;

export const TYPE = {
  headlineSize: 90,
  headlineSizeTypography: 108,
  headlineTracking: '0.005em',
  labelSize: 24,
  labelTracking: '0.34em',
} as const;

// Motion language. Kept in one place so every reel moves the same way.
export const MOTION = {
  textRevealSec: 1.0,
  textFadeOutSec: 0.7,
  textDriftPx: 16,
  textBlurPx: 10,
  kenBurns: [1.0, 1.06] as [number, number],
} as const;
