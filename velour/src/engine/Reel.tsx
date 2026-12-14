import React from 'react';
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from 'remotion';
import type { ReelConfig, Segment } from '../schema';
import { buildTimeline, beatsToFrames, type PlacedSegment } from '../lib/timeline';
import { Shot } from '../components/Shot';
import { HeadlineLine } from '../components/HeadlineLine';
import { EndCard } from '../components/EndCard';
import { Grain, ReadabilityGradients, Vignette } from '../components/FilmLook';
import { LightLeak } from '../components/LightLeak';
import { GoldLightField } from '../components/GoldLightField';
import { RouteGlobe } from '../components/RouteGlobe';
import { Soundtrack } from '../components/Soundtrack';
import { TYPE } from '../brand/tokens';
import '../brand/fonts';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/**
 * Fades a segment in and out inside its own Sequence.
 * `viaBlack` fades by laying black over the segment instead of changing its
 * opacity. It looks identical for fades to/from black, and avoids headless
 * Chrome tiling glitches when a large SVG with filters (the globe) is composited
 * at partial opacity.
 */
const SegmentFader: React.FC<{ placed: PlacedSegment; viaBlack?: boolean; children: React.ReactNode }> = ({
  placed,
  viaBlack,
  children,
}) => {
  const frame = useCurrentFrame();
  const len = placed.to - placed.from;
  let o = 1;
  if (placed.fadeIn > 0) o *= interpolate(frame, [0, placed.fadeIn], [0, 1], clamp);
  if (placed.fadeOut > 0) o *= interpolate(frame, [len - placed.fadeOut, len], [1, 0], clamp);
  if (viaBlack) {
    return (
      <AbsoluteFill>
        {children}
        <AbsoluteFill style={{ backgroundColor: '#000', opacity: 1 - o }} />
      </AbsoluteFill>
    );
  }
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

const SegmentBody: React.FC<{ seg: Segment; len: number; bpm: number; offsetIntoSeg: number }> = ({
  seg,
  len,
  bpm,
  offsetIntoSeg,
}) => {
  if (seg.kind === 'footage') return <Shot shot={seg} durationInFrames={len} />;
  if (seg.kind === 'typography') return <GoldLightField />;
  // Map: draw timing is relative to the segment's nominal start.
  return (
    <RouteGlobe
      from={seg.from}
      to={seg.to}
      durationInFrames={len}
      drawStart={beatsToFrames(seg.drawStartBeat, bpm) + offsetIntoSeg}
      drawFrames={beatsToFrames(seg.drawBeats, bpm)}
    />
  );
};

/**
 * The shared engine. Every template becomes a list of segments + lines and is
 * rendered here with exactly the same look, motion and sound rules.
 */
export const Reel: React.FC<{ config: ReelConfig }> = ({ config }) => {
  const tl = buildTimeline(config);
  const b2f = (b: number) => beatsToFrames(b, tl.bpm);
  const frame = useCurrentFrame();

  // Readability gradients only matter over footage; ease them out on black scenes.
  const overFootage = tl.segments.some(
    (p) => p.segment.kind === 'footage' && frame >= p.from && frame < p.to,
  );
  const gradOpacity = overFootage ? 1 : 0.35;

  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      {/* Picture */}
      {tl.segments.map((p) => (
        <Sequence key={p.index} from={p.from} durationInFrames={p.to - p.from} name={`${p.segment.kind} ${p.index + 1}`}>
          <SegmentFader
            placed={p}
            // Fades from/to black can be done with an overlay; crossfades need real opacity.
            viaBlack={p.segment.kind === 'map' && (p.index === 0 || p.segment.transition === 'dip')}
          >
            <SegmentBody seg={p.segment} len={p.to - p.from} bpm={tl.bpm} offsetIntoSeg={p.start - p.from} />
          </SegmentFader>
        </Sequence>
      ))}

      {/* Warm leaks only on transitions that ask for one */}
      {tl.segments
        .filter((p) => p.index > 0 && p.segment.lightLeak)
        .map((p) => (
          <LightLeak key={`leak-${p.index}`} center={p.start} span={b2f((config.crossfadeBeats ?? 1.5) * 2.2)} seed={p.index} />
        ))}

      <ReadabilityGradients opacity={gradOpacity} />
      <Vignette />

      {/* Type: one line at a time */}
      {config.lines.map((l, i) => {
        const from = b2f(l.inBeat);
        const dur = b2f(l.outBeat) - from;
        const onTypography = tl.segments.some(
          (p) => p.segment.kind === 'typography' && from >= p.from && from < p.to,
        );
        return (
          <Sequence key={`line-${i}`} from={from} durationInFrames={dur} name={`line: ${l.text}`}>
            <HeadlineLine
              text={l.text}
              durationInFrames={dur}
              position={l.position ?? (onTypography ? 'center' : 'lower')}
              y={l.y}
              size={l.size ?? (onTypography ? TYPE.headlineSizeTypography : TYPE.headlineSize)}
            />
          </Sequence>
        );
      })}

      {/* End card */}
      <Sequence from={tl.endCardStart} durationInFrames={tl.endCardFrames} name="end card">
        <EndCard cta={config.endCard?.cta} />
      </Sequence>

      <Grain />
      <Soundtrack config={config} timeline={tl} />
    </AbsoluteFill>
  );
};
