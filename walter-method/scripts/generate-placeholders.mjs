/**
 * Generates tonal placeholder photography into src/images.
 * These are stand-ins only. Replace each file with real photography
 * of the same name (see src/images/README.md for suggested Unsplash shots).
 * Run: npm run images
 */
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const out = fileURLToPath(new URL('../src/images/', import.meta.url));
const pub = fileURLToPath(new URL('../public/', import.meta.url));
mkdirSync(out, { recursive: true });
// LABELS=0 npm run images  -> placeholders without the printed "PLACEHOLDER" caption (for client previews)
const showLabels = process.env.LABELS !== '0';

const scenes = {
  sea: (w, h, c) => `
    <rect width="${w}" height="${h * 0.55}" fill="url(#sky)"/>
    <rect y="${h * 0.55}" width="${w}" height="${h * 0.45}" fill="url(#sea)"/>
    <rect y="${h * 0.548}" width="${w}" height="2" fill="${c.light}" opacity=".5"/>
    <path d="M${w * 0.18} ${h * 0.62} L${w * 0.82} ${h * 0.62} L${w * 0.74} ${h * 0.7} L${w * 0.24} ${h * 0.7} Z" fill="${c.dark}" opacity=".85"/>
    <path d="M${w * 0.3} ${h * 0.62} L${w * 0.36} ${h * 0.565} L${w * 0.62} ${h * 0.565} L${w * 0.68} ${h * 0.62} Z" fill="${c.dark}" opacity=".7"/>
    <circle cx="${w * 0.78}" cy="${h * 0.28}" r="${h * 0.06}" fill="${c.light}" opacity=".35"/>`,
  deck: (w, h, c) => `
    <rect width="${w}" height="${h}" fill="url(#sky)"/>
    <rect y="${h * 0.42}" width="${w}" height="${h * 0.12}" fill="url(#sea)"/>
    ${Array.from({ length: 14 }, (_, i) => `<path d="M${w / 2} ${h * 0.54} L${(i / 13) * w * 1.6 - w * 0.3} ${h}" stroke="${c.dark}" stroke-width="2" opacity=".25"/>`).join('')}
    <rect y="${h * 0.54}" width="${w}" height="${h * 0.46}" fill="${c.mid}" opacity=".55"/>
    <rect x="0" y="${h * 0.36}" width="${w}" height="3" fill="${c.dark}" opacity=".5"/>`,
  gym: (w, h, c) => `
    <rect width="${w}" height="${h}" fill="url(#sky)"/>
    ${Array.from({ length: 5 }, (_, i) => `<rect x="${w * (0.08 + i * 0.18)}" y="${h * 0.12}" width="${w * 0.12}" height="${h * 0.5}" fill="${c.light}" opacity=".18"/>`).join('')}
    <rect y="${h * 0.7}" width="${w}" height="${h * 0.3}" fill="${c.dark}" opacity=".55"/>
    <rect x="${w * 0.2}" y="${h * 0.62}" width="${w * 0.6}" height="6" fill="${c.dark}"/>
    <rect x="${w * 0.18}" y="${h * 0.56}" width="${w * 0.03}" height="${h * 0.14}" rx="4" fill="${c.dark}"/>
    <rect x="${w * 0.79}" y="${h * 0.56}" width="${w * 0.03}" height="${h * 0.14}" rx="4" fill="${c.dark}"/>`,
  alpine: (w, h, c) => `
    <rect width="${w}" height="${h}" fill="url(#sky)"/>
    <path d="M0 ${h * 0.7} L${w * 0.22} ${h * 0.32} L${w * 0.34} ${h * 0.48} L${w * 0.52} ${h * 0.2} L${w * 0.7} ${h * 0.5} L${w * 0.82} ${h * 0.38} L${w} ${h * 0.62} L${w} ${h} L0 ${h} Z" fill="${c.mid}"/>
    <path d="M${w * 0.52} ${h * 0.2} L${w * 0.58} ${h * 0.3} L${w * 0.54} ${h * 0.29} L${w * 0.49} ${h * 0.25} Z" fill="${c.light}" opacity=".8"/>
    <path d="M0 ${h * 0.82} Q${w * 0.3} ${h * 0.66} ${w * 0.6} ${h * 0.8} T${w} ${h * 0.76} L${w} ${h} L0 ${h} Z" fill="${c.dark}"/>`,
  coast: (w, h, c) => `
    <rect width="${w}" height="${h * 0.5}" fill="url(#sky)"/>
    <rect y="${h * 0.5}" width="${w}" height="${h * 0.5}" fill="url(#sea)"/>
    <path d="M0 ${h * 0.6} Q${w * 0.4} ${h * 0.4} ${w} ${h * 0.46} L${w} ${h} L0 ${h} Z" fill="${c.mid}"/>
    <path d="M${w * 0.1} ${h} Q${w * 0.45} ${h * 0.7} ${w * 0.95} ${h * 0.55}" stroke="${c.light}" stroke-width="${h * 0.03}" fill="none" opacity=".6"/>
    <path d="M0 ${h * 0.9} Q${w * 0.5} ${h * 0.75} ${w} ${h * 0.82} L${w} ${h} L0 ${h} Z" fill="${c.dark}"/>`,
  spa: (w, h, c) => `
    <rect width="${w}" height="${h}" fill="url(#sky)"/>
    ${[0.12, 0.4, 0.68].map((x) => `<path d="M${w * x} ${h * 0.75} L${w * x} ${h * 0.35} A${w * 0.1} ${w * 0.1} 0 0 1 ${w * (x + 0.2)} ${h * 0.35} L${w * (x + 0.2)} ${h * 0.75} Z" fill="${c.light}" opacity=".2"/>`).join('')}
    <rect y="${h * 0.75}" width="${w}" height="${h * 0.25}" fill="url(#sea)"/>
    <rect y="${h * 0.75}" width="${w}" height="2" fill="${c.light}" opacity=".5"/>`,
  portrait: (w, h, c) => `
    <rect width="${w}" height="${h}" fill="url(#sky)"/>
    <circle cx="${w / 2}" cy="${h * 0.38}" r="${w * 0.15}" fill="${c.dark}" opacity=".75"/>
    <path d="M${w * 0.18} ${h} Q${w * 0.2} ${h * 0.58} ${w / 2} ${h * 0.58} Q${w * 0.8} ${h * 0.58} ${w * 0.82} ${h} Z" fill="${c.dark}" opacity=".8"/>`,
};

