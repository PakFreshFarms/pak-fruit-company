// Helpers that turn timeline.ts (seconds) into frames. Edit timeline.ts, not this file.
import {FPS, SCENES} from './timeline';
import type {FrameSub} from '../shared/Subtitles';

export const sec = (s: number) => Math.round(s * FPS);
let acc = 0;
export const SCENE_FRAMES = SCENES.map((s) => {
  const from = acc;
  const dur = sec(s.duration);
  acc += dur;
  return {id: s.id, from, dur};
});
export const TOTAL_FRAMES = acc;

export const ALL_SUBS: FrameSub[] = SCENES.flatMap((s, i) =>
  s.subs.map((u) => ({from: SCENE_FRAMES[i].from + sec(u.from), to: SCENE_FRAMES[i].from + sec(u.to), text: u.text})),
);

/** Frame (relative to its scene) where the first subtitle containing `word` starts. */
export const beat = (id: number, word: string, fallback = 0) => {
  const s = SCENES.find((x) => x.id === id);
  const u = s?.subs.find((x) => x.text.toLowerCase().includes(word.toLowerCase()));
  return u ? sec(u.from) : fallback;
};
