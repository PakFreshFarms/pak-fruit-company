// Minimal, polite Mixkit downloader. Resolves the official download URL from
// the same download page a browser uses, waits between requests, and backs off
// on HTTP 429. Never bypasses any block.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const UA =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const curl = (args: string[]) =>
  execFileSync('curl', ['-sL', '-A', UA, '--max-time', '600', ...args], { maxBuffer: 64 * 1024 * 1024 });

const fetchText = async (url: string): Promise<string> => {
  for (let attempt = 0; attempt < 4; attempt++) {
    await sleep(2500);
    const out = curl(['-w', '\n%{http_code}', url]).toString('utf8');
    const i = out.lastIndexOf('\n');
    const code = out.slice(i + 1).trim();
    if (code === '200') return out.slice(0, i);
    if (code === '429') {
      console.log(`  Mixkit asked us to slow down (429). Waiting ${90 * (attempt + 1)}s…`);
      await sleep(90_000 * (attempt + 1));
      continue;
    }
    throw new Error(`GET ${url} -> HTTP ${code}`);
  }
  throw new Error(`GET ${url} kept returning 429`);
};

/** type: "2160p" | "1080p" | "720p" */
export const resolveMixkitUrl = async (id: string, type = '', kind: 'video' | 'music' | 'sfx' = 'video') => {
  const base = { video: 'free-stock-video', music: 'free-stock-music', sfx: 'free-sound-effects' }[kind];
  const html = await fetchText(
    `https://mixkit.co/${base}/download/${id}/` + (type ? `?context=item&type=${type}` : ''),
  );
  const m = /data-download--modal-url-value="([^"]+)"/.exec(html);
  if (!m) throw new Error(`Mixkit ${id} (${type}): download URL not found`);
  return m[1];
};

export const downloadTo = async (url: string, dest: string) => {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const tmp = `${dest}.part`;
  curl(['-o', tmp, '--retry', '3', url]);
  const size = fs.statSync(tmp).size;
  if (size < 10_000) throw new Error(`download too small (${size} bytes): ${url}`);
  fs.renameSync(tmp, dest);
};
