import React from 'react';
import { AbsoluteFill, interpolate, Easing, useCurrentFrame } from 'remotion';

/**
 * A very soft, warm light leak that drifts across frame during a transition.
 * `center` is the frame where it peaks, `span` its total length in frames.
 * Peak opacity is deliberately low: it should be felt more than seen.
 */
export const LightLeak: React.FC<{
  center: number;
  span: number;
  seed?: number;
  peak?: number;
}> = ({ center, span, seed = 0, peak = 0.26 }) => {
  const frame = useCurrentFrame();
  const t = (frame - (center - span / 2)) / span; // 0..1 across the leak
  if (t < 0 || t > 1) return null;
  const opacity = interpolate(t, [0, 0.5, 1], [0, peak, 0], {
    easing: Easing.inOut(Easing.sin),
  });
  const fromLeft = seed % 2 === 0;
  const x = interpolate(t, [0, 1], fromLeft ? [-10, 70] : [110, 30]);
  const y = 30 + ((seed * 23) % 40);
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'screen', opacity }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 70% 45% at ${x}% ${y}%, rgba(255,176,96,0.85) 0%, rgba(232,120,60,0.45) 35%, rgba(120,40,10,0) 70%)`,
          filter: 'blur(40px)',
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 30% 60% at ${x + (fromLeft ? 12 : -12)}% ${
            y + 10
          }%, rgba(255,214,150,0.55) 0%, rgba(255,160,80,0) 70%)`,
          filter: 'blur(60px)',
        }}
      />
    </AbsoluteFill>
  );
};
