/**
 * Renders every reel config in ./configs to ./out/<id>.mp4
 *
 *   npm run render                 # all configs
 *   npm run render -- --only monaco
 *
 * Pipeline per reel:
 *   1. Remotion renders 1080x1920 @ 30fps, H.264 (x264 "slow", 20 Mbps, BT.709).
 *   2. ffmpeg two-pass loudnorm brings the mix to -14 LUFS / -1.5 dBTP
 *      (the level Instagram plays back at), video stream copied untouched.
 */
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import type { ReelConfig } from '../src/schema';
import type { HypeReelConfig } from '../src/hype/schema';
import { buildHypeTimeline } from '../src/hype/timeline';

type AnyConfig = ReelConfig | HypeReelConfig;
import { beatsToFrames, buildTimeline } from '../src/lib/timeline';

const ROOT = path.resolve(__dirname, '..');
const CONFIG_DIR = path.join(ROOT, 'configs');
const OUT_DIR = path.join(ROOT, 'out');
const TMP_DIR = path.join(OUT_DIR, '.tmp');

const args = process.argv.slice(2);
const onlyIdx = args.indexOf('--only');
const only = onlyIdx >= 0 ? args[onlyIdx + 1]?.split(',') : null;

const LOUDNESS = { I: -14, TP: -1.5, LRA: 11 };

const loadConfigs = (): AnyConfig[] =>
  fs
    .readdirSync(CONFIG_DIR)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => JSON.parse(fs.readFileSync(path.join(CONFIG_DIR, f), 'utf8')) as AnyConfig)
    .filter((c) => !only || only.includes(c.id));

const validateHype = (c: HypeReelConfig) => {
  const problems: string[] = [];
  const tl = buildHypeTimeline(c);
  const all = [c.music.src, ...(c.sfx ?? []).map((s) => s.src), ...c.shots.map((s) => s.src).filter((s) => s !== 'black')];
  if (c.endCard?.hit) all.push(c.endCard.hit.src);
  for (const f of all) if (!fs.existsSync(path.join(ROOT, 'public', f))) problems.push(`missing asset public/${f}`);
  const sorted = [...c.texts].sort((a, b) => a.atBeat - b.atBeat);
  for (let i = 1; i < sorted.length; i++)
    if (sorted[i - 1].atBeat + sorted[i - 1].beats > sorted[i].atBeat + 1e-6)
      problems.push(`texts "${sorted[i - 1].text}" and "${sorted[i].text}" overlap`);
  const secs = tl.totalFrames / tl.fps;
  if (secs < 12 || secs > 30) problems.push(`duration ${secs.toFixed(1)}s is outside 12-30s`);
  return { problems, secs };
};

/** Catch the mistakes that would make a reel look cheap before spending a render on it. */
const validate = (c: AnyConfig) => {
  if (c.template === 'HypeReel') return validateHype(c);
  const problems: string[] = [];
  const tl = buildTimeline(c);
  const fps = tl.fps;
  const sorted = [...c.lines].sort((a, b) => a.inBeat - b.inBeat);
  for (let i = 0; i < sorted.length; i++) {
    const l = sorted[i];
    const len = (beatsToFrames(l.outBeat, c.music.bpm) - beatsToFrames(l.inBeat, c.music.bpm)) / fps;
    const words = l.text.replace(/\*/g, '').split(/\s+/).length;
    const minRead = 1.0 + 0.7 + Math.max(1.2, words * 0.32);
    if (len < minRead) problems.push(`line "${l.text}" is on screen ${len.toFixed(1)}s, needs ~${minRead.toFixed(1)}s`);
    if (i > 0 && sorted[i - 1].outBeat > l.inBeat)
      problems.push(`lines "${sorted[i - 1].text}" and "${l.text}" overlap (one line at a time)`);
    if (beatsToFrames(l.outBeat, c.music.bpm) > tl.endCardStart)
      problems.push(`line "${l.text}" runs into the end card`);
  }
  const all = [
    c.music.src,
    ...(c.sfx ?? []).map((s) => s.src),
    ...(c.endCard?.hit ? [c.endCard.hit.src] : []),
    ...('shots' in c ? c.shots.map((s) => s.src) : []),
    ...('coda' in c && c.coda ? [c.coda.src] : []),
  ];
  for (const f of all) if (!fs.existsSync(path.join(ROOT, 'public', f))) problems.push(`missing asset public/${f}`);
  const secs = tl.totalFrames / fps;
  if (secs < 18 || secs > 25) problems.push(`duration ${secs.toFixed(1)}s is outside 18-25s`);
  return { problems, secs };
};

