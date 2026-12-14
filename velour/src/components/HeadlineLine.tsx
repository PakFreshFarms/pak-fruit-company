import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, MOTION, SAFE_BOX, TEXT_ANCHORS, TYPE } from '../brand/tokens';
import { SERIF } from '../brand/fonts';

/** Splits "Arranged *overnight.*" into plain and emphasised runs. */
const parse = (text: string) => {
  const parts: { t: string; em: boolean }[] = [];
  const re = /\*([^*]+)\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push({ t: text.slice(last, m.index), em: false });
    parts.push({ t: m[1], em: true });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ t: text.slice(last), em: false });
  return parts;
};

const easeOut = Easing.bezier(0.22, 0.61, 0.36, 1);
const easeIn = Easing.bezier(0.55, 0, 0.75, 0.45);

/**
 * A single headline. Rendered inside a <Sequence> that spans [in, out].
 * Reveal: fade + 16px upward drift + blur-to-sharp over ~1s.
 * Exit: a calm fade with a hint of softening, finishing before `out`.
 */
export const HeadlineLine: React.FC<{
  text: string;
  durationInFrames: number;
  position?: 'lower' | 'center' | 'upper';
  y?: number;
  size?: number;
}> = ({ text, durationInFrames, position = 'lower', y: yOverride, size = TYPE.headlineSize }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inF = Math.round(MOTION.textRevealSec * fps);
  const outF = Math.round(MOTION.textFadeOutSec * fps);
  const outStart = durationInFrames - outF;

  const reveal = interpolate(frame, [0, inF], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeOut,
  });
  const exit = interpolate(frame, [outStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeIn,
  });

  const opacity = reveal * (1 - exit);
  const y = (1 - reveal) * MOTION.textDriftPx - exit * 6;
  const blur = (1 - reveal) * MOTION.textBlurPx + exit * 4;

  // Clamp into the IG safe zone whatever the config asks for.
  const anchor = Math.min(SAFE_BOX.bottom - size, Math.max(SAFE_BOX.top + size, yOverride ?? TEXT_ANCHORS[position]));
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: SAFE_BOX.left,
          width: SAFE_BOX.width,
          top: anchor,
          transform: `translateY(calc(-50% + ${y}px))`,
          textAlign: 'center',
          opacity,
          filter: `blur(${blur}px)`,
          fontFamily: SERIF,
          fontWeight: 400,
          fontSize: size,
          lineHeight: 1.12,
          letterSpacing: TYPE.headlineTracking,
          color: COLORS.cream,
          textWrap: 'balance',
          // A whisper of shadow for legibility on bright water, never a visible halo.
          textShadow: '0 2px 24px rgba(0,0,0,0.35)',
          fontKerning: 'normal',
          fontFeatureSettings: '"liga" 1, "kern" 1',
        }}
      >
        {parse(text).map((p, i) =>
          p.em ? (
            <span key={i} style={{ fontStyle: 'italic', color: COLORS.gold, fontWeight: 400 }}>
              {p.t}
            </span>
          ) : (
            <span key={i}>{p.t}</span>
          ),
        )}
      </div>
    </AbsoluteFill>
  );
};
