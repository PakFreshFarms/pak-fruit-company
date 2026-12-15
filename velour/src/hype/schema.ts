// HypeReel: a fast, beat-cut reel. Everything is timed in beats of the track
// (fractions allowed), so cuts, hits and text land exactly on the music.

/** How the picture arrives in a shot. */
export type HypeTransition =
  | 'cut' // hard cut on the beat
  | 'flash' // hard cut under a bright flash frame
  | 'whip-left' // both shots slide left with motion blur
  | 'whip-right'
  | 'whip-up'
  | 'whip-down'
  | 'zoom' // punch through: outgoing zooms in hard, incoming lands from a zoom
  | 'dip'; // a few frames of black (a breath before a hit)

export type HypeShot = {
  /** Path relative to ./public, e.g. "footage/monaco-superyacht.mp4", or "black" for a beat of silence-black. */
  src: string;
  beats: number;
  /** Seconds into the clip to start from. */
  offset?: number;
  /** 0.5 = slow motion, 1.5 = fast. */
  playbackRate?: number;
  /** Scale across the shot. Default [1.04, 1.14] (a fast push). */
  zoom?: [number, number];
  originX?: number;
  originY?: number;
  /** Horizontal drift in % of frame width across the shot, e.g. [-2, 2]. */
  panX?: [number, number];
  /** Rotation drift in degrees across the shot, e.g. [-1.5, 0]. */
  rotate?: [number, number];
  /** Transition into this shot. Default 'cut'. */
  in?: HypeTransition;
};

export type HypeText = {
  /** "*word*" = gold (italic for serif styles). "\n" = line break. */
  text: string;
  atBeat: number;
  beats: number;
  /**
   * slam:  big serif, crashes in from scale with blur
   * stamp: heavy uppercase sans, tracking snaps tight
   * words: words land one by one on the beat
   * label: small spaced uppercase, typed on
   */
  style?: 'slam' | 'stamp' | 'words' | 'label';
  /** Vertical centre in px (kept inside the IG safe zone). Default 960. */
  y?: number;
  size?: number;
  /** For 'words': beats between words. Default 0.5. */
  wordBeats?: number;
};

/** A hit on the beat: camera shake, scale punch, flash, light leak. */
export type HypeAccent = {
  atBeat: number;
  shake?: number; // px, e.g. 18
  punch?: number; // extra scale, e.g. 0.06
  flash?: number; // 0..1 flash opacity
  leak?: boolean; // warm gold light-leak burst
};

export type HypeSfx = {
  src: string;
  atBeat: number;
  /** Seconds into the file where its hit/peak is; aligned to atBeat. */
  peakAt?: number;
  /** Seconds into the file to start from (after peak alignment). */
  startAt?: number;
  beats?: number;
  volume: number;
  fadeOutBeats?: number;
};

export type HypeReelConfig = {
  id: string;
  title: string;
  description?: string;
  template: 'HypeReel';
  music: {
    src: string;
    /** Seconds into the track at frame 0. */
    startAt: number;
    bpm: number;
    volume?: number;
    /** Cut the music dead when the end card lands (default true). */
    cutAtEndCard?: boolean;
  };
  shots: HypeShot[];
  texts: HypeText[];
  accents?: HypeAccent[];
  sfx?: HypeSfx[];
  endCard?: {
    seconds?: number;
    cta?: string;
    hit?: { src: string; volume: number; peakAt?: number };
  };
};
