import React from 'react';
import {random} from 'remotion';
import {Guest} from './People';

const abs = (s: React.CSSProperties): React.CSSProperties => ({position: 'absolute', ...s});
export const GOLD = '#f5c76b', EMERALD = '#0b7a55', WARM = '#ffb86b';

/** Warm golden bokeh (shallow depth of field background). */
export const Bokeh: React.FC<{f: number; n?: number; warm?: number; seed?: string; blur?: number; top?: number; bottom?: number}> = ({f, n = 34, warm = 1, seed = 'b', blur = 10, top = 0, bottom = 1920}) => (
  <div style={abs({inset: 0, filter: `blur(${blur}px)`})}>
    {Array.from({length: n}).map((_, i) => {
      const r = 30 + random(`${seed}r${i}`) * 90;
      const x = random(`${seed}x${i}`) * 1180 - 50 + Math.sin(f / 50 + i) * 12;
      const y = top + random(`${seed}y${i}`) * (bottom - top) + Math.cos(f / 60 + i) * 10;
      const c = random(`${seed}c${i}`) > 0.75 ? `rgba(255,240,220,${0.5 * warm})` : `rgba(255,${170 + random(`${seed}g${i}`) * 50},${80 + random(`${seed}h${i}`) * 60},${(0.35 + random(`${seed}o${i}`) * 0.4) * warm})`;
      return <div key={i} style={abs({left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: 2 * r, background: `radial-gradient(circle, ${c} 0%, ${c} 55%, rgba(0,0,0,0) 72%)`})} />;
    })}
  </div>
);

/** Catenary strings of warm bulbs. */
export const StringLights: React.FC<{f: number; rows?: {y: number; sag: number}[]; blur?: number; bulb?: number}> = ({f, rows = [{y: 120, sag: 90}, {y: 260, sag: 70}], blur = 0, bulb = 9}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, filter: blur ? `blur(${blur}px)` : undefined}}>
    <defs><radialGradient id="bulb"><stop offset="0" stopColor="#fff6d8" /><stop offset="0.35" stopColor="#ffd27a" /><stop offset="1" stopColor="rgba(255,180,90,0)" /></radialGradient></defs>
    {rows.map((r, j) => {
      const pts = Array.from({length: 15}).map((_, i) => { const x = -40 + i * 82; const u = (x - 500) / 620; return [x, r.y + r.sag * (1 - u * u)]; });
      return (
        <g key={j}>
          <path d={`M${pts.map((p) => p.join(',')).join(' L')}`} stroke="rgba(40,25,15,.6)" strokeWidth={2} fill="none" />
          {pts.map(([x, y], i) => { const tw = 0.75 + 0.25 * Math.sin(f / 9 + i * 1.7 + j); return <g key={i}><circle cx={x} cy={y + 14} r={bulb * 4 * tw} fill="url(#bulb)" /><circle cx={x} cy={y + 14} r={bulb * 0.7} fill="#fff8e6" /></g>; })}
        </g>
      );
    })}
  </svg>
);

