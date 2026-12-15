import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Grain, Vignette } from '../components/FilmLook';
import { LightLeak } from '../components/LightLeak';
import { EndCard } from '../components/EndCard';
import { HypeShotView } from './HypeShotView';
import { HypeTextView } from './HypeTextView';
import { buildHypeTimeline, type HypeTimeline } from './timeline';
import type { HypeReelConfig } from './schema';
import '../brand/fonts';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** Deterministic pseudo-random in [-1, 1]. */
const rnd = (n: number) => {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
};

type Hit = { frame: number; shake: number; punch: number; flash: number };

const collectHits = (c: HypeReelConfig, tl: HypeTimeline): Hit[] => {
  const hits: Hit[] = (c.accents ?? []).map((a) => ({
    frame: tl.b2f(a.atBeat),
    shake: a.shake ?? 0,
    punch: a.punch ?? 0,
    flash: a.flash ?? 0,
  }));
  for (const p of tl.shots) {
    if (p.index === 0) continue;
    if (p.inT === 'flash') hits.push({ frame: p.start, shake: 0, punch: 0, flash: 0.85 });
    if (p.inT === 'zoom') hits.push({ frame: p.start, shake: 6, punch: 0, flash: 0.3 });
  }
  return hits;
};

/** Camera shake + scale punch over the whole picture. */
const Impact: React.FC<{ hits: Hit[]; children: React.ReactNode }> = ({ hits, children }) => {
  const frame = useCurrentFrame();
  let dx = 0;
  let dy = 0;
  let s = 1;
  for (const h of hits) {
    const t = frame - h.frame;
    if (t < 0 || t > 16) continue;
    const env = Math.exp(-t / 3.6);
    dx += h.shake * env * rnd(frame * 1.7 + h.frame);
    dy += h.shake * env * rnd(frame * 2.3 + h.frame + 11);
    s += h.punch * Math.exp(-t / 5);
  }
  return (
    <AbsoluteFill style={{ transform: `translate(${dx}px, ${dy}px) scale(${s})` }}>{children}</AbsoluteFill>
  );
};

/** Bright cream flash frames on hits and flash cuts. */
const Flashes: React.FC<{ hits: Hit[] }> = ({ hits }) => {
  const frame = useCurrentFrame();
  let o = 0;
  for (const h of hits) {
    if (!h.flash) continue;
    const t = frame - h.frame;
    if (t === -1) o = Math.max(o, h.flash * 0.45);
    else if (t >= 0 && t < 10) o = Math.max(o, h.flash * Math.exp(-t / 2.4));
  }
  if (o < 0.01) return null;
  return <AbsoluteFill style={{ backgroundColor: '#FFF6E6', opacity: o, mixBlendMode: 'screen' }} />;
};

const Soundtrack: React.FC<{ c: HypeReelConfig; tl: HypeTimeline }> = ({ c, tl }) => {
  const { fps } = useVideoConfig();
  const vol = c.music.volume ?? 1;
  const cut = c.music.cutAtEndCard ?? true;
  const total = tl.totalFrames;
  return (
    <>
      <Audio
        src={staticFile(c.music.src)}
        trimBefore={Math.round(c.music.startAt * fps)}
        volume={(f) =>
          vol *
          interpolate(f, [0, 3], [0, 1], clamp) *
          (cut
            ? interpolate(f, [tl.endCardStart - 1, tl.endCardStart + 2], [1, 0], clamp)
            : interpolate(f, [total - 2 * fps, total], [1, 0], clamp))
        }
      />
      {(c.sfx ?? []).map((s, i) => {
        const at = tl.b2f(s.atBeat) - Math.round((s.peakAt ?? 0) * fps);
        const from = Math.max(0, at);
        const skip = from - at; // frames lost before 0
        const dur = s.beats != null ? tl.b2f(s.beats) : undefined;
        const fo = s.fadeOutBeats ? tl.b2f(s.fadeOutBeats) : 0;
        return (
          <Sequence key={i} from={from} durationInFrames={dur} layout="none">
            <Audio
              src={staticFile(s.src)}
              trimBefore={Math.round((s.startAt ?? 0) * fps) + skip}
              volume={(f) => {
                let v = s.volume;
                if (fo && dur) v *= interpolate(f, [dur - fo, dur], [1, 0], clamp);
                v *= interpolate(from + f, [total - 1.2 * fps, total], [1, 0], clamp);
                return v;
              }}
            />
          </Sequence>
        );
      })}
      {c.endCard?.hit && (
        <Sequence from={Math.max(0, tl.endCardStart - Math.round((c.endCard.hit.peakAt ?? 0) * fps))} layout="none">
          <Audio
            src={staticFile(c.endCard.hit.src)}
            volume={(f) =>
              c.endCard!.hit!.volume *
              interpolate(
                f + tl.endCardStart - Math.round((c.endCard!.hit!.peakAt ?? 0) * fps),
                [total - 1.2 * fps, total],
                [1, 0],
                clamp,
              )
            }
          />
        </Sequence>
      )}
    </>
  );
};

/**
 * HypeReel: beat-cut footage with hard cuts, flash/whip/zoom transitions,
 * camera shake on hits, kinetic type and a logo slam on the final hit.
 */
export const HypeReel: React.FC<{ config: HypeReelConfig }> = ({ config }) => {
  const tl = buildHypeTimeline(config);
  const hits = collectHits(config, tl);
  const leaks = (config.accents ?? []).filter((a) => a.leak);

  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <Impact hits={hits}>
        {tl.shots.map((p) => (
          <Sequence key={p.index} from={p.from} durationInFrames={p.to - p.from} name={`shot ${p.index + 1}`}>
            <HypeShotView placed={p} />
          </Sequence>
        ))}
        {/* Soft darkening where type sits, so white type reads on bright water. */}
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(ellipse 95% 26% at 50% 50%, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0) 100%)',
          }}
        />
        {config.texts.map((t, i) => {
          const from = tl.b2f(t.atBeat);
          const dur = Math.max(1, tl.b2f(t.atBeat + t.beats) - from);
          return (
            <Sequence key={`t${i}`} from={from} durationInFrames={dur} name={`text: ${t.text}`}>
              <HypeTextView item={t} durationInFrames={dur} beatFrames={tl.beatFrames} />
            </Sequence>
          );
        })}
      </Impact>

      {leaks.map((a, i) => (
        <LightLeak key={`l${i}`} center={tl.b2f(a.atBeat) + 6} span={22} seed={i + 1} peak={0.55} />
      ))}
      <Flashes hits={hits} />
      <Vignette strength={1.15} />

      <Sequence from={tl.endCardStart} durationInFrames={tl.endCardFrames} name="end card">
        <EndCard cta={config.endCard?.cta} pace="fast" />
        <Flashes hits={[{ frame: 0, shake: 0, punch: 0, flash: 0.7 }]} />
      </Sequence>

      <Grain strength={0.85} />
      <Soundtrack c={config} tl={tl} />
    </AbsoluteFill>
  );
};
