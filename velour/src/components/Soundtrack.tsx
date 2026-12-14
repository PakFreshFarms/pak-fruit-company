import React from 'react';
import { Audio, Sequence, interpolate, staticFile, useVideoConfig } from 'remotion';
import type { ReelConfig } from '../schema';
import { beatsToFrames, type Timeline } from '../lib/timeline';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/**
 * Music bed + sound design. Music fades in over 1s and out over the final 2s.
 * Effects sit well under the music; final loudness is normalised after render
 * (scripts/render-all.ts) so every reel lands at the same level.
 */
export const Soundtrack: React.FC<{ config: ReelConfig; timeline: Timeline }> = ({ config, timeline }) => {
  const { fps } = useVideoConfig();
  const total = timeline.totalFrames;
  const m = config.music;
  const musicVol = m.volume ?? 0.9;
  const b2f = (b: number) => beatsToFrames(b, m.bpm, fps);
  const hit = config.endCard?.hit;
  // Place the hit so its peak lands with the logo, not at the file's start.
  const hitStartSec = (hit?.landAt ?? 0.45) - (hit?.peakAt ?? 0);
  const hitFrom = timeline.endCardStart + Math.max(Math.round(hitStartSec * fps), -timeline.endCardStart);

  return (
    <>
      <Audio
        src={staticFile(m.src)}
        trimBefore={Math.round(m.startAt * fps)}
        volume={(f) =>
          musicVol *
          interpolate(f, [0, fps * 1], [0, 1], clamp) *
          interpolate(f, [total - fps * 2, total], [1, 0], clamp)
        }
      />
      {(config.sfx ?? []).map((s, i) => {
        const from = b2f(s.atBeat);
        const dur = s.beats != null ? b2f(s.beats) : undefined;
        const fi = b2f(s.fadeInBeats ?? 0);
        const fo = b2f(s.fadeOutBeats ?? 0);
        return (
          <Sequence key={i} from={from} durationInFrames={dur} layout="none">
            <Audio
              src={staticFile(s.src)}
              trimBefore={Math.round((s.startAt ?? 0) * fps)}
              volume={(f) => {
                let v = s.volume;
                if (fi > 0) v *= interpolate(f, [0, fi], [0, 1], clamp);
                if (fo > 0 && dur != null) v *= interpolate(f, [dur - fo, dur], [1, 0], clamp);
                // Never let an effect outlive the music fade.
                v *= interpolate(from + f, [total - fps * 2, total], [1, 0], clamp);
                return v;
              }}
            />
          </Sequence>
        );
      })}
      {hit && (
        <Sequence from={hitFrom} layout="none">
          <Audio
            src={staticFile(hit.src)}
            volume={(f) =>
              hit.volume *
              // Let the tail breathe, then settle with the music.
              interpolate(hitFrom + f, [total - fps * 1.5, total], [1, 0], clamp)
            }
          />
        </Sequence>
      )}
    </>
  );
};
