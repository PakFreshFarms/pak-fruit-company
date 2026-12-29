import React from 'react';
import {random} from 'remotion';
import {SCREEN_W, StatusBar} from '../shared/Phone';
import {clamp, lerp} from '../shared/motion';
import {C} from './theme';

export const abs = (s: React.CSSProperties): React.CSSProperties => ({position: 'absolute', ...s});
const F = 'Inter';

// ---------------- background ----------------
export const NavyBG: React.FC<{f: number; teal?: number; blue?: number; red?: number; green?: number}> = ({f, teal = 1, blue = 1, red = 0, green = 0}) => (
  <div style={abs({inset: 0, background: `linear-gradient(180deg, ${C.navy1} 0%, ${C.navy2} 55%, ${C.navy1} 100%)`, overflow: 'hidden'})}>
    <div style={abs({left: -200 + Math.sin(f / 70) * 60, top: 250, width: 900, height: 900, borderRadius: 900, background: `radial-gradient(circle, rgba(45,212,191,${0.22 * teal}) 0%, rgba(0,0,0,0) 65%)`})} />
    <div style={abs({left: 420 + Math.cos(f / 80) * 60, top: 700, width: 1000, height: 1000, borderRadius: 1000, background: `radial-gradient(circle, rgba(59,130,246,${0.24 * blue}) 0%, rgba(0,0,0,0) 65%)`})} />
    {red > 0 && <div style={abs({left: 140, top: 400, width: 800, height: 800, borderRadius: 800, background: `radial-gradient(circle, rgba(239,68,68,${0.25 * red}) 0%, rgba(0,0,0,0) 65%)`})} />}
    {green > 0 && <div style={abs({left: 140, top: 450, width: 800, height: 800, borderRadius: 800, background: `radial-gradient(circle, rgba(34,197,94,${0.22 * green}) 0%, rgba(0,0,0,0) 65%)`})} />}
  </div>
);

/** A screen floating in 3D: perspective, tilt, depth shadow. */
export const Float3D: React.FC<{x: number; y: number; w: number; h: number; rx?: number; ry?: number; rz?: number; z?: number; s?: number; children: React.ReactNode; style?: React.CSSProperties; radius?: number; noCard?: boolean}> = ({x, y, w, h, rx = 0, ry = 0, rz = 0, z = 0, s = 1, children, style, radius = 34, noCard}) => (
  <div style={abs({left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `perspective(1800px) translateZ(${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${s})`, transformStyle: 'preserve-3d', ...style})}>
    {noCard ? children : (
      <div style={{position: 'absolute', inset: 0, borderRadius: radius, background: C.card, border: `1px solid ${C.border}`, boxShadow: '0 50px 100px rgba(0,0,0,.55), 0 0 0 1px rgba(255,255,255,.02), inset 0 1px 0 rgba(255,255,255,.06)', overflow: 'hidden', fontFamily: F, color: C.text}}>{children}</div>
    )}
  </div>
);

