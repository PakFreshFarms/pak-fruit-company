import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Subtitles} from '../shared/Subtitles';
import {Watermark} from '../shared/Watermark';
import {tween} from '../shared/motion';
import {SCENE_COMPONENTS} from './Scenes';
import {C} from './theme';
import {VOICEOVER} from './timeline';
import {ALL_SUBS, SCENE_FRAMES} from './timing';

export type RealEstateReelProps = {subtitles: boolean};

// Highlight rules for this reel's captions
const colorFor = (w: string) => {
  const b = w.replace(/[^A-Za-z0-9$:-]/g, '');
  if (/\d/.test(b) || /^(AM|PM|seconds)$/.test(b)) return C.amber;
  if (/^(serious|booked)$/i.test(b)) return C.green;
  return null;
};

/** Short fade-in from black at the start of each scene (quick, smooth cut). */
const SceneIn: React.FC<{children: React.ReactNode; hard?: boolean}> = ({children, hard}) => {
  const f = useCurrentFrame();
  const k = hard ? 1 : tween(f, 0, 6);
  return <AbsoluteFill style={{opacity: k, transform: `scale(${1.02 - 0.02 * k})`}}>{children}</AbsoluteFill>;
};

export const RealEstateReel: React.FC<RealEstateReelProps> = ({subtitles}) => (
  <AbsoluteFill style={{background: '#000'}}>
    {SCENE_FRAMES.map(({id, from, dur}) => {
      const Comp = SCENE_COMPONENTS[id];
      return (
        <Sequence key={id} from={from} durationInFrames={dur} name={`Scene ${id}`}>
          <SceneIn hard={id === 4}><Comp d={dur} /></SceneIn>
        </Sequence>
      );
    })}
    {/* soft dark band so captions stay readable on bright scenes */}
    {subtitles && <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 74%, rgba(5,8,16,.42) 100%)', pointerEvents: 'none'}} />}
    {VOICEOVER && <Audio src={staticFile(VOICEOVER)} />}
    {subtitles && <Subtitles subs={ALL_SUBS} colorFor={colorFor} size={62} centerY={1680} />}
    <Watermark />
  </AbsoluteFill>
);
