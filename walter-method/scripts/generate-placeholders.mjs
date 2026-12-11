// Generates calm, tonal placeholder photographs into src/assets/images.
// Every file is a stand-in: replace it with real photography using the SAME
// filename and Astro will regenerate AVIF/WebP and responsive sizes on build.
// Run with: npm run images
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(root, '..', 'src', 'assets', 'images');
await mkdir(out, { recursive: true });

const grain = (id) => `
  <filter id="g${id}"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/>
  <feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0.09 0"/></filter>`;

const grad = (id, stops, vertical = true) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">${stops
    .map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`)
    .join('')}</linearGradient>`;

// Scenes are drawn on a 1600 x 1000 canvas (or as given) and scaled.
const scenes = {
  // Sea horizon at dusk with a distant hull silhouette
  sea: (w, h) => `
    <defs>${grad('sky', [[0, '#2b2a28'], [0.55, '#8a7a63'], [0.62, '#c9b896']])}${grad('sea', [[0, '#5c564c'], [1, '#161614']])}${grain('s')}</defs>
    <rect width="${w}" height="${h}" fill="url(#sky)"/>
    <circle cx="${w * 0.68}" cy="${h * 0.6}" r="${h * 0.05}" fill="#e8dcc2" opacity="0.55"/>
    <rect y="${h * 0.62}" width="${w}" height="${h * 0.38}" fill="url(#sea)"/>
    ${Array.from({ length: 14 }, (_, i) => `<rect x="${(i * 137) % w}" y="${h * 0.64 + i * h * 0.024}" width="${w * 0.22}" height="1.5" fill="#d8c9a8" opacity="${0.18 - i * 0.01}"/>`).join('')}
    <path d="M${w * 0.18} ${h * 0.618} l${w * 0.16} 0 l-${w * 0.012} ${h * 0.014} l-${w * 0.14} 0z" fill="#1a1917" opacity="0.85"/>
    <rect x="${w * 0.22}" y="${h * 0.602}" width="${w * 0.07}" height="${h * 0.016}" fill="#1a1917" opacity="0.85"/>
    <rect width="${w}" height="${h}" filter="url(#gs)"/>`,
  // Alpine ridges
  alpine: (w, h) => `
    <defs>${grad('sky', [[0, '#d9d4c8'], [1, '#a9a395']])}${grain('a')}</defs>
    <rect width="${w}" height="${h}" fill="url(#sky)"/>
    <path d="M0 ${h * 0.62} L${w * 0.18} ${h * 0.34} L${w * 0.3} ${h * 0.48} L${w * 0.47} ${h * 0.22} L${w * 0.66} ${h * 0.5} L${w * 0.8} ${h * 0.36} L${w} ${h * 0.56} V${h} H0z" fill="#7d786c"/>
    <path d="M${w * 0.47} ${h * 0.22} L${w * 0.52} ${h * 0.29} L${w * 0.49} ${h * 0.28} L${w * 0.45} ${h * 0.25}z" fill="#efebe2" opacity="0.8"/>
    <path d="M0 ${h * 0.74} L${w * 0.25} ${h * 0.52} L${w * 0.42} ${h * 0.66} L${w * 0.62} ${h * 0.55} L${w} ${h * 0.72} V${h} H0z" fill="#4b4840"/>
    <path d="M0 ${h * 0.88} Q${w * 0.4} ${h * 0.72} ${w} ${h * 0.86} V${h} H0z" fill="#22211e"/>
    <rect width="${w}" height="${h}" filter="url(#ga)"/>`,
  // Coastal road winding beside the sea
  coast: (w, h) => `
    <defs>${grad('sky', [[0, '#cfd0c9'], [1, '#ebe6da']])}${grad('sea', [[0, '#7c8580'], [1, '#4d5551']])}${grain('c')}</defs>
    <rect width="${w}" height="${h}" fill="url(#sky)"/>
    <rect y="${h * 0.45}" width="${w}" height="${h * 0.55}" fill="url(#sea)"/>
    <path d="M${w * 0.42} 0 L${w} 0 V${h} H${w * 0.3} Q${w * 0.55} ${h * 0.7} ${w * 0.5} ${h * 0.45} Q${w * 0.46} ${h * 0.2} ${w * 0.42} 0z" fill="#8b7f6a"/>
    <path d="M${w * 0.38} ${h} Q${w * 0.62} ${h * 0.68} ${w * 0.58} ${h * 0.42} Q${w * 0.55} ${h * 0.2} ${w * 0.6} 0" stroke="#d8d1c3" stroke-width="${w * 0.018}" fill="none"/>
    <path d="M${w * 0.38} ${h} Q${w * 0.62} ${h * 0.68} ${w * 0.58} ${h * 0.42} Q${w * 0.55} ${h * 0.2} ${w * 0.6} 0" stroke="#6b6253" stroke-width="2" stroke-dasharray="18 22" fill="none"/>
    <rect width="${w}" height="${h}" filter="url(#gc)"/>`,
  // Forest trail
  trail: (w, h) => `
    <defs>${grad('sky', [[0, '#bdb7a6'], [1, '#6e6a5c']])}${grain('t')}</defs>
    <rect width="${w}" height="${h}" fill="url(#sky)"/>
    ${Array.from({ length: 18 }, (_, i) => { const x = (i * 97 + (i % 3) * 41) % w; return `<rect x="${x}" y="0" width="${8 + (i % 4) * 7}" height="${h}" fill="#2e2c26" opacity="${0.25 + (i % 5) * 0.12}"/>`; }).join('')}
    <path d="M${w * 0.44} ${h * 0.55} L${w * 0.56} ${h * 0.55} L${w * 0.85} ${h} L${w * 0.15} ${h}z" fill="#a39780" opacity="0.9"/>
    <rect width="${w}" height="${h}" filter="url(#gt)"/>`,
  // Private gym: architectural interior with window light
  gym: (w, h) => `
    <defs>${grad('wall', [[0, '#3a3834'], [1, '#1c1b19']], false)}${grad('light', [[0, '#e9e1d0'], [1, '#b9ad94']])}${grain('y')}</defs>
    <rect width="${w}" height="${h}" fill="url(#wall)"/>
    <rect x="${w * 0.55}" y="${h * 0.08}" width="${w * 0.36}" height="${h * 0.62}" fill="url(#light)" opacity="0.85"/>
    ${[0.67, 0.79].map((x) => `<rect x="${w * x}" y="${h * 0.08}" width="6" height="${h * 0.62}" fill="#2a2926"/>`).join('')}
    <rect y="${h * 0.76}" width="${w}" height="${h * 0.24}" fill="#5a5247"/>
    <path d="M${w * 0.55} ${h * 0.76} L${w * 0.91} ${h * 0.76} L${w} ${h} L${w * 0.42} ${h}z" fill="#c8bba0" opacity="0.22"/>
    <rect x="${w * 0.12}" y="${h * 0.58}" width="${w * 0.3}" height="10" fill="#141412"/>
    <circle cx="${w * 0.12}" cy="${h * 0.585}" r="${h * 0.07}" fill="#121210"/><circle cx="${w * 0.42}" cy="${h * 0.585}" r="${h * 0.07}" fill="#121210"/>
    <rect x="${w * 0.1}" y="${h * 0.7}" width="${w * 0.34}" height="${h * 0.04}" fill="#26241f"/>
    <rect width="${w}" height="${h}" filter="url(#gy)"/>`,
  // Spa / recovery suite: arches and still water
  spa: (w, h) => `
    <defs>${grad('wall', [[0, '#e7e1d5'], [1, '#c9bfae']])}${grad('pool', [[0, '#9aa39d'], [1, '#5f6a66']])}${grain('p')}</defs>
    <rect width="${w}" height="${h}" fill="url(#wall)"/>
    ${[0.12, 0.4, 0.68].map((x) => `<path d="M${w * x} ${h * 0.72} V${h * 0.34} a${w * 0.1} ${w * 0.1} 0 0 1 ${w * 0.2} 0 V${h * 0.72}z" fill="#b3a792" opacity="0.7"/>`).join('')}
    <rect y="${h * 0.72}" width="${w}" height="${h * 0.28}" fill="url(#pool)"/>
    ${[0.12, 0.4, 0.68].map((x) => `<rect x="${w * x}" y="${h * 0.74}" width="${w * 0.2}" height="${h * 0.12}" fill="#d7cdb9" opacity="0.18"/>`).join('')}
    <rect width="${w}" height="${h}" filter="url(#gp)"/>`,
  // Residence: calm living space with long horizontal lines
  residence: (w, h) => `
    <defs>${grad('wall', [[0, '#d8d1c2'], [1, '#b2a893']])}${grain('r')}</defs>
    <rect width="${w}" height="${h}" fill="url(#wall)"/>
    <rect x="${w * 0.08}" y="${h * 0.14}" width="${w * 0.5}" height="${h * 0.5}" fill="#7f8b86" opacity="0.55"/>
    <rect x="${w * 0.08}" y="${h * 0.48}" width="${w * 0.5}" height="${h * 0.16}" fill="#4f5753" opacity="0.6"/>
    <rect y="${h * 0.7}" width="${w}" height="${h * 0.3}" fill="#8a7d67"/>
    <rect x="${w * 0.52}" y="${h * 0.6}" width="${w * 0.4}" height="${h * 0.14}" rx="8" fill="#ece6da"/>
    <rect x="${w * 0.52}" y="${h * 0.56}" width="${w * 0.4}" height="${h * 0.06}" rx="8" fill="#dcd4c5"/>
    <rect x="${w * 0.66}" y="${h * 0.2}" width="2" height="${h * 0.24}" fill="#3a3732"/>
    <circle cx="${w * 0.66}" cy="${h * 0.46}" r="${h * 0.04}" fill="#f3ecd9" opacity="0.9"/>
    <rect width="${w}" height="${h}" filter="url(#gr)"/>`,
  // Deck of a yacht: teak lines in perspective
  deck: (w, h) => `
    <defs>${grad('sky', [[0, '#c7c9c4'], [1, '#e5e0d4']])}${grad('teak', [[0, '#8f7252'], [1, '#5b4430']])}${grain('d')}</defs>
    <rect width="${w}" height="${h}" fill="url(#sky)"/>
    <rect y="${h * 0.38}" width="${w}" height="${h * 0.12}" fill="#6f7a78"/>
    <path d="M0 ${h * 0.5} H${w} V${h} H0z" fill="url(#teak)"/>
    ${Array.from({ length: 16 }, (_, i) => `<line x1="${w * 0.5}" y1="${h * 0.5}" x2="${(i / 15) * w * 1.6 - w * 0.3}" y2="${h}" stroke="#3e2e21" stroke-width="2" opacity="0.6"/>`).join('')}
    <rect y="${h * 0.47}" width="${w}" height="${h * 0.035}" fill="#ece8df"/>
    ${Array.from({ length: 9 }, (_, i) => `<rect x="${w * 0.05 + i * w * 0.115}" y="${h * 0.3}" width="4" height="${h * 0.17}" fill="#d9d5cc"/>`).join('')}
    <rect y="${h * 0.3}" width="${w}" height="4" fill="#d9d5cc"/>
    <rect width="${w}" height="${h}" filter="url(#gd)"/>`,
  // Portrait placeholder: soft studio backdrop with an abstract figure
  portrait: (w, h) => `
    <defs><radialGradient id="bg" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stop-color="#8b8579"/><stop offset="1" stop-color="#2a2825"/></radialGradient>${grain('o')}</defs>
    <rect width="${w}" height="${h}" fill="url(#bg)"/>
    <ellipse cx="${w * 0.5}" cy="${h * 0.36}" rx="${w * 0.13}" ry="${w * 0.16}" fill="#1d1c1a"/>
    <path d="M${w * 0.14} ${h} Q${w * 0.18} ${h * 0.6} ${w * 0.5} ${h * 0.58} Q${w * 0.82} ${h * 0.6} ${w * 0.86} ${h}z" fill="#1d1c1a"/>
    <rect width="${w}" height="${h}" filter="url(#go)"/>`,
};

