import React from 'react';
import {useCurrentFrame} from 'remotion';
import {easeOut, tween} from './motion';

export type FrameSub = {from: number; to: number; text: string};

/**
 * Bottom-center captions: Inter ExtraBold, white, soft dark shadow.
 * `colorFor(word)` returns a highlight color or null for plain white.
 */
export const Subtitles: React.FC<{subs: FrameSub[]; colorFor?: (word: string, all: string) => string | null; size?: number; centerY?: number}> = ({
  subs, colorFor, size = 62, centerY = 1680,
}) => {
  const f = useCurrentFrame();
  const s = subs.find((x) => f >= x.from && f < x.to);
  if (!s) return null;
  const k = tween(f, s.from, s.from + 5, 0, 1, easeOut);
  const words = s.text.split(' ');
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: centerY - 90, height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
      <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: size, lineHeight: 1.12, color: '#fff', opacity: k, transform: `translateY(${(1 - k) * 14}px) scale(${0.96 + 0.04 * k})`, textShadow: '0 4px 18px rgba(0,0,0,.55), 0 2px 4px rgba(0,0,0,.6)', letterSpacing: -0.5}}>
        {words.map((w, i) => {
          const c = colorFor ? colorFor(w, s.text) : null;
          return <span key={i} style={{color: c ?? '#fff'}}>{w}{i < words.length - 1 ? ' ' : ''}</span>;
        })}
      </div>
    </div>
  );
};
