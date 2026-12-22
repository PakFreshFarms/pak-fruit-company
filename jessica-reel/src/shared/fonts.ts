import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

// Inter, served locally from public/fonts (no network needed at render time).
export const loadInter = () =>
  Promise.all(
    [400, 500, 600, 700, 800, 900].map((w) =>
      loadFont({family: 'Inter', url: staticFile(`fonts/inter-latin-${w}-normal.woff2`), weight: String(w)}),
    ),
  );
