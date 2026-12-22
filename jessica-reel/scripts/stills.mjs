// Usage: node scripts/stills.mjs <outDir> <frame> [frame...]   (or name=frame)
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';
const [outDir, ...frames] = process.argv.slice(2);
fs.mkdirSync(outDir, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const browserExecutable = process.env.REMOTION_BROWSER || '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const comp = await selectComposition({serveUrl, id: process.env.COMP || 'RealEstateReel', inputProps: {}, browserExecutable});
for (const fr of frames) {
  const [name, f] = fr.includes('=') ? fr.split('=') : [`f${fr}`, fr];
  await renderStill({serveUrl, composition: comp, frame: Number(f), output: path.join(outDir, `${name}.png`), browserExecutable});
  console.log('wrote', name);
}
