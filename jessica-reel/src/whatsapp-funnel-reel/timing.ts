// Frames + camera evaluation from timeline.ts (edit timeline.ts, not this file).
import {clamp, lerp} from '../shared/motion';
import {CamKey, FPS, SCENES} from './timeline';
import {focusPoint} from './layout';

export const sec = (s: number) => Math.round(s * FPS);
let acc = 0;
export const WA_FRAMES = SCENES.map((s) => { const from = acc; const dur = sec(s.duration); acc += dur; return {...s, from, dur}; });
export const WA_TOTAL = acc;
export const WA_CAPTIONS = SCENES.flatMap((s, i) => s.captions.map((c) => ({from: WA_FRAMES[i].from + sec(c.from), to: WA_FRAMES[i].from + sec(c.to), text: c.text, hl: c.hl})));
export const sceneOf = (id: number) => WA_FRAMES[id - 1];
/** Frame (relative to scene) where the first caption containing `word` starts. */
export const beat = (id: number, word: string, fallback = 0) => {
  const c = SCENES[id - 1]?.captions.find((x) => x.text.toLowerCase().includes(word.toLowerCase()));
  return c ? sec(c.from) : fallback;
};

// ---------- camera ----------
type AbsKey = CamKey & {start: number; len: number; scene: number};
export const CAM_KEYS: AbsKey[] = WA_FRAMES.flatMap((s) => s.camera.map((k) => ({...k, start: s.from + Math.round(k.at * s.dur), len: Math.max(1, Math.round(k.dur * s.dur)), scene: s.id})));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const overshoot = (t: number) => { const c1 = 1.25, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
export type Cam = {x: number; y: number; z: number; focus: string; moving: number; from: string};
export const cameraAt = (f: number): Cam => {
  let i = -1;
  for (let j = 0; j < CAM_KEYS.length; j++) if (CAM_KEYS[j].start <= f) i = j;
  if (i < 0) { const k = CAM_KEYS[0]; const p = focusPoint(k.focus, k.zoom); return {...p, z: k.zoom, focus: k.focus, moving: 0, from: k.focus}; }
  const k = CAM_KEYS[i];
  const prev = i > 0 ? CAM_KEYS[i - 1] : k;
  const a = focusPoint(prev.focus, prev.zoom), b = focusPoint(k.focus, k.zoom);
  if (k.ease === 'cut') return {...b, z: k.zoom, focus: k.focus, moving: 0, from: k.focus};
  const t = clamp((f - k.start) / k.len);
  const e = k.ease === 'overshoot' ? overshoot(t) : easeInOut(t);
  const pe = easeInOut(t);
  const travel = prev.focus !== k.focus && prev.focus !== 'map' && k.focus !== 'map';
  const dip = travel ? Math.sin(Math.PI * pe) * 0.28 : 0; // zoom out a little while flying along the arrow
  const z = lerp(prev.zoom, k.zoom, k.ease === 'overshoot' ? e : pe) * (1 - dip);
  return {x: lerp(a.x, b.x, pe), y: lerp(a.y, b.y, pe), z, focus: t < 0.5 ? prev.focus : k.focus, moving: t < 1 && prev.focus !== k.focus ? t : 0, from: prev.focus};
};