/** Candle with flickering flame and glow. */
export const Candle: React.FC<{x: number; y: number; h?: number; f: number; s?: number}> = ({x, y, h = 140, f, s = 1}) => {
  const fl = 1 + 0.08 * Math.sin(f / 3 + x) + 0.05 * Math.sin(f / 1.7 + x);
  return (
    <div style={abs({left: x, top: y, transform: `scale(${s})`, transformOrigin: '0 100%'})}>
      <div style={abs({left: -160, top: -h - 200, width: 320, height: 320, borderRadius: 320, background: 'radial-gradient(circle, rgba(255,190,100,.45) 0%, rgba(255,160,60,0) 65%)', transform: `scale(${fl})`})} />
      <div style={abs({left: -22, top: -h, width: 44, height: h, borderRadius: 8, background: 'linear-gradient(90deg,#fff4e2,#f3dcc0 60%,#e2c6a4)'})} />
      <div style={abs({left: -9, top: -h - 46, width: 18, height: 40, borderRadius: '50% 50% 50% 50% / 70% 70% 30% 30%', background: 'radial-gradient(circle at 50% 70%, #fffbe6 0%, #ffd36b 45%, #ff8a2a 100%)', transform: `scaleY(${fl}) skewX(${Math.sin(f / 4 + x) * 6}deg)`, transformOrigin: '50% 100%', boxShadow: '0 0 30px rgba(255,190,90,.9)'})} />
    </div>
  );
};
/** White rose (layered petals). */
export const Rose: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 50}) => (
  <svg width={r * 2.4} height={r * 2.4} style={abs({left: x - r * 1.2, top: y - r * 1.2})} viewBox="-60 -60 120 120">
    <defs><radialGradient id="rose" cx="0.45" cy="0.4"><stop offset="0" stopColor="#ffffff" /><stop offset="0.7" stopColor="#f3ece4" /><stop offset="1" stopColor="#d9cbbd" /></radialGradient></defs>
    <ellipse cx={-30} cy={20} rx={26} ry={12} fill="#4f7a4a" transform="rotate(-30)" /><ellipse cx={30} cy={24} rx={24} ry={11} fill="#3f6a3c" transform="rotate(25)" />
    {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={Math.cos(i * 1.26) * 18} cy={Math.sin(i * 1.26) * 18} rx={26} ry={22} fill="url(#rose)" stroke="rgba(180,160,140,.4)" strokeWidth={1.5} />)}
    {[0, 1, 2].map((i) => <ellipse key={i} cx={Math.cos(i * 2.1 + 0.6) * 8} cy={Math.sin(i * 2.1 + 0.6) * 8} rx={16} ry={14} fill="url(#rose)" stroke="rgba(180,160,140,.45)" strokeWidth={1.5} />)}
    <path d="M-6,-2 Q0,-10 6,-2 Q0,6 -6,-2" fill="none" stroke="rgba(170,140,120,.6)" strokeWidth={2} />
  </svg>
);

/** Deterministic QR-style pattern (decorative). */
export const QR: React.FC<{size: number}> = ({size}) => {
  const n = 25, c = size / n;
  const cells: React.ReactNode[] = [];
  const finder = (x: number, y: number) => [<rect key={`a${x}${y}`} x={x * c} y={y * c} width={7 * c} height={7 * c} fill="#111" />, <rect key={`b${x}${y}`} x={(x + 1) * c} y={(y + 1) * c} width={5 * c} height={5 * c} fill="#fff" />, <rect key={`c${x}${y}`} x={(x + 2) * c} y={(y + 2) * c} width={3 * c} height={3 * c} fill="#111" />];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const inF = (i < 8 && j < 8) || (i > n - 9 && j < 8) || (i < 8 && j > n - 9);
    if (!inF && random(`q${i}-${j}`) > 0.52) cells.push(<rect key={`${i}-${j}`} x={i * c} y={j * c} width={c + 0.4} height={c + 0.4} fill="#111" />);
  }
  return <svg width={size} height={size} style={{display: 'block'}}><rect width={size} height={size} fill="#fff" />{cells}{finder(0, 0)}{finder(n - 7, 0)}{finder(0, n - 7)}</svg>;
};

