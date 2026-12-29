// Turns timeline.ts (seconds) into frames. Edit timeline.ts, not this file.
import {FPS, SCENES} from './timeline';
export const sec = (s: number) => Math.round(s * FPS);
let acc = 0;
export const NS_FRAMES = SCENES.map((s) => { const from = acc; const dur = sec(s.duration); acc += dur; return {...s, from, dur}; });
export const NS_TOTAL = acc;
export const NS_CAPTIONS = SCENES.flatMap((s, i) => s.captions.map((c) => ({from: NS_FRAMES[i].from + sec(c.from), to: NS_FRAMES[i].from + sec(c.to), text: c.text, hl: c.hl})));
/** Frame (relative to its scene) where the first caption containing `word` starts. */
export const beat = (id: number, word: string, fallback = 0) => {
  const c = SCENES.find((x) => x.id === id)?.captions.find((x) => x.text.toLowerCase().includes(word.toLowerCase()));
  return c ? sec(c.from) : fallback;
};
