# VELOUR reel system

Remotion (React + TypeScript) templates that turn a small JSON file into a finished 1080×1920 brand reel for VELOUR. The look, typography, motion, sound and end card are shared by every template, so each new reel only needs a config.

```
configs/          one JSON per reel  →  out/<id>.mp4
footage/          graded 9:16 clips (built from footage/manifest.json)
audio/            music + sound effects (built from audio/manifest.json)
logo/             VELOUR wordmark SVGs + font files
src/brand/        colours, type sizes, safe zone, motion (tokens.ts)
src/components/   film look, headline, end card, globe, soundtrack
src/engine/       Reel.tsx: the shared renderer every template uses
src/templates/    HybridStory · ImpossibleRequest · RouteMap
scripts/          asset preparation + batch render
```

## First run

Requirements: Node 20+ and ffmpeg on the PATH.

```bash
npm install
```

```bash
npm run assets
```

`npm run assets` downloads the stock clips, music and sound effects from their original sources, then trims, crops and grades the footage. It needs to run only once. The media files are not committed, because their licences forbid redistributing them on their own.

```bash
npm run render
```

This renders every config in `./configs` to `./out/<id>.mp4`: H.264 at 20 Mbps, 30 fps, AAC 320k, loudness normalised to −14 LUFS. To render only some reels:

```bash
npm run render -- --only monaco,london-to-male
```

To preview and scrub interactively:

```bash
npm run studio
```

## Changing text

Open the reel's file in `configs/` and edit `lines`:

```json
{ "text": "Arranged *overnight.*", "inBeat": 16.25, "outBeat": 22.5 }
```

- `*word*` sets that word in gold italic. Use it once per reel at most.
- `inBeat` / `outBeat` are **music beats**, not seconds. The window includes the 1s reveal and the 0.7s fade-out. Allow about 3.5 beats for a short line and 4 or more for a long one. `npm run render` warns you if a line is too short to read or two lines overlap.
- Optional: `"position": "lower" | "center" | "upper"`, `"y": 800` for an exact vertical position (always kept inside the Instagram safe zone), and `"size": 110`.

## Timing: everything is in beats

The house track, *Silent Descent*, runs at **69.97 BPM**. That makes 1 beat 0.8575s and 1 bar (4 beats) 3.43s. Bars start at 0.95s, 4.38s, 7.81s … (0.95 + 3.4305·n). The strings bloom at **42.11s**.

`music.startAt` picks where in the track the reel starts. It is always a bar line, so that every shot change, which also falls on whole beats, lands on the music. Each sample reel places a key moment on the 42.11s bloom:

| Reel | startAt | The bloom lands on |
|---|---|---|
| monaco | 35.25 | beat 8, the harbour shot |
| impossible-request | 24.96 | beat 20, the glacier reveal |
| london-to-male | 28.39 | beat 16, the Maldives villas |

If you use another track, set `bpm` and choose a `startAt` on one of its downbeats.

## Adding a clip

1. Add an entry to `footage/manifest.json`:

   ```json
   {
     "file": "paris-suite.mp4",
     "source": "mixkit",
     "id": "12345",
     "quality": "2160p",
     "title": "…", "author": "…", "page": "https://…", "license": "Mixkit Stock Video Free License",
     "start": 2.0, "duration": 9,
     "cropX": 0.5,
     "grade": { "warmth": 0.02, "exposure": -0.2 }
   }
   ```

   - `cropX` places the 9:16 window, from 0 (left) to 1 (right). Use `[a, b]` to pan with a moving subject.
   - `grade` nudges the house look (lifted blacks, soft highlights, warm mids, saturation × 0.82) so the clip matches its neighbours. The options are `exposure` (stops), `saturation` (multiplier), `warmth`, `coolShadows`, `contrast` and `highlightRolloff`.
   - For a Coverr clip, set `"source": "coverr"` and `"url"` to its public download link.
   - For a clip you shot yourself, put an MP4 that is already 9:16 at 1080×1920 or larger straight into `footage/`. No manifest entry is needed.
2. Run `npm run prepare:footage -- paris-suite`.
3. Add the clip and its licence to `CREDITS.md`.

Clip rules: 4K preferred, never under 1080 px on the short side after cropping. Use slow, steady camera work and golden or blue hour light. No logos, text, watermarks or faces looking into the lens.

## Creating a new reel

Copy the config closest to what you need, give it a new `id` (which becomes the file name), and edit it. Any `*.json` in `configs/` is picked up automatically.

**HybridStory** is footage with headlines:

