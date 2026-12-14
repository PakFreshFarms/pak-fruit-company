/**
 * Downloads the music and sound effects listed in audio/manifest.json from
 * Mixkit's official download pages (politely, with 429 back-off).
 *
 *   npm run prepare:audio
 *
 * Audio files are NOT committed: the Mixkit licences forbid redistributing
 * them on their own. This script recreates them anywhere.
 */
import fs from 'node:fs';
import path from 'node:path';
import { downloadTo, resolveMixkitUrl } from './lib/mixkit';

const AUDIO = path.resolve(__dirname, '..', 'audio');

type AudioAsset = { file: string; kind: 'music' | 'sfx'; id: string; title: string; author: string; page: string; license: string };

const main = async () => {
  const { assets }: { assets: AudioAsset[] } = JSON.parse(fs.readFileSync(path.join(AUDIO, 'manifest.json'), 'utf8'));
  for (const a of assets) {
    const dest = path.join(AUDIO, a.file);
    if (fs.existsSync(dest)) continue;
    console.log(`  downloading ${a.kind} ${a.id} -> ${a.file}`);
    await downloadTo(await resolveMixkitUrl(a.id, '', a.kind), dest);
  }
  console.log('Audio ready.');
};

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
