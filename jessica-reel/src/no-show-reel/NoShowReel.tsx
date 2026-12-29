import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Watermark} from '../shared/Watermark';
import {easeOut, tween} from '../shared/motion';
import {EV, NS_SCENES, TRANSITION} from './Scenes';
import {C} from './theme';
import {MUSIC, MUSIC_VOLUME, VOICEOVER} from './timeline';
import {NS_CAPTIONS, NS_FRAMES, NS_TOTAL} from './timing';

export type NoShowProps = {captions: boolean};

/** Captions: bold white, dark outline + shadow, one yellow keyword. */
const OUTLINE = [[-3, -3], [3, -3], [-3, 3], [3, 3], [0, -4], [0, 4], [-4, 0], [4, 0]].map(([x, y]) => `${x}px ${y}px 0 #0b1220`).join(', ');
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const c = NS_CAPTIONS.find((x) => f >= x.from && f < x.to);
  if (!c) return null;
  const k = tween(f, c.from, c.from + 5, 0, 1, easeOut);
  const words = c.text.split(' ');
  const hlIdx = words.findIndex((w) => w.replace(/[.,?!]/g, '') === c.hl.replace(/[.,?!]/g, ''));
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 1600, height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
      <div style={{fontFamily: 'Inter', fontWeight: 900, fontSize: 68, lineHeight: 1.1, color: '#fff', letterSpacing: -0.5, textShadow: `${OUTLINE}, 0 8px 24px rgba(0,0,0,.6)`, opacity: k, transform: `translateY(${(1 - k) * 16}px) scale(${0.94 + 0.06 * k})`}}>
        {words.map((w, i) => <span key={i} style={{color: i === hlIdx ? C.yellow : '#fff'}}>{w}{i < words.length - 1 ? ' ' : ''}</span>)}
      </div>
    </div>
  );
};

/** Fast transitions into each scene: zoom-through, whip pan, slide-over, glow wipe. */
const Enter: React.FC<{kind: string; children: React.ReactNode}> = ({kind, children}) => {
  const f = useCurrentFrame();
  const k = tween(f, 0, 8, 0, 1, easeOut);
  let style: React.CSSProperties = {};
  if (kind === 'zoom') style = {transform: `scale(${1.5 - 0.5 * k})`, filter: k < 1 ? `blur(${(1 - k) * 18}px)` : undefined, opacity: Math.min(1, k * 2)};
  if (kind === 'whip') style = {transform: `translateX(${(1 - k) * 900}px) skewX(${(1 - k) * -8}deg)`, filter: k < 1 ? `blur(${(1 - k) * 24}px)` : undefined};
  if (kind === 'slide') style = {transform: `translateY(${(1 - k) * 1500}px)`};
  return (
    <AbsoluteFill style={style}>
      {children}
      {kind === 'glow' && <AbsoluteFill style={{background: `linear-gradient(100deg, rgba(45,212,191,0) ${interpolate(k, [0, 1], [-40, 100])}%, rgba(45,212,191,.85) ${interpolate(k, [0, 1], [-20, 120])}%, rgba(255,255,255,0) ${interpolate(k, [0, 1], [0, 140])}%)`, opacity: 1 - k * 0.6, mixBlendMode: 'screen'}} />}
    </AbsoluteFill>
  );
};
const Sfx: React.FC<{at: number; src: string; volume?: number; dur?: number}> = ({at, src, volume = 0.5, dur = 30}) => (
  <Sequence from={Math.max(0, at)} durationInFrames={dur} layout="none"><Audio src={staticFile(`no-show-reel/${src}.mp3`)} volume={volume} /></Sequence>
);

export const NoShowReel: React.FC<NoShowProps> = ({captions}) => {
  const sfx: {at: number; src: string; volume?: number; dur?: number}[] = [];
  NS_FRAMES.forEach((s) => {
    const e = EV(s.id, s.dur), A = (n: number) => s.from + n;
    if (s.id > 1) sfx.push({at: s.from - 5, src: 'whoosh', volume: 0.22, dur: 24});
    if (s.id === 1) sfx.push({at: A(e.stamp), src: 'stamp', volume: 0.55});
    if (s.id === 3) sfx.push({at: A(0), src: 'doorbell', volume: 0.4, dur: 60});
    if (s.id === 4) [e.p1, e.p2, e.p3].forEach((p) => sfx.push({at: A(p), src: 'ping', volume: 0.12}));
    if (s.id === 5) sfx.push({at: A(e.card), src: 'ping', volume: 0.3});
    if (s.id === 6) sfx.push({at: A(e.tap), src: 'click', volume: 0.5});
    if (s.id === 7) { sfx.push({at: A(e.msg), src: 'ping', volume: 0.3}); sfx.push({at: A(e.reply), src: 'ping', volume: 0.25}); }
    if (s.id === 8) sfx.push({at: A(e.move + 8), src: 'stamp', volume: 0.35});
    if (s.id === 10) sfx.push({at: A(e.msg), src: 'ping', volume: 0.3});
    if (s.id === 11) { sfx.push({at: A(e.reply), src: 'ping', volume: 0.25}); sfx.push({at: A(e.slots), src: 'ping', volume: 0.25}); sfx.push({at: A(e.tap), src: 'click', volume: 0.5}); sfx.push({at: A(e.fill), src: 'stamp', volume: 0.35}); }
    if (s.id === 12) [e.h1, e.h2, e.h3].forEach((h) => sfx.push({at: A(h), src: 'stamp', volume: 0.18}));
    if (s.id === 13) [e.c1, e.c2, e.c3, e.c4].forEach((c) => sfx.push({at: A(c), src: 'click', volume: 0.3}));
    if (s.id === 14) sfx.push({at: A(e.sales), src: 'stamp', volume: 0.45});
  });
  return (
    <AbsoluteFill style={{background: C.navy1}}>
      {NS_FRAMES.map((s) => {
        const Comp = NS_SCENES[s.id];
        return (
          <Sequence key={s.id} from={s.from} durationInFrames={s.dur} name={`Scene ${s.id} · ${s.name}`}>
            <Enter kind={TRANSITION[s.id]}><Comp d={s.dur} /></Enter>
          </Sequence>
        );
      })}
      {captions && <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 76%, rgba(5,8,16,.35) 100%)', pointerEvents: 'none'}} />}
      {VOICEOVER && <Audio src={staticFile(VOICEOVER)} />}
      {MUSIC && <Audio src={staticFile(MUSIC)} volume={(f) => MUSIC_VOLUME * Math.min(1, f / 20, (NS_TOTAL - f) / 45)} />}
      {sfx.map((s, i) => <Sfx key={i} {...s} />)}
      {captions && <Captions />}
      <Watermark text="HF Designs" />
    </AbsoluteFill>
  );
};
export {NS_TOTAL};
