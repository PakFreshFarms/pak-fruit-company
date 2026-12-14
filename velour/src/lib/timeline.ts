import { FORMAT } from '../brand/tokens';
import type { ReelConfig, Segment } from '../schema';

export const DEFAULT_CTA = 'SPEAK WITH ARIA · VELOUREXPERIENCES.COM';

export const beatSeconds = (bpm: number) => 60 / bpm;

export const beatsToFrames = (beats: number, bpm: number, fps: number = FORMAT.fps) =>
  Math.round(beats * beatSeconds(bpm) * fps);

/** Turn any template config into a flat list of segments. */
export const toSegments = (config: ReelConfig): Segment[] => {
  switch (config.template) {
    case 'HybridStory':
      return config.shots.map((s) => ({ ...s, kind: 'footage' as const }));
    case 'ImpossibleRequest': {
      const segs: Segment[] = [{ kind: 'typography', beats: config.storyBeats }];
      if (config.coda) {
        segs.push({ ...config.coda, kind: 'footage', transition: config.coda.transition ?? 'dip' });
      }
      return segs;
    }
    case 'RouteMap':
      return [
        {
          kind: 'map',
          beats: config.map.beats,
          from: config.map.from,
          to: config.map.to,
          drawStartBeat: config.map.drawStartBeat ?? 1,
          drawBeats: config.map.drawBeats ?? 5,
        },
        ...config.shots.map((s) => ({ ...s, kind: 'footage' as const })),
      ];
  }
};

export type PlacedSegment = {
  segment: Segment;
  index: number;
  /** Nominal start/end on the beat grid (frames). */
  start: number;
  end: number;
  /** Visible window, including transition overlap (frames). */
  from: number;
  to: number;
  /** Frames over which this segment fades in at `from`. */
  fadeIn: number;
  /** Frames over which this segment fades out before `to` (0 = covered by next). */
  fadeOut: number;
};

export type Timeline = {
  bpm: number;
  fps: number;
  segments: PlacedSegment[];
  /** First frame of the end card. */
  endCardStart: number;
  endCardFrames: number;
  totalFrames: number;
};

export const buildTimeline = (config: ReelConfig): Timeline => {
  const fps = FORMAT.fps;
  const bpm = config.music.bpm;
  const b2f = (b: number) => beatsToFrames(b, bpm, fps);
  const segs = toSegments(config);
  const xf = b2f(config.crossfadeBeats ?? 1.5);
  const fadeInFirst = b2f(config.fadeInBeats ?? 1);
  const dip = b2f(config.endCard?.dipBeats ?? 1);
  const endCardFrames = Math.round((config.endCard?.seconds ?? 3) * fps);

  let cursorBeats = 0;
  const nominal = segs.map((s) => {
    const start = b2f(cursorBeats);
    cursorBeats += s.beats;
    return { start, end: b2f(cursorBeats) };
  });
  const contentEnd = nominal[nominal.length - 1].end;

  const placed: PlacedSegment[] = segs.map((segment, i) => {
    const { start, end } = nominal[i];
    const next = segs[i + 1];
    const isFirst = i === 0;
    const isLast = i === segs.length - 1;
    const inMode = segment.transition ?? 'crossfade';
    const nextMode = next?.transition ?? 'crossfade';

    let from = start;
    let fadeIn = fadeInFirst;
    if (!isFirst) {
      if (inMode === 'crossfade') {
        from = start - Math.round(xf / 2);
        fadeIn = xf;
      } else {
        // Dip: previous fades to black before the boundary, this one fades up after.
        from = start;
        fadeIn = Math.round(xf * 0.75);
      }
    }

    let to = end;
    let fadeOut = 0;
    if (isLast) {
      to = contentEnd;
      fadeOut = dip;
    } else if (nextMode === 'crossfade') {
      // Stay fully visible underneath the incoming shot.
      to = end + Math.round(xf / 2);
      fadeOut = 0;
    } else {
      to = end;
      fadeOut = Math.round(xf * 0.75);
    }
    return { segment, index: i, start, end, from, to, fadeIn, fadeOut };
  });

  return {
    bpm,
    fps,
    segments: placed,
    endCardStart: contentEnd,
    endCardFrames,
    totalFrames: contentEnd + endCardFrames,
  };
};
