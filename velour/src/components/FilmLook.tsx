import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';

const GRAIN_FRAMES = 12;
const GRAIN_W = 1080;
const GRAIN_H = 1920;

/**
 * Fine animated film grain. Pre-generated monochrome noise plates
 * (public/grain/*.png, built by scripts/make-grain.sh) are cycled at 15 fps,
 * like a real film emulsion. Two passes: an overlay pass that lives in the
 * mid-tones of the footage, and a very faint normal pass so blacks carry grain
 * too (overlay alone disappears on pure black).
 */
export const Grain: React.FC<{ strength?: number }> = ({ strength = 1 }) => {
  const frame = useCurrentFrame();
  const i = Math.floor(frame / 2) % GRAIN_FRAMES;
  // Jitter the plate a few pixels each step so the pattern never repeats visibly.
  const jx = ((i * 37) % 7) - 3;
  const jy = ((i * 53) % 7) - 3;
  const src = staticFile(`grain/grain-${String(i).padStart(2, '0')}.jpg`);
  const common: React.CSSProperties = {
    position: 'absolute',
    left: -4 + jx,
    top: -4 + jy,
    width: GRAIN_W + 8,
    height: GRAIN_H + 8,
    pointerEvents: 'none',
  };
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <Img src={src} style={{ ...common, mixBlendMode: 'overlay', opacity: 0.32 * strength }} />
      <Img src={src} style={{ ...common, mixBlendMode: 'screen', opacity: 0.025 * strength }} />
    </AbsoluteFill>
  );
};

/** Soft optical vignette. */
export const Vignette: React.FC<{ strength?: number }> = ({ strength = 1 }) => (
  <AbsoluteFill
    style={{
      pointerEvents: 'none',
      background: `radial-gradient(ellipse 78% 62% at 50% 47%, rgba(0,0,0,0) 55%, rgba(0,0,0,${
        0.42 * strength
      }) 100%)`,
    }}
  />
);

/**
 * Top and bottom gradients so type always reads without heavy boxes.
 * The bottom one is deeper because headlines sit in the lower third.
 */
export const ReadabilityGradients: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => (
  <AbsoluteFill style={{ pointerEvents: 'none', opacity }}>
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(to bottom, rgba(8,8,8,0.55) 0px, rgba(8,8,8,0.22) 260px, rgba(8,8,8,0) 520px)',
      }}
    />
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(to top, rgba(8,8,8,0.78) 0px, rgba(8,8,8,0.55) 380px, rgba(8,8,8,0.22) 720px, rgba(8,8,8,0) 980px)',
      }}
    />
  </AbsoluteFill>
);
