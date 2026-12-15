import { loadFont as loadCormorant } from '@remotion/google-fonts/CormorantGaramond';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';

// loadFont() registers a delayRender handle, so no frame is captured before the
// fonts are ready.
const cormorant = loadCormorant('normal', {
  weights: ['300', '400', '500', '600', '700'],
  subsets: ['latin', 'latin-ext'],
});
loadCormorant('italic', { weights: ['300', '400', '500', '600', '700'], subsets: ['latin', 'latin-ext'] });

const inter = loadInter('normal', { weights: ['300', '400', '500', '600', '800'], subsets: ['latin', 'latin-ext'] });

export const SERIF = cormorant.fontFamily;
export const SANS = inter.fontFamily;
