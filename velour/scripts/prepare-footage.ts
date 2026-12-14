/**
 * Builds every graded, 9:16 clip in ./footage from footage/manifest.json.
 *
 *   npm run prepare:footage            # all clips
 *   npm run prepare:footage -- monaco-superyacht   # one clip
 *
 * For each clip:
 *   1. download the original once into footage/_raw (Mixkit download page or
 *      Coverr's public download link), politely and with 429 back-off
 *   2. trim, crop to 9:16 (optionally tracking a moving subject), scale
 *   3. apply the house grade in 16-bit RGB so every clip looks like it was shot
 *      by the same cinematographer, then encode a near-lossless intermediate
 *
 * Raw and graded clips are NOT committed (stock licences forbid redistributing
 * the files on their own); this script recreates them anywhere.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { downloadTo, resolveMixkitUrl } from './lib/mixkit';

const ROOT = path.resolve(__dirname, '..');
const FOOTAGE = path.join(ROOT, 'footage');
const RAW = path.join(FOOTAGE, '_raw');

export type Grade = {
  /** Exposure in stops. */
  exposure?: number;
  /** Saturation multiplier on top of the house look (house = 0.82). */
  saturation?: number;
  /** Extra warmth in the mid-tones, -0.1..0.1. */
  warmth?: number;
  /** Extra coolness in the shadows (pushes blue/teal), 0..0.1. */
  coolShadows?: number;
  /** Contrast: 1 = house curve, <1 flatter, >1 punchier. */
  contrast?: number;
  /** Pull highlights down further, 0..0.1. */
  highlightRolloff?: number;
};

export type ClipEntry = {
  file: string;
  source: 'mixkit' | 'coverr';
  id: string;
  /** Mixkit: "2160p" | "1080p". Coverr: ignored (public 1080p link). */
  quality?: string;
  /** Coverr only: the public download link. */
  url?: string;
  title: string;
  author: string;
  page: string;
  license: string;
  start: number;
  duration: number;
  /** Horizontal crop position 0..1 (left..right). [a, b] pans linearly. */
  cropX?: number | [number, number];
  grade?: Grade;
  note?: string;
};

const HOUSE = {
  saturation: 0.82,
  // Lifted blacks, gentle S, soft highlight roll-off.
  curve: (contrast: number, roll: number) => {
    const c = (v: number) => 0.5 + (v - 0.5) * contrast;
    const pts: [number, number][] = [
      [0, 0.035],
      [0.12, Math.max(0.06, c(0.115))],
      [0.5, 0.51],
      [0.82, Math.min(0.86, c(0.835))],
      [1, 0.95 - roll],
    ];
    return pts.map(([x, y]) => `${x}/${y.toFixed(4)}`).join(' ');
  },
};

const satMatrix = (s: number) => {
  // Rec.709 luma weights.
  const [lr, lg, lb] = [0.2126, 0.7152, 0.0722];
  const a = (1 - s) * lr;
  const b = (1 - s) * lg;
  const c = (1 - s) * lb;
  const f = (n: number) => n.toFixed(5);
  return `colorchannelmixer=rr=${f(a + s)}:rg=${f(b)}:rb=${f(c)}:gr=${f(a)}:gg=${f(b + s)}:gb=${f(c)}:br=${f(a)}:bg=${f(b)}:bb=${f(c + s)}`;
};

const gradeChain = (g: Grade = {}) => {
  const ev = g.exposure ?? 0;
  const k = Math.pow(2, ev);
  const warmth = 0.045 + (g.warmth ?? 0);
  const cool = 0.025 + (g.coolShadows ?? 0);
  const sat = HOUSE.saturation * (g.saturation ?? 1);
  const parts = ['format=gbrp16le'];
  if (ev !== 0) parts.push(`lutrgb=r='clip(val*${k.toFixed(4)},0,maxval)':g='clip(val*${k.toFixed(4)},0,maxval)':b='clip(val*${k.toFixed(4)},0,maxval)'`);
  parts.push(
    `curves=master='${HOUSE.curve(g.contrast ?? 1, g.highlightRolloff ?? 0)}'`,
    // Cool, slightly teal shadows; warm golden mids; softly warm highlights.
    `colorbalance=rs=${(-cool).toFixed(3)}:gs=${(cool * 0.2).toFixed(3)}:bs=${cool.toFixed(3)}:rm=${warmth.toFixed(3)}:gm=${(warmth * 0.35).toFixed(3)}:bm=${(-warmth).toFixed(3)}:rh=0.02:gh=0.01:bh=-0.025`,
    satMatrix(sat),
  );
  return parts.join(',');
};

const probe = (file: string) => {
  const out = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', file])
    .toString()
    .trim()
    .split(',')
    .map(Number);
  return { w: out[0], h: out[1] };
};

const ensureRaw = async (c: ClipEntry) => {
  const raw = path.join(RAW, `${c.source}-${c.id}-${c.quality ?? '1080p'}.mp4`);
  if (fs.existsSync(raw)) return raw;
  console.log(`  downloading ${c.source} ${c.id}…`);
  const url = c.source === 'mixkit' ? await resolveMixkitUrl(c.id, c.quality ?? '2160p') : c.url!;
  await downloadTo(url, raw);
  return raw;
};

const build = async (c: ClipEntry) => {
  const raw = await ensureRaw(c);
  const out = path.join(FOOTAGE, c.file);
  const { w, h } = probe(raw);
  const vertical = h > w;
  let crop = '';
  let scale: string;
  if (vertical) {
    scale = 'scale=1080:1920:flags=lanczos';
  } else {
    const cw = `trunc(ih*9/16/2)*2`;
    const [a, b] = Array.isArray(c.cropX) ? c.cropX : [c.cropX ?? 0.5, c.cropX ?? 0.5];
    const xExpr = a === b ? `(iw-ow)*${a}` : `(iw-ow)*(${a}+(${b - a})*t/${c.duration})`;
    crop = `crop=${cw}:ih:'${xExpr}':0,`;
    // 4K sources keep full detail (1216x2160) for the Ken Burns push;
    // 1080p sources are upscaled once, here, with Lanczos.
    scale = h >= 2160 ? 'scale=1216:2160:flags=lanczos' : 'scale=1080:1920:flags=lanczos';
  }
  const vf = `${crop}${scale},${gradeChain(c.grade)},format=yuv420p`;
  console.log(`  ${c.file}: ${w}x${h} -> ${vertical ? 'vertical' : 'crop'} ${c.start}s +${c.duration}s`);
  execFileSync(
    'ffmpeg',
    [
      '-v', 'error', '-y',
      '-ss', String(c.start), '-i', raw, '-t', String(c.duration),
      '-vf', vf,
      '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '12', '-g', '24',
      '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
      '-movflags', '+faststart', out,
    ],
    { stdio: 'inherit' },
  );
};

const main = async () => {
  const manifest: { clips: ClipEntry[] } = JSON.parse(fs.readFileSync(path.join(FOOTAGE, 'manifest.json'), 'utf8'));
  const only = process.argv.slice(2);
  for (const c of manifest.clips) {
    if (only.length && !only.some((o) => c.file.includes(o))) continue;
    await build(c);
  }
  console.log('Footage ready.');
};

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
