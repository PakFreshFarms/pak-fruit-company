# Credits and licences

Every third-party asset used by the VELOUR reels. All of them are free for commercial use with no attribution required. They are credited here anyway so their origin and licence can be checked.

**Stock media is not stored in this repository.** The Mixkit and Coverr licences allow the files to be used inside a finished video. They do not allow the raw files to be redistributed on their own. `npm run assets` downloads them again from the original source pages, using the manifests in `footage/manifest.json` and `audio/manifest.json`.

## Footage

| File (in `./footage`) | Used in | Source | Creator | Original | Licence |
|---|---|---|---|---|---|
| `monaco-superyacht.mp4` | Monaco | [Mixkit #5368: Aerial view of a beautiful landscape of a small island](https://mixkit.co/free-stock-video/aerial-view-of-a-beautiful-landscape-of-a-small-island-5368/) | Marco López | 3840×2160 | [Mixkit Stock Video Free License](https://mixkit.co/license/) |
| `monaco-harbor-golden.mp4` | Monaco | [Mixkit #40098: Sunset seen from a pacific coast](https://mixkit.co/free-stock-video/sunset-seen-from-a-pacific-coast-40098/) | Marco López | 3840×2160 | Mixkit Stock Video Free License |
| `monaco-champagne.mp4` | Monaco | [Mixkit #22739: Pouring champagne into a glass goblet on a dark background](https://mixkit.co/free-stock-video/pouring-champagne-into-a-glass-goblet-on-a-dark-background-22739/) | Mixkit contributor "arvizum" | 1080×1920 (native vertical) | Mixkit Stock Video Free License |
| `glacier-blue-hour.mp4` | The Impossible Request | [Mixkit #3308: Mist at the base of a snowy mountain](https://mixkit.co/free-stock-video/mist-at-the-base-of-a-snowy-mountain-3308/) | Mixkit contributor "rubenvelasco" | 1080×1920 (native vertical) | Mixkit Stock Video Free License |
| `jet-sunset.mp4` | London to Malé | [Mixkit #40102: Panorama from the window of an airplane at dusk](https://mixkit.co/free-stock-video/panorama-from-the-window-of-an-airplane-at-dusk-40102/) | Marco López | 3840×2160 | Mixkit Stock Video Free License |
| `jet-cabin-window.mp4` | London to Malé | [Coverr: Serene Aerial View from Airplane Window at Twilight](https://coverr.co/videos/serenity-in-the-skies-F21jZVc0iT) | Coverr | 1920×1080 (anonymous download) | [Coverr License](https://coverr.co/license) (stock library, not AI-generated) |
| `maldives-villas.mp4` | London to Malé | [Mixkit #2892: Bungalow stilt houses](https://mixkit.co/free-stock-video/bungalow-stilt-houses-2892/) | Mixkit contributor "asadphoto" | 1920×1080 | Mixkit Stock Video Free License |

All clips are trimmed, cropped to 9:16 and colour graded by `scripts/prepare-footage.ts`. The Mixkit and Coverr licences both allow this.

## Music

| File | Track | Creator | Licence |
|---|---|---|---|
| `audio/music/silent-descent.mp3` | [Silent Descent (Mixkit #614)](https://mixkit.co/free-stock-music/silent-descent-614/) | Eugenio Mininni | [Mixkit Music Free License](https://mixkit.co/license/) |

The Mixkit Music Free License covers web, social media, advertising and podcasts. It does **not** cover TV or radio broadcast, video games, or physical media (CD/DVD).

## Sound effects

All files are from Mixkit under the [Mixkit Sound Effects Free License](https://mixkit.co/license/).

| File (in `audio/sfx`) | Mixkit effect | Use |
|---|---|---|
| `logo-hit.mp3` | #788 Big cinematic impact | deep hit under the end-card logo |
| `soft-swoosh.mp3` | #1482 Ending wind swoosh | soft transition air |
| `deep-air-woosh.mp3` | #2604 Deep air woosh | soft transition air |
| `ocean-ambience.mp3` | #1191 Distant sea humming ambiance | sea bed (Monaco, Maldives) |
| `mountain-wind.mp3` | #1267 Wind in the top of the mountain | glacier coda |
| `jet-cabin-hum.mp3` | #1572 Plane engine hum in the track | jet and cabin |

## Fonts

| Font | Designer | Licence | Used for |
|---|---|---|---|
| Cormorant Garamond | Christian Thalmann (Catharsis Fonts) | SIL Open Font License 1.1 | headlines; the VELOUR wordmark |
| Inter | Rasmus Andersson | SIL Open Font License 1.1 | labels, CTA, map labels |
| Montserrat | Julieta Ulanovsky et al. | SIL Open Font License 1.1 | the "LUXURY CONCIERGE" line of the logo |

The headline fonts load through `@remotion/google-fonts`. The logo font files are in `logo/fonts` (see `logo/fonts/OFL.txt`).

## Map data

- Land outlines: [world-atlas](https://github.com/topojson/world-atlas) `land-50m` (ISC licence), derived from [Natural Earth](https://www.naturalearthdata.com/), which is public domain.

## Logo

`logo/velour-logo*.svg` is a recreation of the VELOUR wordmark, made for these reels from the open-licence fonts above. The VELOUR name and brand belong to VELOUR.