const loudnorm = (input: string, output: string) => {
  // Pass 1: measure. loudnorm prints its JSON to stderr.
  const res = spawnSync(
    'ffmpeg',
    ['-hide_banner', '-i', input, '-af', `loudnorm=I=${LOUDNESS.I}:TP=${LOUDNESS.TP}:LRA=${LOUDNESS.LRA}:print_format=json`, '-f', 'null', '-'],
    { encoding: 'utf8' },
  );
  const m = /\{[\s\S]*?"input_i"[\s\S]*?\}/.exec(res.stderr);
  if (!m) throw new Error('loudnorm analysis failed');
  const j = JSON.parse(m[0]);
  const filter =
    `loudnorm=I=${LOUDNESS.I}:TP=${LOUDNESS.TP}:LRA=${LOUDNESS.LRA}` +
    `:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}` +
    `:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true`;
  execFileSync(
    'ffmpeg',
    ['-v', 'error', '-y', '-i', input, '-c:v', 'copy', '-af', `${filter},aresample=48000`, '-c:a', 'aac', '-b:a', '320k', '-movflags', '+faststart', output],
    { stdio: 'inherit' },
  );
  return j;
};

const main = async () => {
  fs.mkdirSync(TMP_DIR, { recursive: true });
  if (!fs.existsSync(path.join(ROOT, 'public', 'grain', 'grain-11.jpg'))) {
    console.log('Generating film grain plates…');
    execFileSync(path.join(ROOT, 'scripts', 'make-grain.sh'), { stdio: 'inherit' });
  }

  const configs = loadConfigs();
  if (!configs.length) throw new Error('No configs found');
  let failed = false;
  for (const c of configs) {
    const { problems, secs } = validate(c);
    console.log(`• ${c.id} (${c.template}) ${secs.toFixed(2)}s`);
    for (const p of problems) console.log(`    ! ${p}`);
    if (problems.some((p) => p.startsWith('missing'))) failed = true;
  }
  if (failed) throw new Error('Missing assets. Run `npm run prepare:footage` and check ./audio.');

  // Use a locally installed Chromium when there is one (e.g. a sandbox that
  // cannot reach Remotion's browser download host); otherwise Remotion fetches
  // its own Chrome Headless Shell. Override with REMOTION_BROWSER=/path/to/chrome.
  const browserExecutable =
    process.env.REMOTION_BROWSER ?? (['/opt/pw-browsers/chromium'].find((p) => fs.existsSync(p)) ?? null);

  console.log('Bundling…');
  const serveUrl = await bundle({ entryPoint: path.join(ROOT, 'src', 'index.ts'), publicDir: path.join(ROOT, 'public') });

  for (const c of configs) {
    const inputProps = { config: c };
    const composition = await selectComposition({ serveUrl, id: c.id, inputProps, browserExecutable });
    const tmp = path.join(TMP_DIR, `${c.id}.mp4`);
    const out = path.join(OUT_DIR, `${c.id}.mp4`);
    const t0 = Date.now();
    let last = -1;
    await renderMedia({
      composition,
      serveUrl,
      codec: 'h264',
      outputLocation: tmp,
      inputProps,
      imageFormat: 'png',
      pixelFormat: 'yuv420p',
      colorSpace: 'bt709',
      videoBitrate: '20M',
      x264Preset: 'slow',
      audioBitrate: '320k',
      concurrency: Number(process.env.CONCURRENCY ?? 4),
      chromiumOptions: { gl: (process.env.REMOTION_GL as 'angle' | 'swangle' | 'swiftshader' | undefined) ?? 'angle' },
      browserExecutable,
      onProgress: ({ progress }) => {
        const pct = Math.floor(progress * 20) * 5;
        if (pct !== last) {
          last = pct;
          process.stdout.write(`\r  rendering ${c.id}: ${pct}%   `);
        }
      },
    });
    process.stdout.write('\n');
    const j = loudnorm(tmp, out);
    fs.rmSync(tmp);
    console.log(
      `  ✓ ${path.relative(ROOT, out)}  (${((Date.now() - t0) / 1000).toFixed(0)}s, input ${j.input_i} LUFS -> ${LOUDNESS.I} LUFS)`,
    );
  }
};

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
