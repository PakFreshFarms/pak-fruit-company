import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS } from '../brand/tokens';

/**
 * Black field with one slow-drifting pool of warm gold light, like late light
 * moving across a dark wall. Motion is a slow Lissajous path, so there is
 * never a visible loop or a sudden direction change.
 */
export const GoldLightField: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const x = 50 + 20 * Math.sin(t * 0.21 + 0.6);
  const y = 44 + 11 * Math.sin(t * 0.13 + 1.9);
  const x2 = 50 - 22 * Math.sin(t * 0.17 + 2.4);
  const y2 = 62 + 9 * Math.cos(t * 0.11);
  const breathe = 0.85 + 0.15 * Math.sin(t * 0.35);
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 62% 34% at ${x}% ${y}%, rgba(201,169,97,${
            0.23 * breathe
          }) 0%, rgba(201,169,97,0.07) 45%, rgba(201,169,97,0) 75%)`,
          filter: 'blur(30px)',
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 40% 24% at ${x2}% ${y2}%, rgba(214,150,80,0.095) 0%, rgba(214,150,80,0) 70%)`,
          filter: 'blur(50px)',
        }}
      />
    </AbsoluteFill>
  );
};
