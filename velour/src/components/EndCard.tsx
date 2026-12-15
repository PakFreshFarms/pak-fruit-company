import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, TYPE } from '../brand/tokens';
import { SANS } from '../brand/fonts';
import { LOGO_HEIGHT, LOGO_WIDTH, SUBLINE_PATH, WORDMARK_PATH } from '../brand/logo-paths';
import { DEFAULT_CTA } from '../lib/timeline';

const ease = Easing.bezier(0.22, 0.61, 0.36, 1);
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/**
 * Black end card. The wordmark resolves slowly out of a soft blur, a narrow
 * band of gold light passes across it once, then the call to action settles
 * underneath. Grain is applied by the parent so it matches the film.
 */
export const EndCard: React.FC<{ cta?: string; pace?: 'calm' | 'fast' }> = ({ cta = DEFAULT_CTA, pace = 'calm' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // 'fast' compresses every cue so the logo lands as a hit on the beat.
  const k = pace === 'fast' ? 0.45 : 1;
  const s = (sec: number) => sec * fps * k;
  const fast = pace === 'fast';

  // Logo: 0 -> 1.3s
  const logoIn = fast
    ? interpolate(frame, [0, 7], [0, 1], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) })
    : interpolate(frame, [s(0.05), s(1.3)], [0, 1], { ...clamp, easing: ease });
  const logoScale = interpolate(logoIn, [0, 1], [fast ? 1.22 : 1.025, 1]);
  const logoBlur = (1 - logoIn) * (fast ? 14 : 8);
  // Sub-line: 0.55 -> 1.55s
  const subIn = interpolate(frame, [s(0.55), s(1.55)], [0, 1], { ...clamp, easing: ease });
  // Light sweep: crosses the wordmark 0.45 -> 1.75s
  const sweep = interpolate(frame, [s(0.45), s(1.75)], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.sin),
  });
  const bandCenter = interpolate(sweep, [0, 1], [-0.35, 1.35]) * LOGO_WIDTH;
  const band = LOGO_WIDTH * 0.16;
  // CTA: 1.25 -> 2.2s
  const ctaIn = interpolate(frame, [s(1.25), s(2.2)], [0, 1], { ...clamp, easing: ease });

  // Glow behind the logo that blooms with the sweep.
  const glow = interpolate(sweep, [0, 0.5, 1], [0, 0.6, 0.18]) * logoIn;

  const logoW = fast ? 780 : 640;
  const logoH = (logoW * LOGO_HEIGHT) / LOGO_WIDTH;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 46% 16% at 50% 47%, rgba(201,169,97,${
            0.16 * glow
          }) 0%, rgba(201,169,97,0) 100%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: (1080 - logoW) / 2,
          top: 900 - logoH / 2,
          width: logoW,
          height: logoH,
          opacity: logoIn,
          transform: `scale(${logoScale})`,
          filter: `blur(${logoBlur}px)`,
        }}
      >
        <svg viewBox={`0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`} width={logoW} height={logoH}>
          <defs>
            <linearGradient
              id="sweep"
              gradientUnits="userSpaceOnUse"
              x1={bandCenter - band}
              y1={0}
              x2={bandCenter + band}
              y2={LOGO_HEIGHT * 0.35}
            >
              <stop offset="0" stopColor={COLORS.cream} />
              <stop offset="0.38" stopColor={COLORS.gold} />
              <stop offset="0.5" stopColor={COLORS.goldLight} />
              <stop offset="0.62" stopColor={COLORS.gold} />
              <stop offset="1" stopColor={COLORS.cream} />
            </linearGradient>
          </defs>
          <path d={WORDMARK_PATH} fill="url(#sweep)" />
          <path d={SUBLINE_PATH} fill={COLORS.gold} opacity={subIn} />
        </svg>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 1158,
          textAlign: 'center',
          fontFamily: SANS,
          fontWeight: 300,
          fontSize: TYPE.labelSize,
          letterSpacing: TYPE.labelTracking,
          // Optical correction: tracking adds trailing space after the last letter.
          paddingLeft: TYPE.labelTracking,
          color: COLORS.gold,
          textTransform: 'uppercase',
          opacity: ctaIn,
          transform: `translateY(${(1 - ctaIn) * 10}px)`,
          filter: `blur(${(1 - ctaIn) * 4}px)`,
          whiteSpace: 'nowrap',
        }}
      >
        {cta}
      </div>
    </AbsoluteFill>
  );
};
