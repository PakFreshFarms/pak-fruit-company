import React from 'react';
import { AbsoluteFill, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { MOTION } from '../brand/tokens';
import type { FootageShot } from '../schema';

/**
 * One footage shot, rendered inside a <Sequence> that spans its visible window.
 * Footage is pre-graded and pre-cropped to 9:16 by scripts/prepare-footage.ts,
 * so here we only add the slow Ken Burns push.
 */
export const Shot: React.FC<{ shot: FootageShot; durationInFrames: number }> = ({
  shot,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [z0, z1] = shot.zoom ?? MOTION.kenBurns;
  // Linear (constant-speed) zoom reads as a camera move, not an effect.
  const scale = interpolate(frame, [0, durationInFrames], [z0, z1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ox = (shot.originX ?? 0.5) * 100;
  const oy = (shot.originY ?? 0.5) * 100;
  return (
    <AbsoluteFill style={{ backgroundColor: '#000', overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          transform: `scale(${scale})`,
          transformOrigin: `${ox}% ${oy}%`,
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