const files = [
  ['hero-sea', 'sea', 2400, 1500],
  ['method-residence', 'residence', 2000, 1250],
  ['service-residential', 'gym', 1800, 1200],
  ['service-yacht', 'deck', 1800, 1200],
  ['service-design', 'spa', 1800, 1200],
  ['service-retreats', 'alpine', 1800, 1200],
  ['ben-portrait', 'portrait', 1200, 1500],
  ['about-yacht', 'sea', 2000, 1250],
  ['retreat-hiking', 'alpine', 1400, 1000],
  ['retreat-cycling', 'coast', 1400, 1000],
  ['retreat-running', 'trail', 1400, 1000],
  ['portfolio-1', 'gym', 1400, 1000],
  ['portfolio-2', 'spa', 1400, 1000],
  ['portfolio-3', 'deck', 1400, 1000],
  ['portfolio-4', 'residence', 1400, 1000],
  ['portfolio-5', 'gym', 1400, 1000],
  ['portfolio-6', 'spa', 1400, 1000],
  ['journal-yacht-gym', 'deck', 1800, 1100],
  ['journal-travel', 'coast', 1800, 1100],
  ['journal-recovery', 'spa', 1800, 1100],
  ['cta-coast', 'coast', 2400, 1400],
];

for (const [name, scene, w, h] of files) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${scenes[scene](w, h)}</svg>`;
  await sharp(Buffer.from(svg)).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(out, `${name}.jpg`));
}

// Social sharing image (1200 x 630) lives in /public so it has a stable URL.
const ogDir = path.join(root, '..', 'public', 'og');
await mkdir(ogDir, { recursive: true });
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  ${scenes.sea(1200, 630)}
  <rect width="1200" height="630" fill="#111111" opacity="0.45"/>
  <text x="600" y="300" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="76" fill="#F4F2ED" letter-spacing="2">The Walter Method</text>
  <line x1="540" y1="345" x2="660" y2="345" stroke="#A88B5A" stroke-width="1.5"/>
  <text x="600" y="395" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="20" fill="#F4F2ED" letter-spacing="6">PRIVATE WELLNESS CONSULTANCY · LONDON · GLOBAL</text>
</svg>`;
await sharp(Buffer.from(og)).jpeg({ quality: 85, mozjpeg: true }).toFile(path.join(ogDir, 'default.jpg'));

console.log(`Generated ${files.length} placeholders and og/default.jpg`);
