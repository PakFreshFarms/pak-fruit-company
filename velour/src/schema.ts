// JSON config schema for every reel. A new reel is a new file in ./configs
// that matches one of the three template shapes below.
//
// All times are in musical BEATS of the chosen track (quarter notes), so cuts
// and text land on the music. At the house track's 69.97 BPM, 1 beat = 0.8575s
// and one bar (4 beats) = 3.43s.

export type Music = {
  /** Path relative to ./public, e.g. "audio/music/silent-descent.mp3" */
  src: string;
  /** Seconds into the track where the reel starts. Pick a downbeat. */
  startAt: number;
  bpm: number;
  /** 0..1, before final loudness normalisation. Default 0.9 */
  volume?: number;
};

export type Sfx = {
  src: string;
  atBeat: number;
  /** Length to play. Omit to play the whole file. */
  beats?: number;
  /** Seconds into the sound file to start from. */
  startAt?: number;
  volume: number;
  fadeInBeats?: number;
  fadeOutBeats?: number;
};

export type Line = {
  /** Use *word* to set one word in gold italic. */
  text: string;
  inBeat: number;
  outBeat: number;
  position?: 'lower' | 'center' | 'upper';
  /** Exact vertical centre in px (overrides position), e.g. to keep type off the subject. */
  y?: number;
  size?: number;
};

export type FootageShot = {
  kind?: 'footage';
  /** Path relative to ./public, e.g. "footage/monaco-superyacht.mp4" */
  src: string;
  beats: number;
  /** Seconds into the (already trimmed) clip to start from. */
  offset?: number;
  /** Ken Burns zoom range. Default [1.0, 1.06]. */
  zoom?: [number, number];
  /** Transform origin for the zoom, 0..1. Default 0.5 / 0.5. */
  originX?: number;
  originY?: number;
  /** Playback rate, keep at 1 unless the source is high frame rate. */
  playbackRate?: number;
  /** How we arrive in this shot from the previous one. */
  transition?: 'crossfade' | 'dip';
  /** A faint warm light leak during the transition INTO this shot. */
  lightLeak?: boolean;
};

export type EndCard = {
  /** Default "SPEAK WITH ARIA · VELOUREXPERIENCES.COM" */
  cta?: string;
  /** Length in seconds. Default 3. */
  seconds?: number;
  /** Deep hit under the logo reveal. */
  hit?: {
    src: string;
    volume: number;
    /** Seconds into the sound file where its transient peaks. Default 0. */
    peakAt?: number;
    /** Seconds after the end card starts where that peak should land. Default 0.45. */
    landAt?: number;
  };
  /** Beats of dip-to-black before the end card. Default 1. */
  dipBeats?: number;
};

type Base = {
  id: string;
  title: string;
  description?: string;
  music: Music;
  /** Default crossfade length between shots, in beats. Default 1.5 */
  crossfadeBeats?: number;
  /** Fade up from black at the very start, in beats. Default 1 */
  fadeInBeats?: number;
  lines: Line[];
  sfx?: Sfx[];
  endCard?: EndCard;
};

export type HybridStoryConfig = Base & {
  template: 'HybridStory';
  shots: FootageShot[];
};

export type ImpossibleRequestConfig = Base & {
  template: 'ImpossibleRequest';
  /** Length of the typography-on-black story, in beats. */
  storyBeats: number;
  /** Optional footage after the story, before the end card. */
  coda?: FootageShot;
};

export type City = { name: string; lon: number; lat: number };

export type RouteMapConfig = Base & {
  template: 'RouteMap';
  map: {
    from: City;
    to: City;
    beats: number;
    /** When the gold line starts and how long it takes to draw. */
    drawStartBeat?: number;
    drawBeats?: number;
  };
  shots: FootageShot[];
};

export type ReelConfig =
  | HybridStoryConfig
  | ImpossibleRequestConfig
  | RouteMapConfig;

// ----- Internal, normalised timeline (what the engine renders) -----

export type Segment =
  | ({ kind: 'footage' } & FootageShot)
  | { kind: 'typography'; beats: number; transition?: 'crossfade' | 'dip'; lightLeak?: boolean }
  | {
      kind: 'map';
      beats: number;
      from: City;
      to: City;
      drawStartBeat: number;
      drawBeats: number;
      transition?: 'crossfade' | 'dip';
      lightLeak?: boolean;
    };
