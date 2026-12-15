import React from 'react';
import { AbsoluteFill, Easing, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import type { PlacedHypeShot } from './timeline';
import { TRANSITION_HALF } from './timeline';
import type { HypeTransition } from './schema';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const inOut = Easing.bezier(0.7, 0, 0.3, 1);
const outExpo = Easing.bezier(0.16, 1, 0.3, 1);
const inQuad = Easing.bezier(0.55, 0, 1, 0.45);

const whipVector = (t: HypeTransition): [number, number] => {
  switch (t) {
    case 'whip-left':
      return [-1, 0];
    case 'whip-right':
      return [1, 0];
    case 'whip-up':
      return [0, -1];
    case 'whip-down':
      return [0, 1];
    default:
      return [0, 0];
  }
};

/**
 * One shot of a HypeReel, rendered inside a <Sequence> that covers its window
 * (cut points plus any transition overlap). Adds a fast push, drift and the
 * in/out halves of each transition.
 */
export const HypeShotView: React.FC<{ placed: PlacedHypeShot }> = ({ placed }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { shot, inT, outT } = placed;
  if (shot.src === 'black') return <AbsoluteFill style={{ backgroundColor: '#000' }} />;
  const cIn = placed.start - placed.from;
  const cOut = placed.end - placed.from;

  // Base camera move across the cut-to-cut duration.
  const p = interpolate(frame, [cIn, cOut], [0, 1], clamp);
  const [z0, z1] = shot.zoom ?? [1.04, 1.14];
  let scale = interpolate(p, [0, 1], [z0, z1]);
  const [px0, px1] = shot.panX ?? [0, 0];
  const [r0, r1] = shot.rotate ?? [0, 0];
  let tx = interpolate(p, [0, 1], [px0, px1]); // % of width
  let ty = 0;
  const rot = interpolate(p, [0, 1], [r0, r1]);
  let blur = 0;
  let opacity = 1;

  // --- Transition in ---
  if (inT.startsWith('whip')) {
    const h = TRANSITION_HALF[inT];
    const q = interpolate(frame, [cIn - h, cIn + h], [0, 1], { ...clamp, easing: inOut });
    const [vx, vy] = whipVector(inT);
    tx += -vx * (1 - q) * 100;
    ty += -vy * (1 - q) * 100;
    blur += 26 * Math.sin(Math.PI * q);
  } else if (inT === 'zoom') {
    const q = interpolate(frame, [cIn, cIn + 8], [0, 1], { ...clamp, easing: outExpo });
    scale *= interpolate(q, [0, 1], [1.5, 1]);
    blur += (1 - q) * 18;
  } else if (inT === 'dip') {
    opacity *= interpolate(frame, [cIn + 2, cIn + 5], [0, 1], clamp);
  }

  // --- Transition out ---
  if (outT && outT.startsWith('whip')) {
    const h = TRANSITION_HALF[outT];
    const q = interpolate(frame, [cOut - h, cOut + h], [0, 1], { ...clamp, easing: inOut });
    const [vx, vy] = whipVector(outT);
    tx += vx * q * 100;
    ty += vy * q * 100;
    blur += 26 * Math.sin(Math.PI * q);
  } else if (outT === 'zoom') {
    const q = interpolate(frame, [cOut - 6, cOut], [0, 1], { ...clamp, easing: inQuad });
    scale *= interpolate(q, [0, 1], [1, 1.7]);
    blur += q * 20;
  } else if (outT === 'dip') {
    opacity *= interpolate(frame, [cOut - 3, cOut], [1, 0], clamp);
  }

  const ox = (shot.originX ?? 0.5) * 100;
  const oy = (shot.originY ?? 0.5) * 100;
  return (
    <AbsoluteFill style={{ overflow: 'hidden', opacity }}>
      <AbsoluteFill
        style={{
          transform: `translate(${tx}%, ${ty}%) rotate(${rot}deg) scale(${scale})`,
          transformOrigin: `${ox}% ${oy}%`,
          filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined,
        }}
      >
        <OffthreadVideo
          src={staticFile(shot.src)}
          muted
          trimBefore={Math.round((shot.offset ?? 0) * fps)}
          playbackRate={shot.playbackRate ?? 1}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