/** Dancing crowd silhouettes (soft, warm rim light). */
export const Crowd: React.FC<{f: number; y: number; n?: number; scale?: number; blur?: number; seed?: string; dark?: string}> = ({f, y, n = 9, scale = 1, blur = 6, seed = 'c', dark = '#2a1a14'}) => (
  <div style={abs({inset: 0, filter: `blur(${blur}px)`})}>
    {Array.from({length: n}).map((_, i) => {
      const x = (i / (n - 1)) * 1180 - 50 + (random(`${seed}${i}`) - 0.5) * 80;
      const bob = Math.abs(Math.sin(f / (7 + random(`${seed}s${i}`) * 4) + i)) * 26 * scale;
      const h = (420 + random(`${seed}h${i}`) * 120) * scale;
      const armUp = random(`${seed}a${i}`) > 0.5;
      const w = Math.sin(f / 6 + i) * 18;
      return (
        <svg key={i} width={260 * scale} height={h + 200} style={abs({left: x - 130 * scale, top: y - h - bob})} viewBox={`0 0 260 ${(h + 200) / scale}`}>
          <g fill={dark}>
            <circle cx={130} cy={70} r={46} />
            <rect x={78} y={118} width={104} height={h / scale} rx={50} />
            {armUp ? <><path d={`M88,140 L${40 + w},20`} stroke={dark} strokeWidth={28} strokeLinecap="round" /><path d={`M172,140 L${220 - w},20`} stroke={dark} strokeWidth={28} strokeLinecap="round" /></> : <><path d="M88,150 L50,280" stroke={dark} strokeWidth={28} strokeLinecap="round" /><path d={`M172,150 L${215 + w},${110}`} stroke={dark} strokeWidth={28} strokeLinecap="round" /></>}
          </g>
          <circle cx={130} cy={70} r={46} fill="none" stroke="rgba(255,190,110,.45)" strokeWidth={6} />
        </svg>
      );
    })}
  </div>
);

/** Slow confetti. */
export const Confetti: React.FC<{f: number; n?: number; seed?: string}> = ({f, n = 70, seed = 'cf'}) => (
  <div style={abs({inset: 0})}>
    {Array.from({length: n}).map((_, i) => {
      const sp = 1.2 + random(`${seed}v${i}`) * 1.8;
      const y = ((random(`${seed}y${i}`) * 2100 + f * sp * 3) % 2100) - 120;
      const x = random(`${seed}x${i}`) * 1080 + Math.sin(f / 25 + i) * 40;
      const cols = ['#f5c76b', '#ffe3a3', '#ffffff', '#2fc58f', '#ff9db0'];
      const c = cols[Math.floor(random(`${seed}c${i}`) * cols.length)];
      const s = 10 + random(`${seed}s${i}`) * 12;
      return <div key={i} style={abs({left: x, top: y, width: s, height: s * 0.5, background: c, borderRadius: 2, transform: `rotate(${f * 4 + i * 40}deg) scaleX(${Math.cos(f / 8 + i)})`, opacity: 0.9, boxShadow: c === '#f5c76b' ? '0 0 8px rgba(245,199,107,.8)' : undefined})} />;
    })}
  </div>
);

