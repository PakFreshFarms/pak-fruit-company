import { FORMAT } from '../brand/tokens';
import type { HypeReelConfig, HypeShot, HypeTransition } from './schema';

/** Half-length (frames) of the overlap a transition needs around the cut. */
export const TRANSITION_HALF: Record<HypeTransition, number> = {
  cut: 0,
  flash: 0,
  dip: 0,
  zoom: 0,
  'whip-left': 4,
  'whip-right': 4,
  'whip-up': 4,
  'whip-down': 4,
};

export const isWhip = (t?: HypeTransition) => !!t && t.startsWith('whip');

export type PlacedHypeShot = {
  shot: HypeShot;
  index: number;
  /** Nominal cut points (frames). */
  start: number;
  end: number;
  /** Rendered window including transition overlap. */
  from: number;
  to: number;
  inT: HypeTransition;
  outT: HypeTransition | null;
};

export type HypeTimeline = {
  fps: number;
  beatFrames: number;
  b2f: (beats: number) => number;
  shots: PlacedHypeShot[];
  endCardStart: number;
  endCardFrames: number;
  totalFrames: number;
};

export const buildHypeTimeline = (c: HypeReelConfig): HypeTimeline => {
  const fps = FORMAT.fps;
  const beatFrames = (60 / c.music.bpm) * fps;
  const b2f = (b: number) => Math.round(b * beatFrames);
  let cursor = 0;
  const shots: PlacedHypeShot[] = c.shots.map((shot, index) => {
    const start = b2f(cursor);
    cursor += shot.beats;
    const end = b2f(cursor);
    const inT = index === 0 ? 'cut' : shot.in ?? 'cut';
    const next = c.shots[index + 1];
    const outT = next ? next.in ?? 'cut' : null;
    return {
      shot,
      index,
      start,
      end,
      from: start - TRANSITION_HALF[inT],
      to: end + (outT ? TRANSITION_HALF[outT] : 0),
      inT,
      outT,
    };
  });
  const endCardStart = shots[shots.length - 1].end;
  const endCardFrames = Math.round((c.endCard?.seconds ?? 2.8) * fps);
  return {
    fps,
    beatFrames,
    b2f,
    shots,
    endCardStart,
    endCardFrames,
    totalFrames: endCardStart + endCardFrames,
  };
};
