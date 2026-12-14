import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { geoGraticule10, geoInterpolate, geoOrthographic, geoPath, geoDistance } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import land50 from 'world-atlas/land-50m.json';
import { COLORS, TYPE } from '../brand/tokens';
import { SANS } from '../brand/fonts';
import type { City } from '../schema';

const topo = land50 as unknown as Topology<{ land: GeometryCollection }>;
const LAND = feature(topo, topo.objects.land);
const GRATICULE = geoGraticule10();

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/**
 * A minimal dark globe drawn in hairlines. The camera drifts slowly while a
 * thin gold great-circle line draws from `from` to `to`, led by a soft
 * glowing point. City names are set in small spaced Inter.
 */
export const RouteGlobe: React.FC<{
  from: City;
  to: City;
  durationInFrames: number;
  drawStart: number;
  drawFrames: number;
}> = ({ from, to, durationInFrames, drawStart, drawFrames }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const mid = useMemo(() => geoInterpolate([from.lon, from.lat], [to.lon, to.lat])(0.5), [from, to]);

  // Camera: slow rotation toward the route's midpoint and a gentle push in.
  const p = interpolate(frame, [0, durationInFrames], [0, 1], clamp);
  const lon = mid[0] - 14 + 14 * p;
  const lat = mid[1] - 6 + 4 * p;
  const radius = interpolate(p, [0, 1], [610, 660]);
  const cy = 860;

  const projection = geoOrthographic()
    .scale(radius)
    .translate([width / 2, cy])
    .rotate([-lon, -lat, 0])
    .clipAngle(90)
    .precision(0.4);
  const path = geoPath(projection);

  const draw = interpolate(frame, [drawStart, drawStart + drawFrames], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.45, 0, 0.25, 1),
  });
  const interp = geoInterpolate([from.lon, from.lat], [to.lon, to.lat]);
  const steps = 160;
  const routeCoords: [number, number][] = [];
  for (let i = 0; i <= Math.max(1, Math.round(steps * draw)); i++) {
    routeCoords.push(interp(Math.min(draw, i / steps)) as [number, number]);
  }
  const routeD = draw > 0 ? path({ type: 'LineString', coordinates: routeCoords }) ?? '' : '';
  const head = projection(interp(draw) as [number, number]);
  const fromPt = projection([from.lon, from.lat]);
  const toPt = projection([to.lon, to.lat]);

  const mapIn = interpolate(frame, [0, 1.6 * fps], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const fromIn = interpolate(frame, [0.6 * fps, 1.6 * fps], [0, 1], clamp);
  const toIn = interpolate(frame, [drawStart + drawFrames - 0.3 * fps, drawStart + drawFrames + 0.8 * fps], [0, 1], clamp);
  const headGlow = draw > 0 && draw < 1 ? 1 : interpolate(draw, [0.98, 1], [1, 0.6], clamp);
  // Arrival pulse at the destination.
  const pulse = interpolate(
    frame,
    [drawStart + drawFrames, drawStart + drawFrames + 1.4 * fps],
    [0, 1],
    clamp,
  );

  // Sphere, graticule and coastlines go to a <canvas>: a 1080x1920 SVG holding
  // the 50m coastline can rasterise into corrupted tiles in headless Chrome.
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, width, 1920);
    const cpath = geoPath(projection, ctx);
    ctx.lineJoin = 'round';
    ctx.beginPath();
    cpath({ type: 'Sphere' });
    ctx.fillStyle = 'rgba(245,240,232,0.012)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(245,240,232,0.16)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.beginPath();
    cpath(GRATICULE);
    ctx.strokeStyle = 'rgba(245,240,232,0.045)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.beginPath();
    cpath(LAND);
    ctx.fillStyle = 'rgba(245,240,232,0.035)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(245,240,232,0.34)';
    ctx.lineWidth = 1.05;
    ctx.stroke();
  });

  const visible = (c: City) => geoDistance([c.lon, c.lat], [lon, lat]) < Math.PI / 2;

  const label = (text: string, pt: [number, number] | null, opacity: number, below: boolean) =>
    pt ? (
      <div
        style={{
          position: 'absolute',
          left: pt[0] - 200,
          width: 400,
          top: pt[1] + (below ? 22 : -52),
          textAlign: 'center',
          fontFamily: SANS,
          fontWeight: 300,
          fontSize: TYPE.labelSize,
          letterSpacing: TYPE.labelTracking,
          paddingLeft: TYPE.labelTracking,
          color: COLORS.cream,
          opacity: opacity * 0.85,
          textTransform: 'uppercase',
        }}
      >
        {text}
      </div>
    ) : null;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      {/* Faint warm atmosphere behind the globe */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% ${(cy / 1920) * 100}%, rgba(201,169,97,0.07) 0%, rgba(201,169,97,0.025) 34%, rgba(0,0,0,0) 52%)`,
          opacity: mapIn,
        }}
      />
      <canvas ref={canvasRef} width={width} height={1920} style={{ position: 'absolute', opacity: mapIn }} />
      <svg width={width} height={1920} style={{ position: 'absolute', opacity: mapIn }}>
        <defs>
          <radialGradient id="headglow">
            <stop offset="0%" stopColor={COLORS.gold} stopOpacity={0.55} />
            <stop offset="45%" stopColor={COLORS.gold} stopOpacity={0.18} />
            <stop offset="100%" stopColor={COLORS.gold} stopOpacity={0} />
          </radialGradient>
        </defs>
        {/* Gold route: soft layered under-glow (no SVG filters) plus a crisp hairline */}
        {routeD && (
          <>
            <path d={routeD} fill="none" stroke={COLORS.gold} strokeOpacity={0.07} strokeWidth={12} strokeLinecap="round" />
            <path d={routeD} fill="none" stroke={COLORS.gold} strokeOpacity={0.16} strokeWidth={6} strokeLinecap="round" />
            <path d={routeD} fill="none" stroke={COLORS.gold} strokeWidth={2} strokeLinecap="round" />
          </>
        )}
        {fromPt && visible(from) && (
          <circle cx={fromPt[0]} cy={fromPt[1]} r={4.5} fill={COLORS.gold} opacity={fromIn} />
        )}
        {toPt && visible(to) && (
          <>
            <circle cx={toPt[0]} cy={toPt[1]} r={4.5} fill={COLORS.gold} opacity={toIn} />
            <circle
              cx={toPt[0]}
              cy={toPt[1]}
              r={6 + pulse * 26}
              fill="none"
              stroke={COLORS.gold}
              strokeWidth={1.2}
              opacity={(1 - pulse) * 0.6 * toIn}
            />
          </>
        )}
        {head && draw > 0 && (
          <>
            <circle cx={head[0]} cy={head[1]} r={26} fill="url(#headglow)" opacity={headGlow} />
            <circle cx={head[0]} cy={head[1]} r={4.2} fill={COLORS.goldLight} opacity={headGlow} />
          </>
        )}
      </svg>
      {label(from.name, fromPt, fromIn * mapIn, false)}
      {label(to.name, toPt, toIn, true)}
    </AbsoluteFill>
  );
};
