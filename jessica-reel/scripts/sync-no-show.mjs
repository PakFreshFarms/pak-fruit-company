// Re-times the No-Show reel to a real voiceover.
//   1. Put the file at audio/no-show-voice.mp3 (inside this project folder)
//   2. npm run sync:no-show
// It finds the pauses between the 14 script lines (ElevenLabs leaves a short gap between sentences),
// sets every scene's duration to its line, spreads each line's captions over its speech, copies the
// audio into public/ and switches VOICEOVER on in src/no-show-reel/timeline.ts.
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const SRC = process.argv[2] || 'audio/no-show-voice.mp3';
const TL = 'src/no-show-reel/timeline.ts';
const LEAD = 0.12, HOLD_LAST = 2.0;
if (!fs.existsSync(SRC)) { console.error(`No voice file at ${SRC}`); process.exit(1); }

// ---- read current timeline (scene names + caption texts + yellow words) ----
const tl = fs.readFileSync(TL, 'utf8');
const scenes = [];
for (const m of tl.matchAll(/\{id: (\d+), name: ("[^"]*"), duration: [\d.]+, captions: \[\n([\s\S]*?)\n  \]\}/g)) {
  const caps = [...m[3].matchAll(/text: ("(?:[^"\\]|\\.)*"), hl: ("(?:[^"\\]|\\.)*")/g)].map((c) => ({text: JSON.parse(c[1]), hl: JSON.parse(c[2])}));
  scenes.push({id: +m[1], name: JSON.parse(m[2]), caps});
}
if (scenes.length !== 14) { console.error(`Expected 14 scenes in ${TL}, found ${scenes.length}`); process.exit(1); }

// ---- detect speech segments ----
const ff = (args) => { const r = spawnSync('npx', ['remotion', 'ffmpeg', ...args], {encoding: 'utf8', shell: process.platform === 'win32', maxBuffer: 64 * 1024 * 1024}); return (r.stdout || '') + (r.stderr || ''); };
const probe = ff(['-hide_banner', '-i', SRC, '-af', 'silencedetect=noise=-38dB:d=0.22', '-f', 'null', '-']);
const total = (() => { const m = probe.match(/Duration: (\d+):(\d+):([\d.]+)/); return m ? +m[1] * 3600 + +m[2] * 60 + +m[3] : 0; })();
const sil = []; let s0 = null;
for (const line of probe.split('\n')) {
  const a = line.match(/silence_start: ([\d.]+)/); if (a) s0 = +a[1];
  const b = line.match(/silence_end: ([\d.]+)/); if (b && s0 !== null) { sil.push([s0, +b[1]]); s0 = null; }
}
if (s0 !== null) sil.push([s0, total]);
// speech = complement of silence
const speech = []; let t = 0;
for (const [a, b] of sil) { if (a - t > 0.05) speech.push([t, a]); t = b; }
if (total - t > 0.05) speech.push([t, total]);
if (speech.length < 14) { console.error(`Only found ${speech.length} speech segments; need at least 14 (one per line). Add short pauses between lines.`); process.exit(1); }
// the 13 longest gaps between speech segments are the line boundaries
const gaps = speech.slice(1).map((s, i) => ({i, len: s[0] - speech[i][1]})).sort((a, b) => b.len - a.len).slice(0, 13).map((g) => g.i).sort((a, b) => a - b);
const lines = []; let start = 0;
for (const g of [...gaps, speech.length - 1]) { lines.push(speech.slice(start, g + 1)); start = g + 1; }

// ---- build new timings ----
const r2 = (x) => Math.round(x * 100) / 100;
const lineStart = lines.map((l) => l[0][0]);
const out = scenes.map((sc, i) => {
  const from = i === 0 ? 0 : lineStart[i] - LEAD;
  const to = i === 13 ? total + HOLD_LAST : lineStart[i + 1] - LEAD;
  const segs = lines[i];
  const speechStart = segs[0][0] - from, speechEnd = segs[segs.length - 1][1] - from;
  const chars = sc.caps.reduce((a, c) => a + c.text.length, 0);
  let c = speechStart;
  const caps = sc.caps.map((cap, j) => {
    const d = (speechEnd - speechStart) * cap.text.length / chars;
    const item = {from: r2(c), to: r2(j === sc.caps.length - 1 ? Math.min(speechEnd + 0.3, to - from) : c + d), text: cap.text, hl: cap.hl};
    c += d; return item;
  });
  return {...sc, duration: r2(to - from), caps};
});

// ---- write audio + timeline ----
fs.mkdirSync('public/no-show-reel', {recursive: true});
fs.copyFileSync(SRC, 'public/no-show-reel/voice.mp3');
const body = out.map((s) => `  {id: ${s.id}, name: ${JSON.stringify(s.name)}, duration: ${s.duration}, captions: [\n${s.caps.map((c) => `    {from: ${c.from}, to: ${c.to}, text: ${JSON.stringify(c.text)}, hl: ${JSON.stringify(c.hl)}},`).join('\n')}\n  ]},`).join('\n');
const next = tl
  .replace(/export const VOICEOVER: string \| null = [^;]+;/, "export const VOICEOVER: string | null = 'no-show-reel/voice.mp3';")
  .replace(/export const SCENES: Scene\[\] = \[\n[\s\S]*?\n\];/, `export const SCENES: Scene[] = [\n${body}\n];`);
fs.writeFileSync(TL, next);
console.log(`Synced ${path.basename(SRC)} (${total.toFixed(2)}s) → ${TL}`);
out.forEach((s) => console.log(`  scene ${String(s.id).padStart(2)}  ${s.duration.toFixed(2)}s  ${s.name}`));
