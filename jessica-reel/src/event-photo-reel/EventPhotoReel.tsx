import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {easeOut, tween} from '../shared/motion';
import {FLASH_AT, REVEAL_AT, SCENES_EP} from './Scenes';
import {FPS, MUSIC, MUSIC_VOLUME, SCENES, VOICEOVER} from './timeline';

// frames for each scene, from timeline.ts (seconds)
let acc = 0;
export const EP_FRAMES = SCENES.map((s) => { const from = acc; const dur = Math.round(s.duration * FPS); acc += dur; return {...s, from, dur}; });
export const EP_TOTAL = acc;

const SceneIn: React.FC<{children: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame();
  const k = tween(f, 0, 6, 0, 1, easeOut);
  return <AbsoluteFill style={{opacity: Math.min(1, 0.3 + k), transform: `scale(${1.05 - 0.05 * k})`, filter: k < 1 ? `blur(${(1 - k) * 12}px)` : undefined}}>{children}</AbsoluteFill>;
};
const Sfx: React.FC<{at: number; src: string; volume?: number}> = ({at, src, volume = 1}) => (
  <Sequence from={Math.max(0, at)} durationInFrames={45} layout="none"><Audio src={staticFile(`event-photo-reel/${src}.wav`)} volume={volume} /></Sequence>
);

export const EventPhotoReel: React.FC = () => {
  const s4 = EP_FRAMES[3], s5 = EP_FRAMES[4];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {EP_FRAMES.map((s) => {
        const Comp = SCENES_EP[s.id];
        return (
          <Sequence key={s.id} from={s.from} durationInFrames={s.dur} name={`Scene ${s.id} · ${s.name}`}>
            <SceneIn><Comp d={s.dur} text={s.text} /></SceneIn>
          </Sequence>
        );
      })}
      {VOICEOVER && <Audio src={staticFile(VOICEOVER)} />}
      {MUSIC && <Audio src={staticFile(MUSIC)} volume={MUSIC_VOLUME} />}
      {EP_FRAMES.slice(1).map((s) => <Sfx key={s.id} at={s.from - 6} src="whoosh" volume={0.35} />)}
      <Sfx at={s4.from + Math.round(s4.dur * FLASH_AT)} src="shutter" volume={0.6} />
      <Sfx at={s5.from + REVEAL_AT} src="drop" volume={0.55} />
      <Sfx at={s5.from + REVEAL_AT} src="sparkle" volume={0.3} />
      <Sfx at={s5.from + REVEAL_AT + 2} src="shutter" volume={0.35} />
    </AbsoluteFill>
  );
};
