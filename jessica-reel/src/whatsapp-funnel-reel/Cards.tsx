import React from 'react';
import {Phone, SCREEN_W, StatusBar} from '../shared/Phone';
import {clamp, lerp, pop, tween} from '../shared/motion';
import {beat} from './timing';

export const G = {green: '#16a34a', wa: '#1fa855', waDark: '#128c5e', out: '#dcf8c6', blue: '#2563eb', side: '#1f2937', text: '#111827', muted: '#6b7280', line: '#e5e7eb', canvas: '#f4f5f7'};
const abs = (s: React.CSSProperties): React.CSSProperties => ({position: 'absolute', ...s});
const F = 'Inter';
type CP = {t: number; d: number; preview: boolean};

// ---------------- illustrations ----------------
/** EMMA — first-time buyer, early 30s, brown hair in a ponytail, light green sweater. */
export const Emma: React.FC<{size?: number}> = ({size = 140}) => (
  <div style={{width: size, height: size, borderRadius: size, overflow: 'hidden', boxShadow: '0 6px 18px rgba(17,24,39,.15)', flex: '0 0 auto'}}>
    <svg viewBox="0 0 200 200" width={size} height={size} style={{display: 'block'}}>
      <defs><linearGradient id="ebg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fde7d4" /><stop offset="1" stopColor="#f9c9a8" /></linearGradient></defs>
      <rect width={200} height={200} fill="url(#ebg)" />
      <ellipse cx={150} cy={74} rx={26} ry={44} fill="#7a4a2c" transform="rotate(24 150 74)" />
      <circle cx={136} cy={56} r={9} fill="#16a34a" />
      <path d="M86 122 L114 122 L118 150 L82 150 Z" fill="#e6a684" />
      <path d="M22 200 C24 160 56 142 100 140 C144 142 176 160 178 200 Z" fill="#a7e3b6" />
      <path d="M70 150 Q100 170 130 150" stroke="#86d39c" strokeWidth={10} fill="none" />
      <ellipse cx={100} cy={92} rx={40} ry={45} fill="#f4c2a1" />
      <path d="M58 92 C54 52 82 40 104 40 C128 42 146 58 142 88 C130 64 112 58 94 60 C80 62 66 72 58 92 Z" fill="#7a4a2c" />
      <circle cx={84} cy={96} r={4.5} fill="#2a1f1a" /><circle cx={116} cy={96} r={4.5} fill="#2a1f1a" />
      <path d="M77 84 Q84 80 91 84 M109 84 Q116 80 123 84" stroke="#5a3520" strokeWidth={3} fill="none" strokeLinecap="round" />
      <ellipse cx={74} cy={110} rx={8} ry={5} fill="rgba(255,120,120,.28)" /><ellipse cx={126} cy={110} rx={8} ry={5} fill="rgba(255,120,120,.28)" />
      <path d="M90 116 Q100 124 110 116" stroke="#b5485a" strokeWidth={3.5} fill="none" strokeLinecap="round" />
    </svg>
  </div>
);
const HOUSE = [{wall: '#fff7ed', roof: '#64748b', door: '#b45309'}, {wall: '#f0f9ff', roof: '#334155', door: '#2563eb'}, {wall: '#fefce8', roof: '#9a3412', door: '#166534'}, {wall: '#f5f3ff', roof: '#475569', door: '#be185d'}];
export const House: React.FC<{v?: number; w: number; h: number; lake?: boolean; sunset?: boolean}> = ({v = 0, w, h, lake, sunset}) => {
  const c = HOUSE[v % HOUSE.length];
  return (
    <svg viewBox="0 0 300 180" width={w} height={h} preserveAspectRatio="xMidYMid slice" style={{display: 'block'}}>
      <defs><linearGradient id={`sk${v}${sunset ? 's' : ''}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sunset ? '#fdba74' : '#bfdbfe'} /><stop offset="1" stopColor={sunset ? '#fde68a' : '#eff6ff'} /></linearGradient></defs>
      <rect width={300} height={180} fill={`url(#sk${v}${sunset ? 's' : ''})`} />
      <circle cx={238} cy={42} r={20} fill={sunset ? '#fff7ed' : '#fef9c3'} />
      <path d="M0 120 Q80 100 160 118 T300 112 V180 H0 Z" fill="#86efac" />
      {lake && <path d="M0 150 Q70 136 150 148 T300 142 V180 H0 Z" fill="#60a5fa" />}
      {lake && <path d="M30 160 h40 M150 156 h50 M230 162 h30" stroke="#dbeafe" strokeWidth={3} strokeLinecap="round" />}
      <ellipse cx={52} cy={104} rx={22} ry={28} fill="#22c55e" /><rect x={49} y={118} width={6} height={16} fill="#78350f" />
      <ellipse cx={262} cy={108} rx={18} ry={24} fill="#16a34a" /><rect x={259} y={120} width={6} height={14} fill="#78350f" />
      <rect x={100} y={78} width={110} height={56} fill={c.wall} stroke="#e2e8f0" strokeWidth={2} />
      <path d="M90 82 L155 40 L220 82 Z" fill={c.roof} />
      <rect x={146} y={100} width={18} height={34} rx={2} fill={c.door} />
      <rect x={112} y={92} width={22} height={18} rx={2} fill="#bae6fd" stroke="#fff" strokeWidth={3} />
      <rect x={176} y={92} width={22} height={18} rx={2} fill="#bae6fd" stroke="#fff" strokeWidth={3} />
    </svg>
  );
};
export const ChatIcon: React.FC<{size?: number}> = ({size = 60}) => (
  <svg viewBox="0 0 48 48" width={size} height={size} style={{display: 'block'}}>
    <circle cx={24} cy={23} r={19} fill={G.wa} /><path d="M9 41 l3-9 a19 19 0 0 0 7 7 z" fill={G.wa} />
    <path d="M17 15 c-2 2-2 6 1 10 c3 4 7 7 11 8 c3 1 5-1 5-3 l-4-2 -2 2 c-3-1-6-4-7-7 l2-2 -2-4 z" fill="#fff" />
  </svg>
);
const Ic: React.FC<{d: string; size?: number; color?: string; fill?: string; stroke?: number}> = ({d, size = 22, color = '#fff', fill = 'none', stroke = 2}) => (
  <svg viewBox="0 0 24 24" width={size} height={size} style={{display: 'block'}}><path d={d} fill={fill} stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const I = {
  heart: 'M12 20 S3 14 3 8.5 A4.5 4.5 0 0 1 12 6 a4.5 4.5 0 0 1 9 2.5 C21 14 12 20 12 20 z', check: 'M5 12.5 l4.5 4.5 L19 7.5', pin: 'M12 21 s-7-6.5-7-12 a7 7 0 0 1 14 0 c0 5.5-7 12-7 12 z',
  home: 'M3 11 L12 4 l9 7 M6 10 v10 h12 V10', users: 'M8 11 a3 3 0 1 0 0.01 0 M2 20 c0-3 3-5 6-5 s6 2 6 5 M16 11 a3 3 0 1 0 0.01 0 M16 15 c3 0 6 2 6 5', chat: 'M4 5 h16 v11 H9 l-5 4 z', cal: 'M4 6 h16 v14 H4 z M4 10 h16 M8 3 v5 M16 3 v5', chart: 'M4 20 V10 M10 20 V4 M16 20 V13 M22 20 H2', send: 'M4 12 L20 4 L14 20 L11 13 Z', bell: 'M6 16 V11 a6 6 0 0 1 12 0 v5 l2 2 H4 z M10 20 a2 2 0 0 0 4 0',
};

// ---------------- chat app (generic, WhatsApp-like palette) ----------------
const ChatApp: React.FC<{children: React.ReactNode; time?: string; footer?: React.ReactNode}> = ({children, time = '9:41', footer}) => (
  <div style={abs({inset: 0, background: '#eef3ef'})}>
    <div style={abs({inset: 0, opacity: 0.35, backgroundImage: 'radial-gradient(#cfe3d6 1.2px, transparent 1.2px)', backgroundSize: '18px 18px'})} />
    <div style={abs({left: 0, top: 0, width: SCREEN_W, height: 120, background: G.waDark, color: '#fff'})}>
      <StatusBar time={time} dark />
      <div style={abs({left: 16, top: 62, display: 'flex', alignItems: 'center', gap: 12, fontFamily: F})}>
        <div style={{fontSize: 22}}>‹</div>
        <div style={{width: 42, height: 42, borderRadius: 42, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ic d={I.home} size={24} color={G.waDark} stroke={2.4} /></div>
        <div><div style={{fontSize: 18, fontWeight: 700}}>Lakeside Homes</div><div style={{fontSize: 13, opacity: 0.85}}>online</div></div>
      </div>
    </div>
    <div style={abs({left: 0, right: 0, top: 120, bottom: 70, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 10, padding: '14px 14px', boxSizing: 'border-box'})}>{children}</div>
    <div style={abs({left: 10, right: 10, bottom: 14, height: 46, display: 'flex', gap: 8, alignItems: 'center'})}>
      <div style={{flex: 1, height: 46, borderRadius: 23, background: '#fff', fontFamily: F, fontSize: 15, color: '#94a3b8', display: 'flex', alignItems: 'center', paddingLeft: 16}}>Message</div>
      <div style={{width: 46, height: 46, borderRadius: 46, background: G.wa, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ic d={I.send} size={22} fill="#fff" color="#fff" /></div>
    </div>
    {footer}
  </div>
);
const Msg: React.FC<{me?: boolean; k?: number; children: React.ReactNode; time?: string}> = ({me, k = 1, children, time = '9:41'}) => {
  if (k <= 0) return null;
  return (
    <div style={{alignSelf: me ? 'flex-end' : 'flex-start', maxWidth: 290, padding: '9px 12px 6px', borderRadius: 14, borderTopRightRadius: me ? 4 : 14, borderTopLeftRadius: me ? 14 : 4, background: me ? G.out : '#fff', fontFamily: F, fontSize: 16.5, lineHeight: 1.32, color: G.text, boxShadow: '0 1px 1px rgba(0,0,0,.08)', transform: `scale(${0.7 + 0.3 * Math.min(1, k)})`, transformOrigin: me ? '100% 0' : '0 0', opacity: clamp(k * 2)}}>
      {children}<div style={{fontSize: 11, color: '#8a9a90', textAlign: 'right', marginTop: 2}}>{time}{me ? ' ✓✓' : ''}</div>
    </div>
  );
};
const Typing: React.FC<{t: number}> = ({t}) => (
  <div style={{alignSelf: 'flex-start', padding: '12px 16px', borderRadius: 14, background: '#fff', display: 'flex', gap: 6}}>{[0, 1, 2].map((i) => <div key={i} style={{width: 8, height: 8, borderRadius: 8, background: '#94a3b8', opacity: 0.4 + 0.6 * Math.abs(Math.sin(t / 6 + i))}} />)}</div>
);
const PhoneIn: React.FC<{x?: number; children: React.ReactNode; w?: number}> = ({x = 300, children, w = 360}) => <Phone x={x} y={380} w={w}>{children}</Phone>;
const Ripple: React.FC<{t: number; at: number; x: number; y: number; color?: string}> = ({t, at, x, y, color = 'rgba(255,255,255,.7)'}) => {
  const k = tween(t, at, at + 14); if (k <= 0 || k >= 1) return null;
  return <div style={abs({left: x - 90 * k, top: y - 90 * k, width: 180 * k, height: 180 * k, borderRadius: 400, border: `4px solid ${color}`, opacity: 1 - k, pointerEvents: 'none'})} />;
};

// ---------------- 9 card contents (each 600 x 760) ----------------
export const BuyerCard: React.FC<CP> = ({t, preview}) => {
  const a = preview ? 1 : pop(t, 6), b = preview ? 1 : pop(t, 20);
  return (
    <div style={abs({inset: 0, padding: 34, fontFamily: F})}>
      <div style={{display: 'flex', alignItems: 'center', gap: 10, fontSize: 22, fontWeight: 700, color: G.green}}><span style={{width: 12, height: 12, borderRadius: 12, background: G.green}} />New buyer</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 24, transform: `scale(${a})`, transformOrigin: '0 50%', opacity: clamp(a * 2)}}>
        <Emma size={150} />
        <div><div style={{fontSize: 54, fontWeight: 800, color: G.text, letterSpacing: -1}}>Emma</div><div style={{fontSize: 22, color: G.muted, marginTop: 4}}>First-time buyer · 32</div></div>
      </div>
      <div style={{marginTop: 34, borderRadius: 18, overflow: 'hidden', border: `1px solid ${G.line}`, transform: `translateY(${(1 - b) * 40}px)`, opacity: clamp(b * 2)}}>
        <House v={0} w={532} h={300} lake />
        <div style={{padding: '18px 22px', background: '#fff'}}><div style={{fontSize: 30, fontWeight: 800, color: G.text}}>A 3-bed home near the lake</div><div style={{fontSize: 22, color: G.muted, marginTop: 6}}>Budget up to $520,000</div></div>
      </div>
    </div>
  );
};
export const AdCard: React.FC<CP & {tap: number}> = ({t, preview, tap}) => {
  const pulse = 1 + 0.04 * Math.sin(t / 5);
  return (
    <div style={abs({inset: 0})}>
      <PhoneIn>
        <div style={abs({inset: 0, background: '#fff'})}>
          <StatusBar />
          <div style={abs({left: 14, top: 58, display: 'flex', alignItems: 'center', gap: 10, fontFamily: F})}>
            <div style={{width: 40, height: 40, borderRadius: 40, background: `linear-gradient(135deg, ${G.wa}, #0ea5e9)`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ic d={I.home} size={22} /></div>
            <div><div style={{fontSize: 15, fontWeight: 700, color: G.text}}>lakeside.homes</div><div style={{fontSize: 12, color: G.muted}}>Sponsored</div></div>
          </div>
          <div style={abs({left: 0, top: 112, width: SCREEN_W, height: 420, overflow: 'hidden'})}>
            <House v={2} w={SCREEN_W} h={420} lake sunset />
            <div style={abs({left: 18, top: 22, right: 18, fontFamily: F, fontWeight: 800, fontSize: 34, lineHeight: 1.1, color: '#fff', textShadow: '0 2px 12px rgba(0,0,0,.35)'})}>3 homes in your price range</div>
            {[0, 1, 2].map((i) => <div key={i} style={abs({left: 18 + i * 120, bottom: 16, width: 108, height: 70, borderRadius: 10, overflow: 'hidden', border: '3px solid #fff'})}><House v={i + 1} w={108} h={70} /></div>)}
          </div>
          <div style={abs({left: 14, right: 14, top: 548, height: 56, borderRadius: 12, background: G.wa, color: '#fff', fontFamily: F, fontWeight: 700, fontSize: 17, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, transform: `scale(${preview ? 1 : pulse * (1 - 0.06 * clamp(1 - Math.abs(t - tap) / 4))})`, boxShadow: '0 6px 18px rgba(31,168,85,.35)', overflow: 'hidden'})}>
            <Ic d={I.chat} size={22} /> Send WhatsApp message ›
          </div>
          <Ripple t={t} at={tap} x={195} y={576} color="rgba(31,168,85,.9)" />
          <div style={abs({left: 16, top: 624, display: 'flex', gap: 18})}>{[I.heart, I.chat, I.send].map((d, i) => <Ic key={i} d={d} size={26} color={G.text} />)}</div>
          <div style={abs({left: 16, top: 668, right: 16, fontFamily: F, fontSize: 14, color: G.text})}><b>lakeside.homes</b> New listings near the lake this week 🏡</div>
        </div>
      </PhoneIn>
    </div>
  );
};
export const ChatCard: React.FC<CP> = ({t, preview}) => (
  <div style={abs({inset: 0})}>
    <PhoneIn>
      <ChatApp>
        <div style={{alignSelf: 'center', fontFamily: F, fontSize: 12, padding: '4px 10px', borderRadius: 8, background: '#e2efe6', color: '#4b6357'}}>TODAY</div>
        <Msg me k={preview ? 1 : pop(t, 10)}>Hi! I saw your ad about the 3 homes 🏡</Msg>
        {!preview && t > 18 && t < 30 && <Typing t={t} />}
        <Msg k={preview ? 1 : pop(t, 30)}>Hi Emma! 👋 Happy to help. Can I ask you 3 quick questions?</Msg>
      </ChatApp>
    </PhoneIn>
  </div>
);
const Q = [{q: 'Where do you want to live?', o: ['Lakeview', 'Old Town', 'Hillside'], pick: 0, key: 'live'}, {q: 'What can you spend?', o: ['Up to $400K', 'Up to $520K', '$600K+'], pick: 1, key: 'spend'}, {q: 'When do you want to move?', o: ['1 to 3 months', '3 to 6 months', 'Later'], pick: 0, key: 'move'}];
export const FormCard: React.FC<CP & {submit: number}> = ({t, d, preview, submit}) => {
  const sheet = preview ? 1 : tween(t, 6, 22);
  const picks = Q.map((x, i) => (preview ? 1 : clamp((t - (beat(5, x.key, Math.round(d * (0.4 + i * 0.18))) + 6)) / 6)));
  const sub = !preview && t >= submit;
  return (
    <div style={abs({inset: 0})}>
      <PhoneIn>
        <ChatApp footer={
          <div style={abs({left: 0, right: 0, bottom: 0, height: 600, transform: `translateY(${(1 - sheet) * 620}px)`, background: '#fff', borderRadius: '24px 24px 0 0', boxShadow: '0 -10px 30px rgba(0,0,0,.15)', padding: '16px 18px', boxSizing: 'border-box', fontFamily: F})}>
            <div style={{width: 40, height: 5, borderRadius: 3, background: '#d1d5db', margin: '0 auto 12px'}} />
            <div style={{fontSize: 20, fontWeight: 800, color: G.text}}>Three quick questions</div>
            {Q.map((x, i) => (
              <div key={i} style={{marginTop: 14}}>
                <div style={{fontSize: 15, fontWeight: 700, color: G.text}}>{i + 1}. {x.q}</div>
                <div style={{display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap'}}>
                  {x.o.map((o, j) => { const on = j === x.pick && picks[i] > 0; return <div key={o} style={{padding: '7px 11px', borderRadius: 20, fontSize: 13.5, fontWeight: 600, border: `1.5px solid ${on ? G.green : '#d1d5db'}`, background: on ? '#dcfce7' : '#fff', color: on ? '#166534' : '#374151', transform: on ? `scale(${1 + 0.12 * Math.sin(Math.PI * Math.min(1, picks[i]))})` : undefined}}>{on ? '✓ ' : ''}{o}</div>; })}
                </div>
              </div>
            ))}
            <div style={{position: 'relative', overflow: 'hidden', marginTop: 20, height: 52, borderRadius: 14, background: sub ? '#15803d' : G.green, color: '#fff', fontSize: 17, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.05 * clamp(1 - Math.abs(t - submit) / 4)})`}}>{sub ? '✓ Sent' : 'Submit'}</div>
          </div>
        }>
          <Msg k={1}>Hi Emma! 👋 Happy to help. Can I ask you 3 quick questions?</Msg>
        </ChatApp>
      </PhoneIn>
      {!preview && <Ripple t={t} at={submit} x={300} y={672} color="rgba(22,163,74,.8)" />}
    </div>
  );
};
const HOMES = [{p: '$489,000', a: '14 Willow Ln', v: 1}, {p: '$515,000', a: '8 Lake View Dr', v: 0}, {p: '$472,000', a: '22 Birch Ct', v: 2}];
export const HomesCard: React.FC<CP & {heart: number}> = ({t, preview, heart}) => {
  const hk = preview ? 1 : t >= heart ? pop(t, heart, 30, 9, 220) : 0;
  const note = preview ? 1 : pop(t, heart + 10);
  return (
    <div style={abs({inset: 0})}>
      <PhoneIn x={232} w={340}>
        <ChatApp>
          <Msg k={preview ? 1 : pop(t, 6)}>These 3 homes fit, Emma 👇</Msg>
          {HOMES.map((h, i) => {
            const k = preview ? 1 : pop(t, 12 + i * 6);
            return (
              <div key={h.a} style={{alignSelf: 'flex-start', width: 300, borderRadius: 14, background: '#fff', display: 'flex', gap: 10, padding: 8, boxSizing: 'border-box', fontFamily: F, boxShadow: '0 1px 2px rgba(0,0,0,.08)', transform: `translateX(${(1 - k) * -260}px)`, opacity: clamp(k * 2), position: 'relative', border: i === 1 && hk > 0.5 ? `2px solid ${G.green}` : '2px solid transparent'}}>
                <div style={{width: 86, height: 66, borderRadius: 10, overflow: 'hidden'}}><House v={h.v} w={86} h={66} lake={i === 1} /></div>
                <div><div style={{fontSize: 18, fontWeight: 800, color: G.text}}>{h.p}</div><div style={{fontSize: 13.5, color: G.muted}}>{h.a}</div><div style={{fontSize: 13, color: G.waDark, fontWeight: 700, marginTop: 2}}>View home</div></div>
                <div style={abs({right: 8, top: 8, transform: i === 1 ? `scale(${1 + 0.6 * Math.sin(Math.PI * Math.min(1, hk)) * 0.6})` : undefined})}><Ic d={I.heart} size={24} color={i === 1 && hk > 0 ? '#ef4444' : '#cbd5e1'} fill={i === 1 && hk > 0 ? '#ef4444' : 'none'} /></div>
              </div>
            );
          })}
        </ChatApp>
      </PhoneIn>
      <div style={abs({left: 410, top: 300, width: 172, padding: 14, borderRadius: 16, background: '#fff', boxShadow: '0 10px 30px rgba(17,24,39,.14)', border: `1.5px solid ${G.green}`, fontFamily: F, transform: `scale(${note})`, opacity: clamp(note * 2), transformOrigin: '0 50%'})}>
        <div style={{width: 144, height: 80, borderRadius: 10, overflow: 'hidden'}}><House v={0} w={144} h={80} lake /></div>
        <div style={{fontSize: 15, color: G.muted, marginTop: 8, fontWeight: 600}}>Her pick</div>
        <div style={{fontSize: 17, fontWeight: 800, color: G.text, marginTop: 2}}>8 Lake View Dr <span style={{color: G.green}}>✓</span></div>
      </div>
    </div>
  );
};
// generic CRM chrome
const Sidebar: React.FC<{active: number}> = ({active}) => (
  <div style={abs({left: 0, top: 0, bottom: 0, width: 64, background: G.side, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, paddingTop: 20})}>
    <div style={{width: 34, height: 34, borderRadius: 10, background: G.blue, color: '#fff', fontFamily: F, fontWeight: 900, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>L</div>
    {[I.home, I.users, I.chat, I.cal, I.chart].map((d, i) => <div key={i} style={{width: 40, height: 40, borderRadius: 10, background: i === active ? 'rgba(37,99,235,.35)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ic d={d} size={22} color={i === active ? '#fff' : '#9ca3af'} /></div>)}
  </div>
);
const Chip: React.FC<{k?: number; children: React.ReactNode}> = ({k = 1, children}) => (
  <div style={{display: 'flex', justifyContent: 'space-between', gap: 8, padding: '7px 10px', borderRadius: 9, background: '#f1f5f9', fontSize: 14, color: '#334155', opacity: clamp(k * 2), transform: `translateX(${(1 - Math.min(1, k)) * 20}px)`}}>{children}</div>
);
export const CrmCard: React.FC<CP> = ({t, preview}) => {
  const drop = preview ? 1 : pop(t, 8, 30, 11, 120);
  const chips = [['Area', 'Lakeview'], ['Budget', '$520K'], ['Move', '1-3 months'], ['Pick', '8 Lake View Dr']];
  return (
    <div style={abs({inset: 0, overflow: 'hidden', borderRadius: 16, fontFamily: F})}>
      <Sidebar active={1} />
      <div style={abs({left: 64, right: 0, top: 0, bottom: 0, background: '#f8fafc'})}>
        <div style={abs({left: 22, top: 22, fontSize: 24, fontWeight: 800, color: G.text})}>Pipeline</div>
        <div style={abs({left: 22, top: 58, fontSize: 15, color: G.muted})}>Home buyers · this week</div>
        <div style={abs({right: 20, top: 24, padding: '8px 14px', borderRadius: 10, background: G.blue, color: '#fff', fontSize: 14, fontWeight: 700})}>+ Buyer</div>
        {['New buyer', 'Viewing booked'].map((c, i) => (
          <div key={c} style={abs({left: 18 + i * 262, top: 100, width: 250, bottom: 18, borderRadius: 14, background: '#eef2f7'})}>
            <div style={{padding: '12px 14px', fontSize: 16, fontWeight: 800, color: G.text, display: 'flex', justifyContent: 'space-between'}}>{c}<span style={{color: G.muted, fontWeight: 600}}>{i ? 2 : 1}</span></div>
          </div>
        ))}
        <div style={abs({left: 26, top: lerp(-200, 150, Math.min(1, drop)), width: 234, padding: 12, borderRadius: 14, background: '#fff', border: `2px solid ${G.blue}`, boxShadow: '0 10px 24px rgba(37,99,235,.2)', boxSizing: 'border-box'})}>
          <div style={{display: 'flex', alignItems: 'center', gap: 10}}><Emma size={40} /><div><div style={{fontSize: 16, fontWeight: 800, color: G.text}}>Emma Clark</div><div style={{fontSize: 12.5, color: G.green, fontWeight: 700}}>● via WhatsApp</div></div></div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 6, marginTop: 10}}>{chips.map(([a, b], i) => <Chip key={a} k={preview ? 1 : tween(t, 20 + i * 6, 28 + i * 6)}><span style={{color: G.muted}}>{a}</span><b>{b}</b></Chip>)}</div>
        </div>
        {[['Liam Ortiz', '$480K'], ['Ava Brooks', '$610K']].map(([n, b], i) => (
          <div key={n} style={abs({left: 288, top: 150 + i * 118, width: 234, padding: 12, borderRadius: 14, background: '#fff', opacity: 0.55, boxSizing: 'border-box'})}>
            <div style={{fontSize: 15, fontWeight: 800, color: G.text}}>{n}</div><div style={{fontSize: 13, color: G.muted, marginTop: 2}}>Budget {b}</div>
            <div style={{fontSize: 12.5, color: G.green, fontWeight: 700, marginTop: 6}}>✓ Viewing booked</div>
          </div>
        ))}
      </div>
    </div>
  );
};
export const AiCard: React.FC<CP & {s9: number}> = ({t, preview, s9}) => {
  const tog = preview ? 1 : tween(t, 6, 12);
  const m1 = preview ? 1 : pop(t, 30), m2 = preview ? 1 : pop(t, beat(8, 'approved', 56) + 6), m3 = preview ? 1 : pop(t, beat(8, 'viewing', 80));
  const tapped = s9 >= 10;
  return (
    <div style={abs({inset: 0, overflow: 'hidden', borderRadius: 16, fontFamily: F})}>
      <Sidebar active={2} />
      <div style={abs({left: 64, right: 0, top: 0, bottom: 0, background: '#f8fafc'})}>
        <div style={abs({left: 0, right: 0, top: 0, height: 84, background: '#fff', borderBottom: `1px solid ${G.line}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 18px', boxSizing: 'border-box'})}>
          <Emma size={46} /><div style={{flex: 1}}><div style={{fontSize: 18, fontWeight: 800, color: G.text}}>Emma Clark</div><div style={{fontSize: 13, color: G.muted}}>WhatsApp conversation</div></div>
          <div style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 700, color: tog > 0.5 ? G.blue : G.muted}}>Auto-reply
            <div style={{width: 50, height: 28, borderRadius: 28, background: tog > 0.5 ? G.blue : '#cbd5e1', position: 'relative'}}><div style={abs({left: lerp(3, 25, tog), top: 3, width: 22, height: 22, borderRadius: 22, background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,.3)'})} /></div>
          </div>
        </div>
        <div style={abs({left: 18, right: 18, top: 100, bottom: 80, display: 'flex', flexDirection: 'column', gap: 12, justifyContent: 'flex-start'})}>
          {!preview && t > 14 && t < 30 && <div style={{alignSelf: 'flex-end', padding: '12px 16px', borderRadius: 14, background: '#dbeafe', display: 'flex', gap: 6}}>{[0, 1, 2].map((i) => <div key={i} style={{width: 8, height: 8, borderRadius: 8, background: G.blue, opacity: 0.3 + 0.7 * Math.abs(Math.sin(t / 6 + i))}} />)}</div>}
          {[{k: m1, me: true, tx: 'Hi Emma! Is your mortgage pre-approved?'}, {k: m2, me: false, tx: 'Yes, it is 🙂'}, {k: m3, me: true, tx: 'Great! Which time suits you?'}].map((m, i) => m.k > 0 && (
            <div key={i} style={{alignSelf: m.me ? 'flex-end' : 'flex-start', maxWidth: 360, padding: '11px 15px', borderRadius: 16, background: m.me ? G.blue : '#fff', color: m.me ? '#fff' : G.text, fontSize: 17, lineHeight: 1.3, border: m.me ? 'none' : `1px solid ${G.line}`, transform: `scale(${0.7 + 0.3 * Math.min(1, m.k)})`, transformOrigin: m.me ? '100% 0' : '0 0', opacity: clamp(m.k * 2)}}>
              {m.me && <div style={{fontSize: 11.5, opacity: 0.8, fontWeight: 700, marginBottom: 2}}>AI reply</div>}{m.tx}
            </div>
          ))}
          {m3 > 0 && (
            <div style={{alignSelf: 'flex-end', display: 'flex', gap: 10, opacity: clamp(m3 * 2)}}>
              {['Thu 10:00', 'Thu 3:00'].map((x, i) => { const on = i === 0 && tapped; return <div key={x} style={{position: 'relative', padding: '11px 18px', borderRadius: 12, fontSize: 16, fontWeight: 800, background: on ? G.blue : '#fff', color: on ? '#fff' : G.blue, border: `2px solid ${G.blue}`, transform: i === 0 ? `scale(${1 - 0.06 * clamp(1 - Math.abs(s9 - 10) / 4)})` : undefined}}>{on ? '✓ ' : ''}{x}</div>; })}
            </div>
          )}
        </div>
        <div style={abs({left: 18, right: 18, bottom: 18, height: 48, borderRadius: 12, background: '#fff', border: `1px solid ${G.line}`, fontSize: 15, color: '#94a3b8', display: 'flex', alignItems: 'center', paddingLeft: 14})}>Type a message…</div>
        {s9 > 0 && <Ripple t={s9} at={10} x={400} y={430} color="rgba(37,99,235,.8)" />}
      </div>
    </div>
  );
};
export const CalendarCard: React.FC<CP & {land: number}> = ({t, preview, land}) => {
  const b = preview ? 1 : t >= land ? pop(t, land, 30, 9, 140) : 0;
  const days = ['Tue 12', 'Wed 13', 'Thu 14', 'Fri 15'], hrs = ['9 AM', '10 AM', '11 AM', '12 PM', '1 PM'];
  const colW = 118, rowH = 110, top = 150, left = 70;
  return (
    <div style={abs({inset: 0, overflow: 'hidden', borderRadius: 16, fontFamily: F})}>
      <Sidebar active={3} />
      <div style={abs({left: 64, right: 0, top: 0, bottom: 0, background: '#fff'})}>
        <div style={abs({left: 22, top: 22, fontSize: 24, fontWeight: 800, color: G.text})}>Calendar</div>
        <div style={abs({left: 22, top: 58, fontSize: 15, color: G.muted})}>Viewings · this week</div>
        {days.map((dd, i) => <div key={dd} style={abs({left: left + i * colW, top: 100, width: colW, textAlign: 'center', fontSize: 15, fontWeight: 700, color: i === 2 ? G.blue : G.muted})}>{dd}</div>)}
        {hrs.map((h, j) => <React.Fragment key={h}><div style={abs({left: 10, top: top + j * rowH - 8, fontSize: 13, color: '#9ca3af'})}>{h}</div><div style={abs({left: left, right: 10, top: top + j * rowH, height: 1, background: G.line})} /></React.Fragment>)}
        {[[0, 0.2, 1], [1, 2, 1.2], [3, 1, 1], [3, 3.2, 1]].map(([dd, h, l], i) => <div key={i} style={abs({left: left + dd * colW + 4, top: top + h * rowH + 4, width: colW - 8, height: l * rowH - 8, borderRadius: 10, background: '#f1f5f9', border: `1px solid ${G.line}`, fontSize: 12.5, color: G.muted, padding: 8, boxSizing: 'border-box'})}>Viewing</div>)}
        {b > 0 && (
          <div style={abs({left: left + 2 * colW + 4, top: lerp(-160, top + rowH + 4, Math.min(1.04, b)), width: colW - 8, height: rowH * 1.3, borderRadius: 12, background: G.blue, color: '#fff', padding: 9, boxSizing: 'border-box', fontSize: 13.5, fontWeight: 700, lineHeight: 1.25, boxShadow: '0 10px 24px rgba(37,99,235,.35)'})}>
            10:00<br />Viewing · Emma<br /><span style={{fontWeight: 500, opacity: 0.9}}>8 Lake View Dr</span>
            <div style={abs({right: -10, top: -10, width: 30, height: 30, borderRadius: 30, background: G.green, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${preview ? 1 : pop(t, land + 10)})`, boxShadow: '0 4px 10px rgba(22,163,74,.4)'})}><Ic d={I.check} size={20} stroke={3} /></div>
          </div>
        )}
      </div>
    </div>
  );
};
export const ReminderCard: React.FC<CP> = ({t, preview}) => {
  const m = preview ? 1 : pop(t, 10), map = preview ? 1 : pop(t, 22), r = preview ? 1 : pop(t, Math.round(t > 0 ? 70 : 70));
  return (
    <div style={abs({inset: 0})}>
      <PhoneIn x={250} w={350}>
        <ChatApp time="7:00 PM">
          <div style={{alignSelf: 'center', fontFamily: F, fontSize: 12, padding: '4px 10px', borderRadius: 8, background: '#e2efe6', color: '#4b6357'}}>WEDNESDAY</div>
          <Msg k={m} time="7:00 PM">Hi Emma! See you tomorrow at 10 at 8 Lake View Dr 🏡</Msg>
          <div style={{alignSelf: 'flex-start', width: 270, borderRadius: 14, overflow: 'hidden', background: '#fff', transform: `scale(${map})`, transformOrigin: '0 0', opacity: clamp(map * 2)}}>
            <div style={{position: 'relative', height: 130, background: '#e5edf5'}}>
              <svg width={270} height={130} style={{position: 'absolute'}}><path d="M0 90 L270 60 M80 0 L110 130 M200 0 L180 130" stroke="#fff" strokeWidth={14} /><path d="M0 120 Q90 104 270 118" stroke="#93c5fd" strokeWidth={18} fill="none" /></svg>
              <div style={abs({left: 118, top: 26})}><Ic d={I.pin} size={42} color="#fff" fill="#ef4444" stroke={1.5} /></div>
            </div>
            <div style={{padding: '8px 12px', fontFamily: F, fontSize: 14, fontWeight: 700, color: G.text}}>8 Lake View Dr · Thu 10:00</div>
          </div>
          <Msg me k={r} time="7:02 PM">See you there! 😊</Msg>
        </ChatApp>
      </PhoneIn>
      <div style={abs({left: 440, top: 260, width: 150, padding: 14, borderRadius: 16, background: '#fff', boxShadow: '0 10px 30px rgba(17,24,39,.14)', fontFamily: F, textAlign: 'center', transform: `scale(${preview ? 1 : pop(t, 30)})`})}>
        <div style={{fontSize: 34}}>🔔</div><div style={{fontSize: 16, fontWeight: 800, color: G.text, marginTop: 4}}>The night before</div>
      </div>
    </div>
  );
};

// ---------------- title + CTA ----------------
export const TitleCard: React.FC<{k: number}> = ({k}) => (
  <div style={{width: '100%', height: '100%', borderRadius: 40, background: '#fff', boxShadow: '0 30px 80px rgba(17,24,39,.12)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: F, opacity: clamp(k * 2), transform: `scale(${0.94 + 0.06 * Math.min(1, k)})`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 30}}><ChatIcon size={130} /><span style={{fontSize: 150, fontWeight: 900, color: G.text, letterSpacing: -5}}>WhatsApp funnel</span></div>
    <div style={{fontSize: 64, color: G.muted, fontWeight: 600, marginTop: 6}}>in six steps</div>
    <div style={{fontSize: 96, fontWeight: 900, color: G.green, letterSpacing: -3, marginTop: 4}}>for real estate agents</div>
  </div>
);
export const CtaCard: React.FC<{t: number; d: number}> = ({t, d}) => {
  const word = 'Comment FUNNEL';
  const start = Math.max(16, beat(12, 'Comment', Math.round(d * 0.35)) - 4);
  const n = Math.max(0, Math.min(word.length, Math.floor((t - start) / 2.2)));
  const typed = word.slice(0, n);
  const send = start + word.length * 2.2 + 10;
  const sent = t > send;
  return (
    <div style={abs({inset: 0, padding: 34, fontFamily: F, display: 'flex', flexDirection: 'column', alignItems: 'center'})}>
      <ChatIcon size={90} />
      <div style={{fontSize: 40, fontWeight: 900, color: G.text, textAlign: 'center', marginTop: 14, letterSpacing: -1, lineHeight: 1.1}}>The WhatsApp Funnel Playbook</div>
      <div style={{marginTop: 14, padding: '7px 16px', borderRadius: 30, background: '#dcfce7', color: '#166534', fontSize: 18, fontWeight: 800}}>FREE · 6 steps · templates</div>
      <div style={{position: 'relative', marginTop: 24, width: 532, height: 270, borderRadius: 18, overflow: 'hidden', border: `1px solid ${G.line}`, background: '#fff'}}>
        <div style={{filter: 'blur(3.5px)', padding: 20}}>
          <div style={{fontSize: 20, fontWeight: 800}}>Step 3 · The short form</div>
          {[300, 420, 360, 460, 240].map((w, i) => <div key={i} style={{marginTop: 12, width: w, height: 12, borderRadius: 6, background: '#e5e7eb'}} />)}
          <div style={{display: 'flex', gap: 10, marginTop: 16}}>{[0, 1, 2].map((i) => <div key={i} style={{width: 150, height: 70, borderRadius: 10, background: i === 1 ? '#dcfce7' : '#f1f5f9'}} />)}</div>
        </div>
      </div>
      <div style={{marginTop: 26, width: 532, height: 72, borderRadius: 36, background: '#fff', border: `2px solid ${n > 0 ? G.green : G.line}`, boxShadow: '0 10px 30px rgba(17,24,39,.1)', display: 'flex', alignItems: 'center', padding: '0 12px 0 26px', boxSizing: 'border-box'}}>
        <div style={{flex: 1, fontSize: 30, fontWeight: 700, color: n ? G.text : '#9ca3af'}}>
          {n === 0 ? 'Add a comment…' : <>{typed.slice(0, 8)}<span style={{color: G.green, fontWeight: 900}}>{typed.slice(8)}</span>{!sent && <span style={{opacity: Math.floor(t / 8) % 2 ? 0 : 1}}>|</span>}</>}
        </div>
        <div style={{width: 52, height: 52, borderRadius: 52, background: sent || n === word.length ? G.green : '#e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.12 * clamp(1 - Math.abs(t - send) / 4)})`}}><Ic d={I.send} size={26} fill="#fff" color="#fff" /></div>
      </div>
      {sent && <div style={{marginTop: 14, fontSize: 20, color: G.green, fontWeight: 800, opacity: tween(t, send + 4, send + 10)}}>✓ Sent — check your DMs</div>}
    </div>
  );
};
export {Ic, I};