```json
{
  "id": "paris", "title": "Paris", "template": "HybridStory",
  "music": { "src": "audio/music/silent-descent.mp3", "startAt": 35.25, "bpm": 69.97 },
  "shots": [
    { "src": "footage/paris-suite.mp4", "beats": 8 },
    { "src": "footage/paris-dinner.mp4", "beats": 8, "transition": "dip", "lightLeak": true }
  ],
  "lines": [ { "text": "Paris.", "inBeat": 1.5, "outBeat": 5.5 } ],
  "endCard": { "hit": { "src": "audio/sfx/logo-hit.mp3", "volume": 0.42, "peakAt": 2.2 } }
}
```

**ImpossibleRequest** is typography on black with drifting gold light. Set `storyBeats` for the length, and optionally add a `coda` shot before the end card.

**RouteMap** opens on a dark globe and draws a gold line between two cities, then continues into `shots`. Set `map.from`, `map.to` (name, lon, lat), `beats`, `drawStartBeat` and `drawBeats`.

Optional keys on every template:

- `crossfadeBeats`: default 1.5.
- `fadeInBeats`: default 1.
- `sfx`: a list of `{src, atBeat, beats, startAt, volume, fadeInBeats, fadeOutBeats}`. Keep `volume` between 0.05 and 0.15 so effects stay under the music.
- `endCard`: `{cta, seconds, dipBeats, hit}`.

Shot transitions:

- `crossfade` is the default.
- `dip` fades through black.
- `lightLeak: true` adds a faint warm leak on that transition only.

There are no hard cuts, wipes or zoom transitions.

Aim for 18–25s in total, including the 3s end card. The renderer warns you if a reel falls outside that range.

## Brand rules built into the engine

- Colours: `#0E0E0E` and `#1A1A1A` for backgrounds, `#F5F0E8` cream for type. Gold `#C9A961` is for accents and one key word only.
- Headlines use Cormorant Garamond. Labels use Inter Light, uppercase, with wide tracking.
- Text reveals over 1s with a 16px upward drift and blur-to-sharp, then fades out before the next line. Only one line is on screen at a time.
- Instagram safe zone: nothing in the top 250px or bottom 350px, and 80px side margins.
- Every shot gets a 1.00→1.06 Ken Burns push, fine animated grain, a soft vignette, and top and bottom readability gradients.
- End card: 3s, with the logo revealed under a gold light sweep and a deep hit, then "SPEAK WITH ARIA · VELOUREXPERIENCES.COM".
- Audio: the music fades in over 1s and out over the last 2s, effects sit well under it, and the final mix is normalised to −14 LUFS / −1.5 dBTP.

To change the brand everywhere, edit `src/brand/tokens.ts`.

## Logo

`logo/velour-logo.svg` (cream and gold), `velour-logo-gold.svg` and `velour-logo-dark.svg` are outlined vector files. To rebuild them, for example with different tracking, run:

```bash
python3 scripts/build-logo.py
```

This requires the `fonttools` Python package.

## HypeReel: the fast-cut template (used by `configs/monaco.json`)

For reels that have to stop the scroll. The calm templates are kept in `configs/archive/`, which is not rendered. To render one of them again, move its file back into `configs/`.

- **Shots** cut hard on the beat. Fractional beats are allowed, so you can cut exactly on the 808 kicks. Set `in` on a shot to choose how it arrives:
  - `cut` (the default)
  - `flash`: a bright frame
  - `whip-left`, `whip-right`, `whip-up` or `whip-down`: a motion-blurred slide
  - `zoom`: a punch through
  - `dip`: a few frames of black

  `"src": "black"` gives a beat of black before a drop.
- **Shot movement:** use `zoom`, `panX` and `rotate` for a fast push on each shot, and `playbackRate` for slow or fast motion.
- **Text styles:** `slam` (big serif crashing in), `stamp` (heavy uppercase with snapping tracking), `words` (one word per half beat) and `label` (typed-on caps on a dark band). Use `*word*` for gold.
- **Accents:** `accents` adds camera shake, a scale punch, a flash or a warm light leak on any beat. Put them on the kicks.
- **Sound effects:** each `sfx` entry has a `peakAt`, the second in the file where its hit happens. That moment is aligned exactly to `atBeat`.
- **Music:** with `cutAtEndCard` (the default), the music stops dead as the logo slams in on the end-card hit.

Nav Trap runs at 143.55 BPM (1 beat = 0.418s). Its 808 drop is at 27.47s. `startAt: 20.789` puts the drop on beat 16, which is 6.7s into the reel.
