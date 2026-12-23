// ============================================================================
// Event Photo AI reel: ALL scene durations and on-screen texts live in this file.
// Times are in SECONDS. Scenes play in order. voFrom/voTo = where that scene's
// voiceover line sits, relative to the scene start (used for info only).
// To use a new voiceover: drop it in public/event-photo-reel/, set VOICEOVER,
// and change each scene's duration to match the new audio.
// ============================================================================

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

/** Audio file inside public/ (null = silent). */
export const VOICEOVER: string | null = 'event-photo-reel/voiceover.wav';

/** Optional music file inside public/ (null = none). Beat drop should land at the start of scene 5. */
export const MUSIC: string | null = null;
export const MUSIC_VOLUME = 0.35;

export type Scene = {id: number; name: string; duration: number; voFrom: number; voTo: number; text: string};

export const SCENES: Scene[] = [
  {id: 1, name: "Hook", duration: 3.65, voFrom: 0.15, voTo: 3.35, text: "Scrolling 2,000 photos to find the 3 you're in? 😩"},
  {id: 2, name: "Problem", duration: 5, voFrom: 0.15, voTo: 2.33, text: "Shared albums. Endless scrolling."},
  {id: 3, name: "QR scan", duration: 4, voFrom: 0.15, voTo: 1.46, text: "Scan."},
  {id: 4, name: "Selfie", duration: 4, voFrom: 0.15, voTo: 1.09, text: "Selfie."},
  {id: 5, name: "Magic reveal", duration: 5, voFrom: 0.15, voTo: 2.48, text: "Only YOUR photos. Instantly. ✨"},
  {id: 6, name: "Joy", duration: 5, voFrom: 0.15, voTo: 2.61, text: "🔒 Private · Your consent first · Delete anytime"},
  {id: 7, name: "Finale", duration: 4.21, voFrom: 0.15, voTo: 3.91, text: "Event Photo AI. Every guest finds their moments 📸 · Link in bio"},
];
