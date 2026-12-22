import React from 'react';
import {SCREEN_H, SCREEN_W, StatusBar} from '../shared/Phone';
import {clamp, lerp} from '../shared/motion';
import {C, FONT} from './theme';

const abs = (s: React.CSSProperties): React.CSSProperties => ({position: 'absolute', ...s});

// ---------------- icons (24x24 line icons) ----------------
const ICONS: Record<string, string> = {
  bolt: 'M13 2 L4 14 h7 l-1 8 9-12 h-7 z',
  qualify: 'M9 6 h11 M9 12 h11 M9 18 h11 M4 6 l1 1 2-2 M4 12 l1 1 2-2 M4 18 l1 1 2-2',
  home: 'M3 11 L12 4 l9 7 M6 10 v10 h12 V10 M10 20 v-6 h4 v6',
  calendar: 'M4 6 h16 v14 H4 z M4 10 h16 M8 3 v5 M16 3 v5',
  bell: 'M6 16 V11 a6 6 0 0 1 12 0 v5 l2 2 H4 z M10 20 a2 2 0 0 0 4 0',
  clock: 'M12 3 a9 9 0 1 0 0.01 0 M12 7 v5 l3 2',
  chat: 'M4 5 h16 v11 H9 l-5 4 z M8 9 h8 M8 12 h5',
  loop: 'M20 12 a8 8 0 1 1 -3-6.2 M17 2 v4 h4',
  user: 'M12 12 a4 4 0 1 0 0.01 0 M4 21 c0-4 4-6 8-6 s8 2 8 6',
  pin: 'M12 21 s-7-6.5-7-12 a7 7 0 0 1 14 0 c0 5.5-7 12-7 12 z M12 9 m-2.5 0 a2.5 2.5 0 1 0 5 0 a2.5 2.5 0 1 0 -5 0',
  heart: 'M12 20 S3 14 3 8.5 A4.5 4.5 0 0 1 12 6 a4.5 4.5 0 0 1 9 2.5 C21 14 12 20 12 20 z',
  check: 'M5 12.5 l4.5 4.5 L19 7.5',
  moonSilent: 'M6 16 V11 a6 6 0 0 1 9-5.2 M18 11 v5 l2 2 H8 M3 3 l18 18',
};
export const Icon: React.FC<{name: string; size?: number; color?: string; stroke?: number; fill?: string}> = ({name, size = 28, color = C.text, stroke = 2, fill = 'none'}) => (
  <svg viewBox="0 0 24 24" width={size} height={size} style={{display: 'block'}}>
    <path d={ICONS[name]} fill={fill} stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const CheckBadge: React.FC<{size?: number; k?: number; style?: React.CSSProperties}> = ({size = 30, k = 1, style}) => (
  <div style={{width: size, height: size, borderRadius: size, background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${k})`, boxShadow: '0 0 18px rgba(34,197,94,.55)', ...style}}>
    <Icon name="check" size={size * 0.7} color="#fff" stroke={3} />
  </div>
);

// ---------------- dashboard background ----------------
export const DashboardBG: React.FC<{f: number; tint?: string}> = ({f, tint = 'rgba(45,212,191,.10)'}) => (
  <div style={abs({inset: 0, background: `radial-gradient(1200px 900px at 50% 30%, #13203a 0%, ${C.dash} 60%, #080d18 100%)`})}>
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: 0.35}}>
      <defs><pattern id="grid" width={54} height={54} patternUnits="userSpaceOnUse"><path d="M54 0 H0 V54" fill="none" stroke="#1a2540" strokeWidth={1} /></pattern></defs>
      <rect width={1080} height={1920} fill="url(#grid)" transform={`translate(0 ${(f * 0.3) % 54})`} />
    </svg>
    <div style={abs({left: 140 + Math.sin(f / 60) * 40, top: 900, width: 800, height: 800, borderRadius: 800, background: `radial-gradient(circle, ${tint} 0%, rgba(0,0,0,0) 65%)`})} />
    <div style={abs({left: 600, top: 120 + Math.cos(f / 70) * 30, width: 700, height: 700, borderRadius: 700, background: 'radial-gradient(circle, rgba(110,168,255,.10) 0%, rgba(0,0,0,0) 65%)'})} />
  </div>
);

export const Card: React.FC<{style?: React.CSSProperties; glow?: string; children?: React.ReactNode}> = ({style, glow, children}) => (
  <div style={{position: 'absolute', background: `linear-gradient(180deg, #18233c 0%, ${C.card} 100%)`, border: `1px solid ${C.border}`, borderRadius: 26, boxShadow: `0 24px 60px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.05)${glow ? `, 0 0 50px ${glow}` : ''}`, fontFamily: FONT, color: C.text, ...style}}>
    {children}
  </div>
);

// ---------------- workflow ----------------
export const NODES = [
  {label: 'Instant Reply', icon: 'bolt'}, {label: 'Qualify', icon: 'qualify'}, {label: 'Match Homes', icon: 'home'}, {label: 'Book Showing', icon: 'calendar'},
  {label: 'Notify Jessica', icon: 'bell'}, {label: 'Reminder', icon: 'clock'}, {label: 'Follow-up', icon: 'chat'}, {label: 'Nurture', icon: 'loop'},
];
export const NW = 400, NH = 116, BOARD_W = 920, BOARD_H = 626;
const POS = [[0, 0], [520, 0], [0, 170], [520, 170], [0, 340], [520, 340], [0, 510], [520, 510]];
const center = (i: number) => [POS[i][0] + NW / 2, POS[i][1] + NH / 2];
/** Polyline from node i to node i+1 (horizontal in a row, elbow between rows). */
const segPts = (i: number): number[][] => {
  const [x1, y1] = center(i), [x2, y2] = center(i + 1);
  if (y1 === y2) return [[x1 + NW / 2, y1], [x2 - NW / 2, y2]];
  const my = (y1 + NH / 2 + y2 - NH / 2) / 2;
  return [[x1, y1 + NH / 2], [x1, my], [x2, my], [x2, y2 - NH / 2]];
};
const along = (pts: number[][], p: number) => {
  const L = pts.slice(1).map((q, j) => Math.hypot(q[0] - pts[j][0], q[1] - pts[j][1]));
  let t = clamp(p) * L.reduce((a, b) => a + b, 0);
  for (let j = 0; j < L.length; j++) { if (t <= L[j] || j === L.length - 1) { const k = L[j] ? Math.min(1, t / L[j]) : 0; return [lerp(pts[j][0], pts[j + 1][0], k), lerp(pts[j][1], pts[j + 1][1], k)]; } t -= L[j]; }
  return pts[pts.length - 1];
};
const ptsStr = (pts: number[][]) => pts.map((q) => q.join(',')).join(' ');
const arrow = (pts: number[][]) => { const a = pts[pts.length - 2], b = pts[pts.length - 1]; const ang = Math.atan2(b[1] - a[1], b[0] - a[0]); const s = 11; return `${b[0]},${b[1]} ${b[0] - s * Math.cos(ang - 0.5)},${b[1] - s * Math.sin(ang - 0.5)} ${b[0] - s * Math.cos(ang + 0.5)},${b[1] - s * Math.sin(ang + 0.5)}`; };
export type NodeState = 'idle' | 'active' | 'done';
/** States for "node `active` is running, everything before it is done". */
export const statesFor = (active: number, allDone = false): NodeState[] => NODES.map((_, i) => (allDone ? 'done' : i < active ? 'done' : i === active ? 'active' : 'idle'));

export const WorkflowBoard: React.FC<{
  f: number; states: NodeState[]; dot?: {seg: number; p: number} | null; x: number; y: number; scale?: number; opacity?: number;
  wake?: number; // 0..8: soft "waking up" wave across nodes
  loop?: number; // 0..1: Nurture node turns into a looping circle
  checkK?: number[];
}> = ({f, states, dot, x, y, scale = 1, opacity = 1, wake, loop = 0, checkK}) => (
  <div style={abs({left: x, top: y, width: BOARD_W, height: BOARD_H, transform: `scale(${scale})`, transformOrigin: '0 0', opacity})}>
    <svg width={BOARD_W} height={BOARD_H} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      {NODES.slice(0, 7).map((_, i) => {
        const pts = segPts(i);
        const lit = states[i] === 'done' && states[i + 1] !== 'idle';
        const wk = wake !== undefined ? clamp(wake - i - 0.5) : 0;
        return (
          <g key={i}>
            <polyline points={ptsStr(pts)} fill="none" stroke={C.border} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
            <polyline points={ptsStr(pts)} fill="none" stroke={C.teal} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={lit ? 0.75 : wk * 0.6} strokeDasharray="10 10" strokeDashoffset={-f * 1.5} />
            <polygon points={arrow(pts)} fill={lit || wk > 0.5 ? C.teal : '#33415e'} />
          </g>
        );
      })}
      {dot && (() => {
        const pts = segPts(Math.min(6, dot.seg));
        const [px, py] = along(pts, dot.p);
        const [tx, ty] = along(pts, Math.max(0, dot.p - 0.18));
        return (
          <g>
            <line x1={tx} y1={ty} x2={px} y2={py} stroke={C.teal} strokeWidth={6} strokeLinecap="round" opacity={0.5} />
            <circle cx={px} cy={py} r={22} fill="rgba(45,212,191,.25)" />
            <circle cx={px} cy={py} r={10} fill="#d9fffa" stroke={C.teal} strokeWidth={4} />
          </g>
        );
      })()}
    </svg>
    {NODES.map((n, i) => {
      const st = states[i];
      const wk = wake !== undefined ? clamp(1 - Math.abs(wake - i - 0.5) / 1.2) : 0;
      const active = st === 'active';
      const pulse = active ? 0.5 + 0.5 * Math.sin(f / 6) : 0;
      const glowA = active ? 0.35 + 0.25 * pulse : wk * 0.45;
      const border = active ? C.teal : st === 'done' ? 'rgba(45,212,191,.45)' : wk > 0.2 ? `rgba(45,212,191,${wk})` : C.border;
      const isLoop = i === 7 && loop > 0;
      return (
        <div key={i} style={abs({left: POS[i][0], top: POS[i][1], width: NW, height: NH, borderRadius: 26, background: `linear-gradient(180deg, ${active ? '#173148' : '#18233c'} 0%, ${C.card} 100%)`, border: `1.5px solid ${border}`, boxShadow: `0 18px 40px rgba(0,0,0,.4)${glowA > 0 ? `, 0 0 ${40 + 30 * pulse}px rgba(45,212,191,${glowA})` : ''}`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 24px', boxSizing: 'border-box', fontFamily: FONT, transform: `scale(${active ? 1.03 + 0.01 * pulse : 1})`})}>
          <div style={{width: 64, height: 64, borderRadius: 18, flex: '0 0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', background: active || wk > 0.3 ? 'rgba(45,212,191,.18)' : st === 'done' ? 'rgba(45,212,191,.10)' : '#1c2842', border: `1px solid ${active ? 'rgba(45,212,191,.6)' : C.border}`}}>
            {isLoop ? (
              <svg width={64} height={64} style={{position: 'absolute', inset: -1, transform: `rotate(${f * 6}deg)`}}>
                <circle cx={32} cy={32} r={26} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray={`${130 * loop} 200`} strokeLinecap="round" />
                <circle cx={32} cy={6} r={5} fill={C.teal} />
              </svg>
            ) : null}
            <Icon name={n.icon} size={32} color={active || st === 'done' || wk > 0.3 ? C.teal : C.muted} stroke={2.2} />
          </div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
            <div style={{fontSize: 18, fontWeight: 600, color: C.muted, letterSpacing: 1}}>{`STEP ${i + 1}`}</div>
            <div style={{fontSize: 30, fontWeight: 700, color: C.text, letterSpacing: -0.4}}>{n.label}</div>
          </div>
          {st === 'done' && <CheckBadge size={32} k={checkK ? checkK[i] : 1} style={{position: 'absolute', right: -10, top: -10}} />}
          {active && <div style={{position: 'absolute', right: 22, top: 20, width: 12, height: 12, borderRadius: 12, background: C.teal, boxShadow: `0 0 12px ${C.teal}`, opacity: 0.5 + 0.5 * pulse}} />}
        </div>
      );
    })}
  </div>
);
/** Screen position (in board-local px) of a node's center — for flying elements. */
export const nodeCenter = (i: number) => center(i);

// ---------------- inquiry card ----------------
export const InquiryCard: React.FC<{x: number; y: number; w?: number; tagK?: number; style?: React.CSSProperties}> = ({x, y, w = 470, tagK = 0, style}) => (
  <Card style={{left: x, top: y, width: w, padding: 28, boxSizing: 'border-box', ...style}} glow="rgba(45,212,191,.12)">
    <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
      <div style={{width: 58, height: 58, borderRadius: 58, background: 'rgba(110,168,255,.16)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon name="user" size={32} color={C.moon} /></div>
      <div>
        <div style={{fontSize: 30, fontWeight: 800}}>New inquiry</div>
        <div style={{fontSize: 20, color: C.muted, marginTop: 4}}>Website · Maple St · 2:03 AM</div>
      </div>
    </div>
    <div style={{marginTop: 20, display: 'flex', gap: 10, flexWrap: 'wrap'}}>
      <span style={{fontSize: 18, padding: '7px 14px', borderRadius: 30, background: '#1c2842', color: C.muted, border: `1px solid ${C.border}`}}>$600K listing</span>
      <span style={{fontSize: 18, padding: '7px 14px', borderRadius: 30, background: '#1c2842', color: C.muted, border: `1px solid ${C.border}`}}>Buyer</span>
    </div>
    {tagK > 0 && (
      <div style={{position: 'absolute', right: 20, bottom: -26, transform: `scale(${lerp(1.7, 1, tagK)}) rotate(${lerp(-12, -4, tagK)}deg)`, opacity: clamp(tagK * 2), display: 'flex', alignItems: 'center', gap: 10, padding: '12px 22px', borderRadius: 40, background: C.green, color: '#04210f', fontWeight: 800, fontSize: 24, boxShadow: '0 10px 30px rgba(34,197,94,.45)'}}>
        <Icon name="check" size={24} color="#04210f" stroke={3.2} /> Serious buyer
      </div>
    )}
  </Card>
);

// ---------------- meters / counters ----------------
export const TimerRing: React.FC<{x: number; y: number; t: number; max?: number}> = ({x, y, t, max = 8}) => {
  const r = 92, L = 2 * Math.PI * r;
  return (
    <Card style={{left: x, top: y, width: 470, height: 250, display: 'flex', alignItems: 'center', gap: 28, padding: '0 34px', boxSizing: 'border-box'}}>
      <svg width={210} height={210} viewBox="0 0 210 210">
        <circle cx={105} cy={105} r={r} fill="none" stroke={C.border} strokeWidth={14} />
        <circle cx={105} cy={105} r={r} fill="none" stroke={C.teal} strokeWidth={14} strokeLinecap="round" strokeDasharray={`${L * clamp(t / max)} ${L}`} transform="rotate(-90 105 105)" style={{filter: 'drop-shadow(0 0 8px rgba(45,212,191,.7))'}} />
        <text x={105} y={122} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={58} fill={C.text}>{`${Math.floor(t)}s`}</text>
      </svg>
      <div>
        <div style={{fontSize: 22, color: C.muted}}>Response time</div>
        <div style={{fontSize: 36, fontWeight: 800, marginTop: 6, color: t >= max ? C.teal : C.text}}>{t >= max ? 'Replied' : 'Replying…'}</div>
      </div>
    </Card>
  );
};
export const ScoreMeter: React.FC<{x: number; y: number; value: number}> = ({x, y, value}) => {
  const r = 150, L = 2 * Math.PI * r;
  return (
    <div style={abs({left: x, top: y, width: 400, height: 400})}>
      <svg width={400} height={400} viewBox="0 0 400 400">
        <defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={C.teal} /><stop offset="1" stopColor={C.green} /></linearGradient></defs>
        <circle cx={200} cy={200} r={r} fill="rgba(21,31,53,.8)" stroke={C.border} strokeWidth={26} />
        <circle cx={200} cy={200} r={r} fill="none" stroke="url(#sg)" strokeWidth={26} strokeLinecap="round" strokeDasharray={`${(L * value) / 100} ${L}`} transform="rotate(-90 200 200)" style={{filter: 'drop-shadow(0 0 14px rgba(34,197,94,.6))'}} />
        <text x={200} y={222} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={110} fill={C.text}>{Math.round(value)}</text>
        <text x={200} y={268} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={26} fill={C.muted}>Buyer score</text>
      </svg>
    </div>
  );
};
export const Field: React.FC<{x: number; y: number; label: string; value: string; k: number; w?: number}> = ({x, y, label, value, k, w = 470}) => (
  <Card style={{left: x, top: y, width: w, height: 118, padding: '20px 26px', boxSizing: 'border-box', borderColor: k > 0.5 ? 'rgba(45,212,191,.55)' : C.border}} glow={k > 0 && k < 1 ? 'rgba(45,212,191,.35)' : undefined}>
    <div style={{fontSize: 20, color: C.muted, fontWeight: 600}}>{label}</div>
    <div style={{fontSize: 34, fontWeight: 800, marginTop: 6, opacity: clamp(k * 1.5), transform: `translateY(${(1 - clamp(k)) * 10}px)`, display: 'flex', alignItems: 'center', gap: 12}}>
      {value === '✓' ? <><CheckBadge size={36} k={clamp(k)} /> <span>Yes</span></> : value}
    </div>
    {k <= 0 && <div style={{position: 'absolute', left: 26, top: 66, width: 200, height: 22, borderRadius: 11, background: '#1c2842'}} />}
  </Card>
);
export const Counter: React.FC<{x: number; y: number; label: string; value: number; w?: number; icon: string}> = ({x, y, label, value, w = 300, icon}) => (
  <Card style={{left: x, top: y, width: w, height: 150, padding: '22px 26px', boxSizing: 'border-box'}} glow="rgba(45,212,191,.10)">
    <div style={{display: 'flex', alignItems: 'center', gap: 10, fontSize: 19, color: C.muted, fontWeight: 600}}><Icon name={icon} size={22} color={C.teal} />{label}</div>
    <div style={{fontSize: 58, fontWeight: 900, marginTop: 8, fontVariantNumeric: 'tabular-nums'}}>{Math.round(value)}</div>
  </Card>
);

// ---------------- listing card ----------------
const HOUSES = [
  {sky: ['#a5c8ff', '#e8f0ff'], body: '#f3efe6', roof: '#5b6b8c', price: '$585K', info: '3 bd · 2 ba · Oak Ln'},
  {sky: ['#ffd7a8', '#fff3e0'], body: '#e9dccb', roof: '#8a5a44', price: '$612K', info: '4 bd · 3 ba · Elm St'},
  {sky: ['#b8f0e4', '#effffb'], body: '#ffffff', roof: '#2f4b5e', price: '$598K', info: '3 bd · 2 ba · Pine Ct'},
  {sky: ['#d6c8ff', '#f4f0ff'], body: '#e7ecf3', roof: '#6a4f7a', price: '$640K', info: '4 bd · 2 ba · Birch Rd'},
  {sky: ['#ffe3b0', '#fff8e8'], body: '#f6e7d2', roof: '#9a4f3a', price: '$575K', info: '3 bd · 2 ba · Cedar Dr'},
  {sky: ['#bfe3ff', '#f2f9ff'], body: '#dfe7ef', roof: '#3d5a80', price: '$605K', info: '3 bd · 3 ba · Lake Ave'},
];
export const HouseArt: React.FC<{v: number; w: number; h: number}> = ({v, w, h}) => {
  const H0 = HOUSES[v % HOUSES.length];
  return (
    <svg viewBox="0 0 300 180" width={w} height={h} preserveAspectRatio="xMidYMid slice" style={{display: 'block'}}>
      <defs><linearGradient id={`sky${v}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={H0.sky[0]} /><stop offset="1" stopColor={H0.sky[1]} /></linearGradient></defs>
      <rect width={300} height={180} fill={`url(#sky${v})`} />
      <ellipse cx={240} cy={40} rx={26} ry={26} fill="rgba(255,255,255,.7)" />
      <rect y={140} width={300} height={40} fill="#86c78a" />
      <ellipse cx={60} cy={118} rx={34} ry={40} fill="#4f9a5e" /><rect x={56} y={130} width={8} height={20} fill="#6b4a32" />
      <rect x={100} y={82} width={150} height={66} fill={H0.body} />
      <path d="M88 86 L175 34 L262 86 Z" fill={H0.roof} />
      <rect x={162} y={108} width={24} height={40} fill="#5a3f2e" />
      {[118, 206].map((xx) => <rect key={xx} x={xx} y={98} width={30} height={24} rx={2} fill="#ffd98a" stroke="#fff" strokeWidth={3} />)}
      <rect x={100} y={146} width={150} height={4} fill="rgba(0,0,0,.12)" />
    </svg>
  );
};
export const ListingCard: React.FC<{v: number; w: number; light?: boolean; liked?: number; style?: React.CSSProperties; heart?: boolean}> = ({v, w, light, liked = 0, style, heart = true}) => {
  const H0 = HOUSES[v % HOUSES.length];
  const s = w / 300;
  return (
    <div style={{position: 'absolute', width: w, borderRadius: 22 * s, overflow: 'hidden', background: light ? '#fff' : C.card, border: `1px solid ${light ? '#e6e9ef' : C.border}`, boxShadow: '0 16px 40px rgba(0,0,0,.28)', fontFamily: FONT, ...style}}>
      <HouseArt v={v} w={w} h={w * 0.6} />
      <div style={{padding: `${12 * s}px ${16 * s}px ${14 * s}px`}}>
        <div style={{fontSize: 30 * s, fontWeight: 800, color: light ? '#0f172a' : C.text}}>{H0.price}</div>
        <div style={{fontSize: 19 * s, color: light ? '#64748b' : C.muted, marginTop: 2 * s}}>{H0.info}</div>
      </div>
      {heart && (
        <div style={{position: 'absolute', right: 12 * s, top: 12 * s, width: 46 * s, height: 46 * s, borderRadius: 46, background: 'rgba(255,255,255,.92)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.35 * Math.sin(Math.PI * clamp(liked))})`}}>
          <Icon name="heart" size={28 * s} color={liked > 0.3 ? '#f43f5e' : '#94a3b8'} fill={liked > 0.3 ? '#f43f5e' : 'none'} stroke={2.2} />
        </div>
      )}
    </div>
  );
};

// ---------------- week calendar ----------------
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const WeekCalendar: React.FC<{x: number; y: number; w?: number; block?: number; weekLabel?: string; flip?: number}> = ({x, y, w = 520, block = 0, weekLabel = 'This week', flip = 0}) => {
  const colW = (w - 80) / 7, rowH = 58, top = 110;
  const hours = [9, 10, 11, 12, 13, 14, 15, 16];
  const busy = [[0, 1, 2], [1, 4, 1], [2, 2, 2], [3, 5, 1], [4, 0, 1], [4, 3, 2], [6, 2, 1]];
  const by = top + rowH * 1; // Sat 10:00
  return (
    <Card style={{left: x, top: y, width: w, height: top + rowH * hours.length + 26, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 28, top: 26, fontSize: 20, color: C.muted, fontWeight: 600}}>{"Jessica's calendar"}</div>
      <div style={{position: 'absolute', right: 28, top: 22, fontSize: 24, fontWeight: 800, transform: `rotateX(${flip * 90}deg)`}}>{weekLabel}</div>
      {DAYS.map((d, i) => (
        <div key={d} style={{position: 'absolute', left: 64 + i * colW, top: 70, width: colW, textAlign: 'center', fontSize: 18, fontWeight: 700, color: i === 5 && block > 0.5 ? C.teal : C.muted}}>{d}</div>
      ))}
      {hours.map((h, j) => (
        <React.Fragment key={h}>
          <div style={{position: 'absolute', left: 14, top: top + j * rowH - 2, fontSize: 15, color: '#5d6a82'}}>{h > 12 ? h - 12 : h}{h >= 12 ? 'p' : 'a'}</div>
          <div style={{position: 'absolute', left: 60, right: 16, top: top + j * rowH, height: 1, background: '#1f2a42'}} />
        </React.Fragment>
      ))}
      {busy.map(([d, hh, len], i) => <div key={i} style={{position: 'absolute', left: 66 + d * colW, top: top + hh * rowH + 4, width: colW - 8, height: len * rowH - 8, borderRadius: 10, background: '#22304d', border: `1px solid ${C.border}`, opacity: flip ? 1 - flip : 1}} />)}
      {block > 0 && (
        <div style={{position: 'absolute', left: 66 + 5 * colW - 4, top: lerp(by - 220, by + 4, Math.min(1, block)), width: colW, height: rowH * 1.5, borderRadius: 12, background: 'linear-gradient(180deg,#2dd4bf,#14b8a6)', boxShadow: '0 0 30px rgba(45,212,191,.6)', color: '#042f2b', fontSize: 15, fontWeight: 800, padding: '6px 6px', boxSizing: 'border-box', lineHeight: 1.15, opacity: clamp(block * 3)}}>
          10:00<br />Showing
        </div>
      )}
    </Card>
  );
};

// ---------------- buyer chat (white UI, blue system bubbles) ----------------
export const ChatHeader: React.FC<{name: string; sub: string; avatar?: React.ReactNode; time?: string}> = ({name, sub, avatar, time}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: SCREEN_W, height: 132, background: 'rgba(255,255,255,.96)', borderBottom: '1px solid #e8ebf0'}}>
    <StatusBar time={time} />
    <div style={{position: 'absolute', left: 20, top: 62, display: 'flex', alignItems: 'center', gap: 12, fontFamily: FONT}}>
      <div style={{width: 50, height: 50, borderRadius: 50, overflow: 'hidden', background: 'linear-gradient(135deg,#3b82f6,#2dd4bf)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{avatar ?? <Icon name="home" size={28} color="#fff" />}</div>
      <div>
        <div style={{fontSize: 19, fontWeight: 700, color: '#0f172a'}}>{name}</div>
        <div style={{fontSize: 14, color: '#64748b', marginTop: 2}}>{sub}</div>
      </div>
    </div>
  </div>
);
export const Bubble: React.FC<{from: 'system' | 'buyer' | 'agent'; k?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({from, k = 1, children, style}) => {
  if (k <= 0) return null;
  const mine = from === 'buyer';
  return (
    <div style={{alignSelf: mine ? 'flex-end' : 'flex-start', maxWidth: 290, padding: '12px 16px', borderRadius: 22, borderBottomRightRadius: mine ? 6 : 22, borderBottomLeftRadius: mine ? 22 : 6, background: mine ? '#e9edf3' : from === 'agent' ? '#e4e7ec' : C.blue, color: mine || from === 'agent' ? '#0f172a' : '#fff', fontFamily: FONT, fontSize: 18, fontWeight: 500, lineHeight: 1.32, transform: `scale(${0.6 + 0.4 * Math.min(1, k)}) translateY(${(1 - Math.min(1, k)) * 20}px)`, transformOrigin: mine ? '100% 100%' : '0 100%', opacity: clamp(k * 2), boxShadow: '0 2px 6px rgba(15,23,42,.06)', ...style}}>
      {children}
    </div>
  );
};
export const ChatBody: React.FC<{children: React.ReactNode; bottom?: boolean}> = ({children}) => (
  <div style={{position: 'absolute', left: 0, top: 132, width: SCREEN_W, height: SCREEN_H - 132, background: '#f7f8fa', display: 'flex', flexDirection: 'column', gap: 12, padding: '18px 16px', boxSizing: 'border-box', justifyContent: 'flex-end'}}>
    {children}
    <div style={{height: 70}} />
    <div style={{position: 'absolute', left: 14, right: 14, bottom: 22, height: 46, borderRadius: 23, background: '#fff', border: '1px solid #e2e6ec', fontFamily: FONT, fontSize: 16, color: '#94a3b8', display: 'flex', alignItems: 'center', paddingLeft: 18}}>Message</div>
  </div>
);