const palettes = {
  ocean: { top: '#c9c3b6', bottom: '#8f8a80', seaTop: '#4c5a60', seaBottom: '#1e2629', light: '#f4f2ed', mid: '#6d6a63', dark: '#161616' },
  stone: { top: '#d9d3c7', bottom: '#a69e90', seaTop: '#7b7468', seaBottom: '#3d3934', light: '#f4f2ed', mid: '#8c8476', dark: '#1a1a1a' },
  night: { top: '#3a3732', bottom: '#151515', seaTop: '#2a2a28', seaBottom: '#0d0d0d', light: '#a88b5a', mid: '#2e2c29', dark: '#0b0b0b' },
  brass: { top: '#d8c7a6', bottom: '#a88b5a', seaTop: '#6e5d40', seaBottom: '#2b241a', light: '#f4f2ed', mid: '#7d6845', dark: '#1c1812' },
  alpine: { top: '#e3e1dc', bottom: '#b9b6ae', seaTop: '#6b6e6a', seaBottom: '#2f322f', light: '#ffffff', mid: '#5f625d', dark: '#22241f' },
};

const images = [
  ['hero-superyacht', 2400, 1500, 'sea', 'ocean', 'Superyacht at anchor, golden hour'],
  ['yacht-deck', 1800, 1200, 'deck', 'ocean', 'Superyacht aft deck'],
  ['private-gym', 1800, 1200, 'gym', 'night', 'Private residence gym'],
  ['estate-gym', 1800, 1200, 'gym', 'stone', 'Estate training studio'],
  ['training-session', 1600, 2000, 'gym', 'brass', 'Coaching session, close detail'],
  ['alpine-hiking', 1800, 1200, 'alpine', 'alpine', 'Alpine hiking route'],
  ['coastal-cycling', 1800, 1200, 'coast', 'stone', 'Coastal road cycling'],
  ['trail-running', 1800, 1200, 'alpine', 'stone', 'Trail running, high ground'],
  ['spa-interior', 1800, 1200, 'spa', 'stone', 'Private spa interior'],
  ['recovery-suite', 1800, 1200, 'spa', 'night', 'Recovery suite, cold plunge'],
  ['coach-portrait', 1200, 1500, 'portrait', 'stone', 'Ben Walter, portrait'],
  ['travel-residence', 1800, 1200, 'coast', 'brass', 'Terrace between residences'],
  ['portfolio-01', 1400, 1050, 'gym', 'night', 'Project placeholder 01'],
  ['portfolio-02', 1400, 1050, 'spa', 'stone', 'Project placeholder 02'],
  ['portfolio-03', 1400, 1050, 'deck', 'ocean', 'Project placeholder 03'],
  ['portfolio-04', 1400, 1050, 'spa', 'night', 'Project placeholder 04'],
  ['portfolio-05', 1400, 1050, 'gym', 'stone', 'Project placeholder 05'],
  ['portfolio-06', 1400, 1050, 'gym', 'brass', 'Project placeholder 06'],
];

function svg(w, h, scene, pal, label) {
  const c = palettes[pal];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.top}"/><stop offset="1" stop-color="${c.bottom}"/></linearGradient>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.seaTop}"/><stop offset="1" stop-color="${c.seaBottom}"/></linearGradient>
    <radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
  </defs>
  ${scenes[scene](w, h, c)}
  <rect width="${w}" height="${h}" fill="url(#vig)"/>
  ${showLabels ? `<text x="${w * 0.04}" y="${h - h * 0.05}" font-family="sans-serif" font-size="${Math.round(h * 0.022)}" letter-spacing="3" fill="#f4f2ed" opacity=".7">PLACEHOLDER · ${label.toUpperCase()}</text>` : ''}
</svg>`;
}

for (const [name, w, h, scene, pal, label] of images) {
  await sharp(Buffer.from(svg(w, h, scene, pal, label)))
    .blur(1.2)
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`${out}${name}.jpg`);
  console.log('wrote', name);
}

// Default social share image (1200x630) served from /public.
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#111111"/>
  <rect x="40" y="40" width="1120" height="550" fill="none" stroke="#a88b5a" stroke-width="1"/>
  <text x="600" y="300" text-anchor="middle" font-family="serif" font-size="78" fill="#f4f2ed" letter-spacing="2">The Walter Method</text>
  <text x="600" y="370" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#c9b48c" letter-spacing="8">PRIVATE WELLNESS CONSULTANCY</text>
  <text x="600" y="520" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#bdb8ae" letter-spacing="5">LONDON · AVAILABLE GLOBALLY</text>
</svg>`;
await sharp(Buffer.from(og)).jpeg({ quality: 85, mozjpeg: true }).toFile(`${pub}og-default.jpg`);
console.log('wrote og-default');
