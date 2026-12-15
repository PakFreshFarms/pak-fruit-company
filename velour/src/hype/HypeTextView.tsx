import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, SAFE_BOX } from '../brand/tokens';
import { SANS, SERIF } from '../brand/fonts';
import type { HypeText } from './schema';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const outExpo = Easing.bezier(0.16, 1, 0.3, 1);
// A brighter gold than the brand accent, so emphasis still reads over busy footage.
const HYPE_GOLD = '#E8C67A';

type Run = { t: string; em: boolean };
const parse = (text: string): Run[] => {
  const out: Run[] = [];
  const re = /\*([^*]+)\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push({ t: text.slice(last, m.index), em: false });
    out.push({ t: m[1], em: true });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ t: text.slice(last), em: false });
  return out;
};

const renderRuns = (runs: Run[], serif: boolean) =>
  runs.map((r, i) => {
    const lines = r.t.split('\n');
    return (
      <span
        key={i}
        style={r.em ? { color: HYPE_GOLD, fontStyle: serif ? 'italic' : 'normal' } : undefined}
      >
        {lines.map((l, j) => (
          <React.Fragment key={j}>
            {j > 0 && <br />}
            {l}
          </React.Fragment>
        ))}
      </span>
    );
  });

/** Kinetic headline for HypeReel. Rendered in a Sequence spanning [atBeat, atBeat+beats]. */
export const HypeTextView: React.FC<{ item: HypeText; durationInFrames: number; beatFrames: number }> = ({
  item,
  durationInFrames,
  beatFrames,
}) => {
  const frame = useCurrentFrame();
  const style = item.style ?? 'slam';
  const exitF = 4;
  const exit = interpolate(frame, [durationInFrames - exitF, durationInFrames], [0, 1], clamp);
  const y = Math.min(SAFE_BOX.bottom - 140, Math.max(SAFE_BOX.top + 100, item.y ?? 960));

  const box: React.CSSProperties = {
    position: 'absolute',
    left: SAFE_BOX.left,
    width: SAFE_BOX.width,
    top: y,
    textAlign: 'center',
    color: COLORS.cream,
    textShadow: '0 0 40px rgba(0,0,0,0.65), 0 4px 18px rgba(0,0,0,0.6), 0 1px 3px rgba(0,0,0,0.6)',
  };

  if (style === 'slam') {
    const q = interpolate(frame, [0, 6], [0, 1], { ...clamp, easing: outExpo });
    const scale = interpolate(q, [0, 1], [1.55, 1]) * (1 + exit * 0.06);
    const opacity = interpolate(frame, [0, 2], [0, 1], clamp) * (1 - exit);
    const blur = (1 - q) * 14 + exit * 8;
    return (
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <div
          style={{
            ...box,
            transform: `translateY(-50%) scale(${scale})`,
            opacity,
            filter: blur > 0.3 ? `blur(${blur}px)` : undefined,
            fontFamily: SERIF,
            fontWeight: 600,
            fontSize: item.size ?? 168,
            lineHeight: 1.0,
            letterSpacing: '-0.005em',
          }}
        >
          {renderRuns(parse(item.text), true)}
        </div>
      </AbsoluteFill>
    );
  }

  if (style === 'stamp') {
    const q = interpolate(frame, [0, 7], [0, 1], { ...clamp, easing: outExpo });
    const tracking = interpolate(q, [0, 1], [0.7, 0.14]);
    const scale = interpolate(q, [0, 1], [1.25, 1]) * (1 + exit * 0.05);
    const opacity = interpolate(frame, [0, 2], [0, 1], clamp) * (1 - exit);
    const blur = (1 - q) * 10 + exit * 8;
    return (
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <div
          style={{
            ...box,
            left: 0,
            width: 1080,
            transform: `translateY(-50%) scale(${scale})`,
            opacity,
            filter: blur > 0.3 ? `blur(${blur}px)` : undefined,
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: item.size ?? 118,
            lineHeight: 1.05,
            letterSpacing: `${tracking}em`,
            paddingLeft: `${tracking}em`,
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}
        >
          {renderRuns(parse(item.text), false)}
        </div>
      </AbsoluteFill>
    );
  }

  if (style === 'label') {
    // Typed on, two frames per character, with a short gold rule.
    const plain = item.text.replace(/\*/g, '');
    const shown = Math.min(plain.length, Math.floor(frame / 1.5));
    const opacity = 1 - exit;
    const rule = interpolate(frame, [0, 8], [0, 1], { ...clamp, easing: outExpo });
    return (
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <div
          style={{
            ...box,
            transform: 'translateY(-50%)',
            opacity,
            fontFamily: SANS,
            fontWeight: 600,
            fontSize: item.size ?? 42,
            letterSpacing: '0.36em',
            paddingLeft: '0.36em',
            textTransform: 'uppercase',
            color: COLORS.cream,
            whiteSpace: 'nowrap',
            left: 0,
            width: 1080,
            padding: '34px 0 38px 0.36em',
            background:
              'linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.55) 22%, rgba(0,0,0,0.55) 78%, rgba(0,0,0,0) 100%)',
          }}
        >
          <div style={{ width: 140 * rule, height: 3, background: HYPE_GOLD, margin: '0 auto 22px' }} />
          {plain.slice(0, shown)}
          <span style={{ opacity: 0 }}>{plain.slice(shown)}</span>
        </div>
      </AbsoluteFill>
    );
  }

  // words: each word lands on its own beat subdivision.
  const words = item.text.split(' ');
  const step = (item.wordBeats ?? 0.5) * beatFrames;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          ...box,
          transform: 'translateY(-50%)',
          opacity: 1 - exit,
          fontFamily: SERIF,
          fontWeight: 600,
          fontSize: item.size ?? 146,
          lineHeight: 1.02,
        }}
      >
        {words.map((w, i) => {
          const t0 = Math.round(i * step);
          const q = interpolate(frame, [t0, t0 + 5], [0, 1], { ...clamp, easing: outExpo });
          const em = /^\*.*\*[.,!?]?$/.test(w);
          const clean = w.replace(/\*/g, '');
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                margin: '0 0.12em',
                opacity: frame >= t0 ? interpolate(frame, [t0, t0 + 2], [0, 1], clamp) : 0,
                transform: `scale(${interpolate(q, [0, 1], [1.45, 1])})`,
                filter: q < 0.98 ? `blur(${(1 - q) * 10}px)` : undefined,
                color: em ? HYPE_GOLD : undefined,
                fontStyle: em ? 'italic' : undefined,
              }}
            >
              {clean}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