// ---------------- icons ----------------
const P: Record<string, string> = {
  check: 'M5 12.5 l4.5 4.5 L19 7.5', phone: 'M5 4 h4 l2 5 -2.5 1.5 a11 11 0 0 0 5 5 L15 13 l5 2 v4 a2 2 0 0 1 -2 2 A16 16 0 0 1 3 6 a2 2 0 0 1 2-2 z',
  mail: 'M3 6 h18 v12 H3 z M3 6 l9 7 9-7', chat: 'M4 5 h16 v11 H9 l-5 4 z', cal: 'M4 6 h16 v14 H4 z M4 10 h16 M8 3 v5 M16 3 v5',
  pin: 'M12 21 s-7-6.5-7-12 a7 7 0 0 1 14 0 c0 5.5-7 12-7 12 z', bag: 'M5 8 h14 l-1 12 H6 z M9 8 V6 a3 3 0 0 1 6 0 v2', heart: 'M12 20 S3 14 3 8.5 A4.5 4.5 0 0 1 12 6 a4.5 4.5 0 0 1 9 2.5 C21 14 12 20 12 20 z',
  news: 'M4 5 h13 v14 H6 a2 2 0 0 1 -2-2 z M17 9 h3 v8 a2 2 0 0 1 -2 2 M7 9 h7 M7 13 h7', clock: 'M12 3 a9 9 0 1 0 0.01 0 M12 7 v5 l3 2', x: 'M6 6 L18 18 M18 6 L6 18',
  bell: 'M6 16 V11 a6 6 0 0 1 12 0 v5 l2 2 H4 z M10 20 a2 2 0 0 0 4 0', wrench: 'M14.5 5.5 a4 4 0 0 0 4.5 5.5 L10 20 a2 2 0 0 1 -3-3 l9-9 a4 4 0 0 0 -1.5-2.5 z',
  clip: 'M8 4 h8 v3 H8 z M6 6 h-1 v15 h14 V6 h-1 M9 12 l2 2 4-4 M9 17 h6', play: 'M8 5 l11 7 -11 7 z',
};
export const Icon: React.FC<{n: string; size?: number; color?: string; stroke?: number; fill?: string}> = ({n, size = 28, color = C.text, stroke = 2, fill = 'none'}) => (
  <svg viewBox="0 0 24 24" width={size} height={size} style={{display: 'block'}}><path d={P[n]} fill={fill} stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const CheckDot: React.FC<{size?: number; k?: number; color?: string}> = ({size = 34, k = 1, color = C.green}) => (
  <div style={{width: size, height: size, borderRadius: size, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${k})`, boxShadow: `0 0 20px ${color}88`, flex: '0 0 auto'}}><Icon n="check" size={size * 0.66} color="#fff" stroke={3} /></div>
);
export const Van: React.FC<{size?: number; flip?: boolean}> = ({size = 90, flip}) => (
  <svg viewBox="0 0 120 70" width={size} height={size * 0.58} style={{display: 'block', transform: flip ? 'scaleX(-1)' : undefined, filter: 'drop-shadow(0 6px 10px rgba(0,0,0,.5))'}}>
    <path d="M6 18 Q6 8 16 8 H74 L92 24 H108 Q114 24 114 32 V52 Q114 56 110 56 H10 Q6 56 6 52 Z" fill="#f8fafc" />
    <path d="M76 12 L90 26 H76 Z" fill="#1e293b" /><rect x={14} y={30} width={56} height={6} rx={3} fill={C.orange} />
    <circle cx={30} cy={56} r={10} fill="#0f172a" /><circle cx={30} cy={56} r={4} fill="#94a3b8" /><circle cx={92} cy={56} r={10} fill="#0f172a" /><circle cx={92} cy={56} r={4} fill="#94a3b8" />
    <rect x={108} y={36} width={6} height={6} rx={2} fill={C.amber} />
  </svg>
);
export const Pin: React.FC<{color: string; size?: number; pulse?: number}> = ({color, size = 64, pulse = 0}) => (
  <div style={{position: 'relative', width: size, height: size}}>
    {pulse > 0 && <div style={abs({left: size / 2 - size * pulse, top: size * 0.85 - size * pulse * 0.4, width: size * 2 * pulse, height: size * 0.8 * pulse, borderRadius: '50%', border: `3px solid ${color}`, opacity: 1 - pulse})} />}
    <svg viewBox="0 0 24 24" width={size} height={size} style={{filter: `drop-shadow(0 0 14px ${color})`}}><path d={P.pin} fill={color} stroke="#fff" strokeWidth={1.4} /><circle cx={12} cy={9} r={3} fill="#fff" /></svg>
  </div>
);

// ---------------- Dave avatar ----------------
/** DAVE — white American electrician, late 30s, short brown hair, light beard, navy work shirt with orange logo patch. */
export const DaveAvatar: React.FC<{size?: number; ring?: string}> = ({size = 120, ring = C.teal}) => (
  <div style={{width: size, height: size, borderRadius: size, overflow: 'hidden', boxShadow: `0 0 0 ${size * 0.035}px ${ring}, 0 ${size * 0.08}px ${size * 0.2}px rgba(0,0,0,.45)`, flex: '0 0 auto'}}>
    <svg viewBox="0 0 200 200" width={size} height={size} style={{display: 'block'}}>
      <defs>
        <linearGradient id="dbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7fb4ff" /><stop offset="1" stopColor="#2f5fb3" /></linearGradient>
        <radialGradient id="dsk" cx="0.42" cy="0.35" r="0.8"><stop offset="0" stopColor="#f7d3b8" /><stop offset="1" stopColor="#d99a74" /></radialGradient>
        <linearGradient id="dsh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#24375f" /><stop offset="1" stopColor="#141f3a" /></linearGradient>
      </defs>
      <rect width={200} height={200} fill="url(#dbg)" />
      <circle cx={150} cy={40} r={60} fill="rgba(255,255,255,.12)" />
      <path d="M86 120 L114 120 L118 150 L82 150 Z" fill="#c98a66" />
      <path d="M20 200 C22 158 54 140 100 138 C146 140 178 158 180 200 Z" fill="url(#dsh)" />
      <path d="M78 140 L100 166 L122 140 L112 138 L100 152 L88 138 Z" fill="#2c4372" />
      <rect x={124} y={162} width={24} height={16} rx={4} fill={C.orange} /><path d="M130 170 l4 -4 4 4 4 -4" stroke="#fff" strokeWidth={2} fill="none" />
      <ellipse cx={100} cy={88} rx={40} ry={46} fill="url(#dsk)" />
      <ellipse cx={60} cy={92} rx={7} ry={10} fill="#d99a74" /><ellipse cx={140} cy={92} rx={7} ry={10} fill="#d99a74" />
      {/* light beard */}
      <path d="M62 96 C64 132 84 140 100 140 C116 140 136 132 138 96 C132 116 120 122 100 122 C80 122 68 116 62 96 Z" fill="#8a5a3c" opacity={0.75} />
      <path d="M86 112 Q100 104 114 112 Q100 116 86 112 Z" fill="#7a4e33" opacity={0.8} />
      {/* short brown hair */}
      <path d="M60 84 C56 46 82 34 104 36 C128 38 146 52 140 86 C136 68 126 58 104 58 C82 58 66 66 60 84 Z" fill="#6b4329" />
      <path d="M72 50 C90 40 118 40 134 54" stroke="#8a5a3c" strokeWidth={5} fill="none" strokeLinecap="round" />
      <circle cx={84} cy={90} r={4.5} fill="#2a2320" /><circle cx={116} cy={90} r={4.5} fill="#2a2320" />
      <path d="M76 78 Q84 74 92 78 M108 78 Q116 74 124 78" stroke="#5a3a24" strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <path d="M92 118 Q100 124 108 118" stroke="#5a2e22" strokeWidth={3} fill="none" strokeLinecap="round" />
    </svg>
  </div>
);

// ---------------- chat ----------------
export const Bubble: React.FC<{from: 'system' | 'customer'; k?: number; children: React.ReactNode; size?: number}> = ({from, k = 1, children, size = 19}) => {
  if (k <= 0) return null;
  const me = from === 'customer';
  return (
    <div style={{alignSelf: me ? 'flex-end' : 'flex-start', maxWidth: 296, padding: '13px 16px', borderRadius: 22, borderBottomRightRadius: me ? 6 : 22, borderBottomLeftRadius: me ? 22 : 6, background: me ? C.grey : C.blue, color: me ? '#0f172a' : '#fff', fontFamily: F, fontSize: size, fontWeight: 500, lineHeight: 1.32, transform: `scale(${0.6 + 0.4 * Math.min(1, k)}) translateY(${(1 - Math.min(1, k)) * 20}px)`, transformOrigin: me ? '100% 100%' : '0 100%', opacity: clamp(k * 2), boxShadow: '0 2px 6px rgba(15,23,42,.08)'}}>{children}</div>
  );
};
export const ChatScreen: React.FC<{title: string; sub?: string; time?: string; avatar?: React.ReactNode; children: React.ReactNode}> = ({title, sub = 'Text message', time = '9:41', avatar, children}) => (
  <div style={abs({inset: 0, background: '#f7f8fa'})}>
    <div style={abs({left: 0, top: 0, width: SCREEN_W, height: 136, background: 'rgba(255,255,255,.97)', borderBottom: '1px solid #e8ebf0'})}>
      <StatusBar time={time} />
      <div style={abs({left: 0, right: 0, top: 58, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, fontFamily: F})}>
        {avatar ?? <div style={{width: 42, height: 42, borderRadius: 42, background: `linear-gradient(135deg, ${C.orange}, #fb923c)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 18}}>⚡</div>}
        <div style={{fontSize: 15, fontWeight: 700, color: '#0f172a'}}>{title} <span style={{color: '#94a3b8', fontWeight: 500}}>· {sub}</span></div>
      </div>
    </div>
    <div style={abs({left: 0, right: 0, top: 136, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 12, padding: '16px 16px 86px', boxSizing: 'border-box'})}>{children}</div>
    <div style={abs({left: 14, right: 14, bottom: 24, height: 46, borderRadius: 23, background: '#fff', border: '1px solid #e2e6ec', fontFamily: F, fontSize: 16, color: '#94a3b8', display: 'flex', alignItems: 'center', paddingLeft: 18})}>Text message</div>
  </div>
);

// ---------------- invoice ----------------
export const Invoice: React.FC<{stamp: number}> = ({stamp}) => (
  <div style={abs({inset: 0, background: 'linear-gradient(180deg,#ffffff,#f4f6fa)', color: '#0f172a', fontFamily: F, padding: 56, boxSizing: 'border-box'})}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 3, color: '#64748b'}}>INVOICE</div>
      <div style={{fontSize: 22, color: '#94a3b8', fontWeight: 600}}>#1042</div>
    </div>
    <div style={{fontSize: 60, fontWeight: 900, marginTop: 40, letterSpacing: -1.5}}>No-Show System</div>
    <div style={{fontSize: 28, color: '#64748b', marginTop: 8, fontWeight: 600}}>Electrical Services</div>
    <div style={{height: 1, background: '#e2e8f0', margin: '40px 0 26px'}} />
    {['Booking confirmations (text + email)', '24-hour reply-to-confirm reminders', '“On the way” texts with photo', 'AI rescheduling + slot alerts'].map((t) => (
      <div key={t} style={{display: 'flex', alignItems: 'center', gap: 16, fontSize: 25, color: '#334155', margin: '16px 0', fontWeight: 500}}><CheckDot size={30} />{t}</div>
    ))}
    <div style={{height: 1, background: '#e2e8f0', margin: '30px 0 24px'}} />
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
      <div style={{fontSize: 28, color: '#64748b', fontWeight: 700}}>Total</div>
      <div style={{fontSize: 96, fontWeight: 900, letterSpacing: -3}}>$5,000</div>
    </div>
    {stamp > 0 && (
      <div style={abs({right: 60, top: 300, transform: `rotate(-14deg) scale(${lerp(2.6, 1, Math.min(1, stamp))})`, opacity: clamp(stamp * 3), padding: '14px 34px', border: `8px solid ${C.green}`, borderRadius: 22, color: C.green, fontSize: 76, fontWeight: 900, letterSpacing: 2, background: 'rgba(34,197,94,.08)', boxShadow: '0 0 40px rgba(34,197,94,.25)'})}>PAID ✓</div>
    )}
  </div>
);

// ---------------- route map ----------------
export const ROUTE = [[90, 1060], [90, 760], [330, 760], [330, 470], [620, 470], [620, 300], [860, 300]];
export const routeAt = (pts: number[][], p: number) => {
  const L = pts.slice(1).map((q, j) => Math.hypot(q[0] - pts[j][0], q[1] - pts[j][1])); const tot = L.reduce((a, b) => a + b, 0);
  let t = clamp(p) * tot;
  for (let j = 0; j < L.length; j++) { if (t <= L[j] || j === L.length - 1) { const k = Math.min(1, t / L[j]); return {x: lerp(pts[j][0], pts[j + 1][0], k), y: lerp(pts[j][1], pts[j + 1][1], k), dir: Math.sign(pts[j + 1][0] - pts[j][0]) || 1}; } t -= L[j]; }
  return {x: pts[pts.length - 1][0], y: pts[pts.length - 1][1], dir: 1};
};
export const MapBase: React.FC<{w: number; h: number; f: number}> = ({w, h, f}) => (
  <div style={abs({inset: 0, background: '#0c1526'})}>
    <svg width={w} height={h} style={{position: 'absolute', inset: 0}}>
      <path d={`M-20 ${h * 0.62} C ${w * 0.3} ${h * 0.5}, ${w * 0.6} ${h * 0.8}, ${w + 20} ${h * 0.68}`} stroke="#13284a" strokeWidth={60} fill="none" />
      <rect x={w * 0.62} y={h * 0.7} width={w * 0.3} height={h * 0.18} rx={30} fill="#10291f" />
      {Array.from({length: 9}).map((_, i) => <line key={`h${i}`} x1={0} y1={60 + i * 145} x2={w} y2={60 + i * 145} stroke="#16233b" strokeWidth={i % 3 === 1 ? 22 : 12} />)}
      {Array.from({length: 6}).map((_, i) => <line key={`v${i}`} x1={90 + i * 240} y1={0} x2={90 + i * 240} y2={h} stroke="#16233b" strokeWidth={i % 2 ? 22 : 12} />)}
      {Array.from({length: 40}).map((_, i) => <rect key={`b${i}`} x={random(`mx${i}`) * w} y={random(`my${i}`) * h} width={26 + random(`mw${i}`) * 40} height={20 + random(`mh${i}`) * 30} rx={5} fill="#132037" />)}
    </svg>
  </div>
);
export const RoutePath: React.FC<{pts: number[][]; f: number; p: number}> = ({pts, f, p}) => (
  <svg width={1000} height={1200} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
    <polyline points={pts.map((q) => q.join(',')).join(' ')} fill="none" stroke="rgba(45,212,191,.18)" strokeWidth={18} strokeLinejoin="round" strokeLinecap="round" />
    <polyline points={pts.map((q) => q.join(',')).join(' ')} fill="none" stroke={C.teal} strokeWidth={6} strokeDasharray="4 18" strokeDashoffset={-f * 2} strokeLinecap="round" strokeLinejoin="round" style={{filter: `drop-shadow(0 0 8px ${C.teal})`}} opacity={0.4 + 0.6 * clamp(p * 3)} />
  </svg>
);

// ---------------- notifications ----------------
export const Notif: React.FC<{icon: string; color: string; app: string; title: string; body: string; grey?: boolean; time?: string}> = ({icon, color, app, title, body, grey, time = 'now'}) => (
  <div style={{width: 360, padding: '14px 16px', borderRadius: 22, background: grey ? 'rgba(255,255,255,.42)' : 'rgba(255,255,255,.86)', backdropFilter: 'blur(10px)', display: 'flex', gap: 12, fontFamily: F, boxShadow: '0 6px 18px rgba(0,0,0,.18)', opacity: grey ? 0.65 : 1, filter: grey ? 'grayscale(1)' : undefined}}>
    <div style={{width: 40, height: 40, borderRadius: 11, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto'}}><Icon n={icon} size={22} color="#fff" stroke={2.2} /></div>
    <div style={{flex: 1, minWidth: 0}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#475569', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5}}><span>{app}</span><span>{time}</span></div>
      <div style={{fontSize: 16, fontWeight: 700, color: '#0f172a', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{title}</div>
      <div style={{fontSize: 14, color: '#334155', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{body}</div>
    </div>
  </div>
);
export const NOTIFS = [
  {icon: 'bag', color: '#f97316', app: 'ShopNow', title: 'Your order has shipped 📦', body: 'Arriving Thursday'},
  {icon: 'heart', color: '#ec4899', app: 'Social', title: '24 new likes on your photo', body: 'Sam, Jordan and 22 others'},
  {icon: 'news', color: '#64748b', app: 'News', title: 'Morning briefing', body: '5 stories you might have missed'},
  {icon: 'mail', color: '#3b82f6', app: 'Mail', title: 'Weekly deals inside 🔥', body: 'Up to 40% off this weekend'},
  {icon: 'chat', color: '#22c55e', app: 'Messages', title: 'Group chat', body: 'Mia: who’s bringing snacks?'},
  {icon: 'play', color: '#ef4444', app: 'Video', title: 'New episode is out', body: 'Watch now'},
  {icon: 'bag', color: '#a855f7', app: 'Food', title: 'Your lunch deal is back 🍔', body: 'Order before 2 PM'},
  {icon: 'heart', color: '#ec4899', app: 'Social', title: 'Alex mentioned you', body: '“you have to see this 😂”'},
];

// ---------------- CRM / dashboard ----------------
export const VisitCard: React.FC<{state: 'booked' | 'confirmed'; style?: React.CSSProperties; name?: string; time?: string}> = ({state, style, name = 'Sarah M. · 42 Oak St', time = 'Tue 10:00 AM'}) => (
  <div style={{position: 'absolute', width: 250, padding: 16, borderRadius: 16, background: state === 'confirmed' ? 'rgba(34,197,94,.14)' : '#1b2742', border: `1.5px solid ${state === 'confirmed' ? C.green : C.border}`, fontFamily: F, boxShadow: state === 'confirmed' ? '0 0 26px rgba(34,197,94,.35)' : '0 10px 20px rgba(0,0,0,.3)', ...style}}>
    <div style={{fontSize: 15, color: C.muted, fontWeight: 600}}>{time}</div>
    <div style={{fontSize: 18, fontWeight: 700, color: C.text, marginTop: 4}}>{name}</div>
    <div style={{display: 'flex', alignItems: 'center', gap: 8, marginTop: 10}}>
      <DaveAvatar size={28} ring="transparent" />
      <span style={{fontSize: 14, fontWeight: 800, padding: '4px 10px', borderRadius: 20, background: state === 'confirmed' ? C.green : 'rgba(59,130,246,.2)', color: state === 'confirmed' ? '#04210f' : '#93c5fd'}}>{state === 'confirmed' ? 'Confirmed ✓' : 'Booked'}</span>
    </div>
  </div>
);

// ---------------- trade icons ----------------
export const TradeIcon: React.FC<{kind: 'spray' | 'wrench' | 'bug' | 'clip'; size?: number}> = ({kind, size = 90}) => (
  <svg viewBox="0 0 64 64" width={size} height={size}>
    {kind === 'spray' && <g><rect x={20} y={26} width={22} height={32} rx={6} fill="#38bdf8" /><rect x={24} y={16} width={14} height={10} rx={2} fill="#e2e8f0" /><path d="M38 18 h10 v6 h-10" fill="#e2e8f0" /><circle cx={54} cy={16} r={2} fill="#bae6fd" /><circle cx={57} cy={22} r={1.6} fill="#bae6fd" /><circle cx={53} cy={26} r={1.4} fill="#bae6fd" /><rect x={24} y={34} width={14} height={10} rx={2} fill="#fff" opacity={0.7} /></g>}
    {kind === 'wrench' && <g transform="rotate(-40 32 32)"><rect x={28} y={20} width={8} height={36} rx={4} fill="#cbd5e1" /><path d="M22 10 a12 12 0 0 0 20 0 l-4 8 h-12 z" fill="#94a3b8" /><circle cx={32} cy={10} r={6} fill="#0d1424" /></g>}
    {kind === 'bug' && <g><path d="M32 6 L54 14 V30 C54 44 44 54 32 58 C20 54 10 44 10 30 V14 Z" fill="#22c55e" /><ellipse cx={32} cy={34} rx={9} ry={12} fill="#0d1424" /><circle cx={32} cy={20} r={5} fill="#0d1424" />{[-1, 1].map((s) => <g key={s} stroke="#0d1424" strokeWidth={2.5} strokeLinecap="round"><path d={`M${32 + s * 8} 28 l${s * 8} -4`} /><path d={`M${32 + s * 9} 36 l${s * 9} 0`} /><path d={`M${32 + s * 8} 44 l${s * 8} 4`} /></g>)}<path d="M20 20 L44 48" stroke="#ef4444" strokeWidth={4} strokeLinecap="round" /></g>}
    {kind === 'clip' && <g><rect x={14} y={10} width={36} height={48} rx={6} fill="#fbbf24" /><rect x={24} y={6} width={16} height={10} rx={3} fill="#e2e8f0" /><rect x={18} y={18} width={28} height={36} rx={3} fill="#fff" />{[26, 34, 42].map((y) => <g key={y}><path d={`M22 ${y} l2 2 4-4`} stroke="#22c55e" strokeWidth={2.5} fill="none" strokeLinecap="round" /><rect x={31} y={y - 2} width={12} height={3} rx={1.5} fill="#cbd5e1" /></g>)}</g>}
  </svg>
);
