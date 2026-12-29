# Jessica real-estate reel (Remotion)

- Preview: `npm run studio` (opens Remotion Studio at http://localhost:3000, pick **RealEstateReel**)
- Render: `npm run render` → `out/real-estate-reel/reel_with_subs.mp4` and `reel_no_subs.mp4`
- Stills: `node scripts/stills.mjs out/stills name=FRAME ...`

## Swapping in an ElevenLabs voiceover
1. Put the audio in `public/real-estate-reel/` (e.g. `voiceover-elevenlabs.mp3`).
2. In `src/real-estate-reel/timeline.ts` set `VOICEOVER = 'real-estate-reel/voiceover-elevenlabs.mp3'`.
3. For each scene, set `duration` (seconds) to how long its line runs in the new audio
   (scene 15 keeps ~2 s of extra hold after "DM HOME").
4. Adjust each subtitle's `from`/`to` (seconds from the start of its scene).
   Animations that react to words ("budget", "serious", "loved", "DM"…) follow the subtitle times automatically.
5. Check in Studio, then `npm run render`.

`remotion.config.ts` points Remotion at a local Chromium; on your own machine you can delete the
`setBrowserExecutable` line and Remotion will download its own browser.

# No-Show reel (`src/no-show-reel`)

- Preview: `npm run studio` → pick **NoShowReel**
- Render: `npm run render:no-show` → `out/no-show-reel/reel_final.mp4` and `reel_no_captions.mp4`
- Audio sources and licenses: `public/no-show-reel/CREDITS.md`

## Adding the Brian (ElevenLabs) voiceover
1. Export the full script as one file, with a short natural pause between the 14 lines, and save it as
   `jessica-reel/audio/no-show-voice.mp3`.
2. Run `npm run sync:no-show`. It finds the pauses between lines, sets every scene duration and caption time
   in `src/no-show-reel/timeline.ts`, copies the audio to `public/no-show-reel/voice.mp3` and turns `VOICEOVER` on.
3. Check it in Studio, then `npm run render:no-show`.
If a line boundary lands in the wrong place (e.g. a long pause inside a line), nudge that scene's `duration`
and its captions' `from`/`to` in `timeline.ts` by hand.