/** A professional event photo (illustrated). kind: what she's doing in it. */
export const EventPhoto: React.FC<{kind: number; w: number; h: number; f?: number; her?: boolean}> = ({kind, w, h, f = 0, her = true}) => {
  const bgs = ['linear-gradient(160deg,#4a2a1c,#c9874a)', 'linear-gradient(170deg,#2b1d2e,#b0705a)', 'linear-gradient(150deg,#3a2616,#e0a35e)', 'linear-gradient(165deg,#24202e,#9a6a4a)', 'linear-gradient(160deg,#3e2a20,#d2925a)', 'linear-gradient(170deg,#2e1f1a,#c98a52)'];
  const poses = ['dance', 'laugh', 'toast', 'dance', 'smile', 'toast'] as const;
  const p = poses[kind % poses.length];
  const s = w / 400;
  return (
    <div style={{position: 'relative', width: w, height: h, overflow: 'hidden', background: bgs[kind % bgs.length]}}>
      <div style={abs({inset: 0, transform: `scale(${s * 2.2})`, transformOrigin: '0 0', width: 400, height: 400 * (h / w)})}>
        {/* tiny bokeh */}
        {Array.from({length: 8}).map((_, i) => <div key={i} style={abs({left: random(`ep${kind}${i}`) * 180, top: random(`eq${kind}${i}`) * 80, width: 22, height: 22, borderRadius: 22, background: 'rgba(255,210,140,.45)', filter: 'blur(3px)'})} />)}
      </div>
      {her && (
        <div style={abs({left: w * (kind % 2 ? 0.08 : 0.16), top: h * 0.12})}>
          <Guest id={`ep${kind}`} pose={p === 'laugh' || p === 'smile' ? 'none' : p} mood={p === 'laugh' ? 'laugh' : p === 'smile' ? 'smile' : 'laugh'} width={w * 0.78} tilt={kind % 2 ? 5 : -4} t={f} k={1} />
        </div>
      )}
      {kind % 3 === 1 && <div style={abs({right: -w * 0.1, top: h * 0.2})}><Guest id={`epf${kind}`} friend mood="laugh" width={w * 0.62} tilt={-6} /></div>}
      <div style={abs({inset: 0, background: 'radial-gradient(ellipse at 50% 40%, rgba(0,0,0,0) 50%, rgba(0,0,0,.3) 100%)'})} />
    </div>
  );
};
/** A random crowd photo (not her) for the shared album. */
export const CrowdPhoto: React.FC<{v: number; w: number; h: number}> = ({v, w, h}) => {
  const hue = Math.floor(random(`cp${v}`) * 360);
  const n = 1 + Math.floor(random(`cn${v}`) * 6);
  const light = 25 + random(`cl${v}`) * 40;
  return (
    <div style={{position: 'relative', width: w, height: h, overflow: 'hidden', background: `linear-gradient(${120 + random(`ca${v}`) * 90}deg, hsl(${hue},${20 + random(`cs${v}`) * 40}%,${light * 0.5}%), hsl(${(hue + 30) % 360},45%,${light + 15}%))`}}>
      {Array.from({length: n}).map((_, i) => {
        const x = ((i + 0.5) / n) * w + (random(`cx${v}${i}`) - 0.5) * w * 0.12, r = w * (0.07 + 0.08 * random(`cr${v}`));
        return <div key={i} style={abs({left: x - r, top: h * 0.32 + (i % 2) * r * 0.4, width: r * 2, height: r * 2, borderRadius: r * 2, background: ['#f1c7a3', '#d99a74', '#a86d4a', '#f7d6bf'][i % 4], boxShadow: `0 ${r * 1.6}px 0 ${r * 0.7}px ${['#2b3a55', '#6a2f3a', '#e9e3d6', '#3a2a22'][(i + v) % 4]}`})} />;
      })}
    </div>
  );
};

/** Event Photo AI logo: aperture + face-scan corners + wordmark. */
export const Logo: React.FC<{size?: number; k?: number}> = ({size = 1, k = 1}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 22 * size, transform: `scale(${size})`, transformOrigin: '50% 50%', opacity: Math.min(1, k * 1.5)}}>
    <div style={{width: 120, height: 120, borderRadius: 34, background: 'linear-gradient(140deg,#2fd39a 0%,#0b7a55 55%,#f5c76b 130%)', boxShadow: '0 0 40px rgba(47,211,154,.45), 0 14px 30px rgba(0,0,0,.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
      <svg width={84} height={84} viewBox="0 0 84 84">
        {[[6, 6, 1, 1], [78, 6, -1, 1], [6, 78, 1, -1], [78, 78, -1, -1]].map(([x, y, dx, dy], i) => <path key={i} d={`M${x},${y + dy * 16} L${x},${y} L${x + dx * 16},${y}`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />)}
        <circle cx={42} cy={42} r={20} fill="none" stroke="#fff" strokeWidth={5} />
        {Array.from({length: 6}).map((_, i) => { const a = (i / 6) * Math.PI * 2 + k * 2; return <line key={i} x1={42 + Math.cos(a) * 8} y1={42 + Math.sin(a) * 8} x2={42 + Math.cos(a + 0.9) * 20} y2={42 + Math.sin(a + 0.9) * 20} stroke="#fff" strokeWidth={3.5} strokeLinecap="round" />; })}
      </svg>
      <div style={{position: 'absolute', right: -8, top: -8, width: 30, height: 30, borderRadius: 30, background: GOLD, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, boxShadow: '0 0 16px rgba(245,199,107,.9)'}}>✦</div>
    </div>
    <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 76, color: '#fff', letterSpacing: -1.5, textShadow: '0 4px 20px rgba(0,0,0,.4)'}}>Event Photo <span style={{color: GOLD}}>AI</span></div>
  </div>
);
