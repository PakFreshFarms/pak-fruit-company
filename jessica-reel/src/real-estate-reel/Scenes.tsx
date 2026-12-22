import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {Phone, SCREEN_H, SCREEN_W, StatusBar} from '../shared/Phone';
import {clamp, easeOut, lerp, pop, tween} from '../shared/motion';
import {Jessica, OtherAgent, Thumb} from './Characters';
import {
  Bubble, Card, ChatBody, ChatHeader, CheckBadge, Counter, DashboardBG, Field, HouseArt, Icon, InquiryCard, ListingCard,
  ScoreMeter, TimerRing, WeekCalendar, WorkflowBoard, statesFor, BOARD_W, BOARD_H, NODES, nodeCenter,
} from './System';
import {C, FONT} from './theme';
import {beat} from './timing';

type SP = {d: number};
const abs = (s: React.CSSProperties): React.CSSProperties => ({position: 'absolute', ...s});

/** Camera: slow push / pan of everything inside, around (ox, oy). */
const Cam: React.FC<{f: number; d: number; s0?: number; s1?: number; x0?: number; x1?: number; y0?: number; y1?: number; ox?: number; oy?: number; children: React.ReactNode}> = ({f, d, s0 = 1, s1 = 1.06, x0 = 0, x1 = 0, y0 = 0, y1 = 0, ox = 540, oy = 860, children}) => {
  const k = tween(f, 0, d);
  return <AbsoluteFill style={{transform: `translate(${lerp(x0, x1, k)}px, ${lerp(y0, y1, k)}px) scale(${lerp(s0, s1, k)})`, transformOrigin: `${ox}px ${oy}px`}}>{children}</AbsoluteFill>;
};
/** Parallax layer: shifts slightly with the scene's progress. */
const Par: React.FC<{f: number; d: number; dx?: number; dy?: number; children: React.ReactNode}> = ({f, d, dx = 0, dy = 0, children}) => {
  const k = tween(f, 0, d);
  return <AbsoluteFill style={{transform: `translate(${dx * k}px, ${dy * k}px)`}}>{children}</AbsoluteFill>;
};

// system scenes: compact workflow board at the top-middle
const TB = {x: (1080 - BOARD_W * 0.72) / 2, y: 290, s: 0.72};
const TopBoard: React.FC<{f: number; active: number; dot?: {seg: number; p: number} | null; loop?: number}> = ({f, active, dot, loop}) => (
  <WorkflowBoard f={f} states={statesFor(active)} dot={dot} x={TB.x} y={TB.y} scale={TB.s} loop={loop} />
);

// =============== STORY WORLD ===============
const Grain: React.FC<{f: number; opacity?: number}> = ({f, opacity = 0.16}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
    <filter id={`gr${f % 3}`}><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 50} /><feColorMatrix type="saturate" values="0" /></filter>
    <rect width={1080} height={1920} filter={`url(#gr${f % 3})`} />
  </svg>
);
const Moonbeam: React.FC<{color?: string; a?: number}> = ({color = 'rgba(110,168,255,', a = 0.18}) => (
  <div style={abs({left: -200, top: 300, width: 900, height: 1700, background: `linear-gradient(160deg, ${color}${a}) 0%, ${color}0) 70%)`, clipPath: 'polygon(30% 0, 55% 0, 100% 100%, 20% 100%)', filter: 'blur(6px)'})} />
);

// Scene 1 — phone lights up on a couch
const BuyerMsg = 'Hi! Is the house on Maple St still available?';
export const S1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const on = tween(f, 10, 26);
  const msg = pop(f, 24);
  const stamp = 0.6 + 0.4 * Math.sin(f / 8);
  return (
    <AbsoluteFill style={{background: C.navy1}}>
      <Cam f={f} d={d} s0={1} s1={1.18} oy={880}>
        {/* couch seat seen from above */}
        <AbsoluteFill style={{background: 'radial-gradient(900px 1100px at 50% 45%, #1b2a4a 0%, #111c33 55%, #0b1220 100%)'}} />
        <div style={abs({left: 40, top: 220, width: 1000, height: 1340, borderRadius: 80, background: 'linear-gradient(160deg,#22355c,#15213d)', boxShadow: 'inset 0 0 120px rgba(0,0,0,.55)'})} />
        <div style={abs({left: 540, top: 240, width: 4, height: 1300, background: 'rgba(0,0,0,.25)'})} />
        {Array.from({length: 18}).map((_, i) => <div key={i} style={abs({left: 60 + (i % 6) * 170, top: 300 + Math.floor(i / 6) * 420, width: 10, height: 10, borderRadius: 10, background: 'rgba(0,0,0,.28)'})} />)}
        <div style={abs({left: 70, top: 250, width: 340, height: 300, borderRadius: 70, background: 'linear-gradient(140deg,#2f4775,#1c2c4f)', transform: 'rotate(-14deg)', boxShadow: '0 30px 60px rgba(0,0,0,.4)'})} />
        <div style={abs({left: 620, top: 1200, width: 520, height: 420, borderRadius: 60, background: 'linear-gradient(200deg,#3a4a6e,#26334f)', transform: 'rotate(18deg)', boxShadow: '0 -20px 60px rgba(0,0,0,.4)'})} />
        <Moonbeam a={0.14} />
        {/* phone glow spill */}
        <div style={abs({left: 540 - 520, top: 880 - 520, width: 1040, height: 1040, borderRadius: 1040, background: `radial-gradient(circle, rgba(150,190,255,${0.35 * on}) 0%, rgba(0,0,0,0) 62%)`})} />
        <Phone x={540} y={880} w={540} rot={-7}>
          <AbsoluteFill style={{background: '#000'}} />
          <AbsoluteFill style={{opacity: on}}>
            <AbsoluteFill style={{background: '#f7f8fa'}} />
            <ChatHeader name="Maple St · Jessica Moore Realty" sub="Usually replies in the morning" time="2:03" />
            <ChatBody>
              <div style={{alignSelf: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: '#b45309', padding: '6px 16px', borderRadius: 20, background: `rgba(251,191,36,${0.18 + 0.12 * stamp})`, boxShadow: `0 0 ${14 + 12 * stamp}px rgba(251,191,36,.55)`}}>2:03 AM</div>
              <Bubble from="buyer" k={msg}>{BuyerMsg}</Bubble>
              <div style={{alignSelf: 'flex-end', fontFamily: FONT, fontSize: 13, color: '#94a3b8', opacity: msg}}>Delivered</div>
            </ChatBody>
          </AbsoluteFill>
        </Phone>
      </Cam>
    </AbsoluteFill>
  );
};

// Bedroom used by scenes 2 (night) and 10 (morning)
const Bedroom: React.FC<{f: number; d: number; mode: 'night' | 'morning'; children?: React.ReactNode; clock: [number, number]}> = ({f, d, mode, children, clock}) => {
  const night = mode === 'night';
  const [hh, mm] = clock;
  const ha = ((hh % 12) + mm / 60) * 30, ma = mm * 6;
  return (
    <>
      <Par f={f} d={d} dx={-18}>
        <AbsoluteFill style={{background: night ? `linear-gradient(180deg, ${C.navy2} 0%, ${C.navy1} 100%)` : 'linear-gradient(180deg,#f6e3cf 0%,#e9c7b2 100%)'}} />
        {/* window */}
        <div style={abs({left: 70, top: 300, width: 380, height: 480, borderRadius: 24, background: night ? '#0a1430' : `linear-gradient(180deg, ${C.sun1} 0%, ${C.sun2} 100%)`, border: `14px solid ${night ? '#1a2747' : '#fff4ea'}`, overflow: 'hidden', boxShadow: night ? '0 0 80px rgba(110,168,255,.25)' : '0 0 140px rgba(253,230,138,.7)'})}>
          {night ? (
            <>
              <div style={abs({left: 220, top: 60, width: 80, height: 80, borderRadius: 80, background: '#e8f0ff', boxShadow: '0 0 60px rgba(110,168,255,.9)'})} />
              {Array.from({length: 24}).map((_, i) => <div key={i} style={abs({left: random(`s${i}`) * 340, top: random(`t${i}`) * 300, width: 3, height: 3, borderRadius: 3, background: '#fff', opacity: 0.3 + 0.5 * random(`o${i}`)})} />)}
            </>
          ) : (
            <div style={abs({left: 120, top: 260, width: 160, height: 160, borderRadius: 160, background: '#fff7d6', boxShadow: '0 0 120px rgba(251,191,36,.9)'})} />
          )}
          <div style={abs({left: 170, top: 0, width: 12, height: 480, background: night ? '#1a2747' : '#fff4ea'})} />
          <div style={abs({left: 0, top: 220, width: 380, height: 12, background: night ? '#1a2747' : '#fff4ea'})} />
        </div>
        {/* wall clock */}
        <div style={abs({left: 820, top: 420, width: 150, height: 150, borderRadius: 150, background: night ? '#1c2a4a' : '#fffaf3', border: `8px solid ${night ? '#2a3c66' : '#e2c4ab'}`, boxShadow: night ? '0 0 30px rgba(110,168,255,.25)' : '0 10px 30px rgba(120,60,40,.2)'})}>
          {Array.from({length: 12}).map((_, i) => <div key={i} style={abs({left: 67, top: 4, width: 4, height: 14, borderRadius: 2, background: night ? '#6ea8ff' : '#b08870', transform: `rotate(${i * 30}deg)`, transformOrigin: '2px 63px'})} />)}
          <div style={abs({left: 65, top: 35, width: 8, height: 36, borderRadius: 4, background: night ? '#e6edf7' : '#5a3a2a', transform: `rotate(${ha}deg)`, transformOrigin: '4px 36px'})} />
          <div style={abs({left: 66, top: 18, width: 6, height: 53, borderRadius: 3, background: night ? '#e6edf7' : '#5a3a2a', transform: `rotate(${ma}deg)`, transformOrigin: '3px 53px'})} />
          <div style={abs({left: 62, top: 62, width: 12, height: 12, borderRadius: 12, background: C.amber})} />
        </div>
      </Par>
      {night ? <Moonbeam a={0.22} /> : <Moonbeam color="rgba(253,200,120," a={0.35} />}
      <Par f={f} d={d} dx={-6}>
        {/* bed */}
        <div style={abs({left: 120, top: 800, width: 760, height: 300, borderRadius: '40px 40px 0 0', background: night ? 'linear-gradient(180deg,#22345c,#18264a)' : 'linear-gradient(180deg,#d9a88c,#c48e74)'})} />
        <div style={abs({left: 80, top: 1020, width: 840, height: 420, borderRadius: 40, background: night ? 'linear-gradient(180deg,#2a3d66,#1c2b4d)' : 'linear-gradient(180deg,#fff7ef,#f1d9c9)', boxShadow: '0 40px 80px rgba(0,0,0,.35)'})} />
        {/* nightstand */}
        <div style={abs({left: 870, top: 1040, width: 210, height: 340, borderRadius: 18, background: night ? 'linear-gradient(180deg,#1e2c4c,#141f38)' : 'linear-gradient(180deg,#e8c1a3,#cfa184)'})} />
        <div style={abs({left: 890, top: 1150, width: 170, height: 8, borderRadius: 4, background: 'rgba(0,0,0,.2)'})} />
        {children}
      </Par>
      <AbsoluteFill style={{background: night ? 'radial-gradient(ellipse at 40% 40%, rgba(0,0,0,0) 40%, rgba(5,8,20,.55) 100%)' : 'radial-gradient(ellipse at 30% 30%, rgba(253,230,138,.18) 0%, rgba(0,0,0,0) 60%)', pointerEvents: 'none'}} />
    </>
  );
};

// Scene 2 — Jessica asleep, phone face down & silent, clock 2:03
export const S2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const breathe = Math.sin(f / 22) * 4;
  return (
    <AbsoluteFill>
      <Cam f={f} d={d} s0={1.02} s1={1.1} ox={520} oy={1000}>
        <Bedroom f={f} d={d} mode="night" clock={[2, 3]}>
          {/* pillow */}
          <div style={abs({left: 150, top: 960, width: 330, height: 150, borderRadius: 70, background: 'linear-gradient(180deg,#dfe6f3,#a9b6cf)', boxShadow: '0 10px 30px rgba(0,0,0,.3)'})} />
          {/* Jessica lying on her side */}
          <div style={abs({left: 160, top: 830, transform: 'rotate(-76deg)', transformOrigin: '200px 280px'})}>
            <Jessica outfit="pajamas" eyes="closed" smile={0.25} width={380} id="js" />
          </div>
          {/* blanket */}
          <div style={abs({left: 330, top: 1030 + breathe, width: 600, height: 330, borderRadius: '120px 40px 40px 160px', background: 'linear-gradient(170deg,#4a6aa8 0%,#2c4378 60%,#1e2f58 100%)', boxShadow: '0 -10px 40px rgba(0,0,0,.35), inset 0 30px 60px rgba(110,168,255,.18)'})} />
          <div style={abs({left: 420, top: 1120 + breathe, width: 420, height: 6, borderRadius: 3, background: 'rgba(255,255,255,.08)', transform: 'rotate(-6deg)'})} />
          {/* phone face down + silent icon */}
          <div style={abs({left: 905, top: 1000, width: 120, height: 46, borderRadius: 12, background: 'linear-gradient(180deg,#2b3342,#11151c)', transform: 'rotate(-6deg)', boxShadow: '0 6px 14px rgba(0,0,0,.5)'})} />
          <div style={abs({left: 930, top: 900 + Math.sin(f / 15) * 4, width: 74, height: 74, borderRadius: 74, background: 'rgba(17,28,51,.9)', border: `2px solid ${C.moon}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 24px rgba(110,168,255,.5)', opacity: tween(f, 12, 22)})}>
            <Icon name="moonSilent" size={40} color={C.moon} stroke={2.4} />
          </div>
          {/* zzz */}
          {[0, 1, 2].map((i) => {
            const ph = ((f / 40 + i / 3) % 1);
            return <div key={i} style={abs({left: 300 + ph * 80, top: 860 - ph * 160, fontFamily: FONT, fontWeight: 800, fontSize: 30 + i * 6, color: C.moon, opacity: Math.sin(ph * Math.PI) * 0.8})}>z</div>;
          })}
        </Bedroom>
      </Cam>
    </AbsoluteFill>
  );
};

// Scene 3 — grey flashback: unread, time-lapse, buyer goes to another agent
const AgentAvatar = () => (
  <div style={{width: 50, height: 50, overflow: 'hidden', position: 'relative'}}>
    <OtherAgent width={110} style={{position: 'absolute', left: -30, top: -26}} />
  </div>
);
export const S3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const sw = beat(3, 'by morning', Math.round(d * 0.45));
  const lapse = tween(f, sw - 20, sw + 25);
  const switched = f > sw + 30;
  const mins = Math.floor(lerp(2 * 60 + 3, 8 * 60 + 41, lapse));
  const time = `${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, '0')}`;
  const lbl = tween(f, 4, 14) * (1 - tween(f, 34, 46));
  return (
    <AbsoluteFill style={{filter: 'grayscale(1) contrast(1.05) brightness(.92)'}}>
      <Cam f={f} d={d} s0={1.0} s1={1.06}>
        <AbsoluteFill style={{background: `linear-gradient(180deg, ${lerp(0, 1, lapse) > 0.5 ? '#9aa3b0' : '#1c2433'} 0%, #0e131c 100%)`}} />
        <AbsoluteFill style={{background: 'linear-gradient(180deg,#c9ccd2,#6b7280)', opacity: lapse * 0.6}} />
        {/* time-lapse clock */}
        <div style={abs({left: 660, top: 1370, display: 'flex', alignItems: 'center', gap: 14, fontFamily: FONT, fontWeight: 800, fontSize: 44, color: '#e5e7eb', opacity: 0.85})}>
          <svg width={64} height={64} viewBox="0 0 64 64"><circle cx={32} cy={32} r={28} fill="none" stroke="#e5e7eb" strokeWidth={4} /><line x1={32} y1={32} x2={32 + 18 * Math.sin(mins / 60 * Math.PI / 6 * 6)} y2={32 - 18 * Math.cos(mins / 60 * Math.PI / 6 * 6)} stroke="#e5e7eb" strokeWidth={4} strokeLinecap="round" /><line x1={32} y1={32} x2={32 + 24 * Math.sin(mins * Math.PI / 30)} y2={32 - 24 * Math.cos(mins * Math.PI / 30)} stroke="#e5e7eb" strokeWidth={3} strokeLinecap="round" /></svg>
          {time} AM
        </div>
        <Phone x={600} y={880} w={440} rot={3}>
          <AbsoluteFill style={{background: '#f7f8fa'}} />
          {!switched ? (
            <>
              <ChatHeader name="Maple St · Jessica Moore Realty" sub="Away" time={time} />
              <ChatBody>
                <Bubble from="buyer">{BuyerMsg}</Bubble>
                <div style={{alignSelf: 'flex-end', fontFamily: FONT, fontSize: 15, fontWeight: 700, color: '#64748b'}}>Unread</div>
              </ChatBody>
            </>
          ) : (
            <>
              <ChatHeader name="Mark Davis · Realtor" sub="Online" time={time} avatar={<AgentAvatar />} />
              <ChatBody>
                <Bubble from="buyer">{BuyerMsg}</Bubble>
                <Bubble from="agent" k={pop(f, sw + 34)}>Sure! I can show it today. 🙂</Bubble>
              </ChatBody>
            </>
          )}
        </Phone>
        {switched && (
          <div style={abs({left: -20, top: 1010, transform: `translateX(${(1 - pop(f, sw + 30)) * -300}px)`})}>
            <OtherAgent width={330} />
          </div>
        )}
      </Cam>
      {/* Last year label */}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: lbl}}>
        <div style={{padding: '18px 38px', borderRadius: 50, background: 'rgba(15,18,24,.75)', fontFamily: FONT, fontWeight: 700, fontSize: 40, color: '#f3f4f6', letterSpacing: 1, transform: `scale(${0.94 + 0.06 * lbl})`}}>Last year</div>
      </AbsoluteFill>
      <Grain f={f} opacity={0.22} />
    </AbsoluteFill>
  );
};

// Scene 4 — new inquiry, Instant Reply, 8-second timer
const BuyerPhone: React.FC<{f: number; x?: number; y?: number; w?: number; time?: string; children: React.ReactNode; header?: React.ReactNode}> = ({x = 800, y = 1120, w = 380, time = '2:03', children, header}) => (
  <Phone x={x} y={y} w={w} glow="rgba(59,130,246,.25)">
    <AbsoluteFill style={{background: '#f7f8fa'}} />
    {header ?? <ChatHeader name="Maple St · Jessica Moore Realty" sub="Assistant · replies instantly" time={time} />}
    <ChatBody>{children}</ChatBody>
  </Phone>
);
export const S4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const drop = pop(f, 6, 30, 12, 120);
  const t = interpolate(f, [16, Math.max(40, d * 0.62)], [0, 8], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const replied = t >= 8;
  const rk = pop(f, Math.max(40, d * 0.62) + 2);
  return (
    <AbsoluteFill>
      <DashboardBG f={f} />
      <Cam f={f} d={d} s0={1.0} s1={1.05} oy={900}>
        <TopBoard f={f} active={0} />
        <div style={abs({left: 0, top: (1 - drop) * -500, opacity: clamp(drop * 2)})}><InquiryCard x={50} y={790} /></div>
        <TimerRing x={50} y={1070} t={t} />
        <BuyerPhone f={f} x={810}>
          <Bubble from="buyer">{BuyerMsg}</Bubble>
          {!replied && f > 20 && <Bubble from="system" k={1}><span style={{letterSpacing: 4}}>{'•••'.slice(0, 1 + (Math.floor(f / 6) % 3))}</span></Bubble>}
          <Bubble from="system" k={replied ? rk : 0}>Hi! 👋 Yes, it’s still available. Can I ask 3 quick questions to help you?</Bubble>
        </BuyerPhone>
      </Cam>
    </AbsoluteFill>
  );
};

// Scene 5 — pull back to reveal the full workflow waking up
export const S5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const k = tween(f, 0, d * 0.55, 0, 1, easeOut);
  const s = lerp(1.9, 1.0, k);
  const bx = (1080 - BOARD_W) / 2, by = 620;
  const [cx, cy] = nodeCenter(0);
  // keep node 1 under the lens at the start, then centre the whole board
  const tx = lerp(540 - (bx + cx) , 0, k), ty = lerp(760 - (by + cy), 0, k);
  const wake = interpolate(f, [d * 0.2, d * 0.95], [0, 8.6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <DashboardBG f={f} />
      <AbsoluteFill style={{transform: `translate(${tx}px, ${ty}px) scale(${s})`, transformOrigin: `${bx + cx}px ${by + cy}px`}}>
        <WorkflowBoard f={f} states={NODES.map((_, i) => (i === 0 ? 'done' : 'idle'))} x={bx} y={by} wake={wake} dot={wake > 0.5 && wake < 7.5 ? {seg: Math.floor(wake - 0.5), p: (wake - 0.5) % 1} : null} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Scene 6 — Qualify: three questions, answers fly into fields
const QA = [
  {q: 'What’s your budget?', a: 'Around $600K', field: 'Budget', val: '$600K', key: 'budget'},
  {q: 'When do you want to move?', a: 'Within 60 days', field: 'Move', val: 'Within 60 days', key: 'move'},
  {q: 'Are you pre-approved?', a: 'Yes, I am!', field: 'Pre-approved', val: '✓', key: 'pre-approved'},
];
export const S6: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const at = QA.map((x, i) => beat(6, x.key, Math.round(d * (0.25 + i * 0.22))));
  const ans = at.map((a) => a + 16);
  const fly = ans.map((a) => tween(f, a + 4, a + 22));
  return (
    <AbsoluteFill>
      <DashboardBG f={f} />
      <Cam f={f} d={d} s0={1.0} s1={1.05} oy={900}>
        <TopBoard f={f} active={1} />
        {QA.map((x, i) => <Field key={i} x={50} y={800 + i * 150} label={x.field} value={x.val} k={tween(f, ans[i] + 18, ans[i] + 26)} />)}
        <BuyerPhone f={f} x={810} time="2:04">
          {QA.map((x, i) => (
            <React.Fragment key={i}>
              <Bubble from="system" k={pop(f, at[i] - 4)}>{x.q}</Bubble>
              <Bubble from="buyer" k={pop(f, ans[i])}>{x.a}</Bubble>
            </React.Fragment>
          ))}
        </BuyerPhone>
        {/* answer chips flying from phone to fields */}
        {QA.map((x, i) => fly[i] > 0 && fly[i] < 1 && (
          <div key={i} style={abs({left: lerp(780, 300, fly[i]), top: lerp(1180 + i * 60, 850 + i * 150, fly[i]), padding: '10px 20px', borderRadius: 30, background: C.teal, color: '#042f2b', fontFamily: FONT, fontWeight: 800, fontSize: 24, boxShadow: '0 0 30px rgba(45,212,191,.7)', transform: `scale(${1 - 0.3 * fly[i]})`})}>{x.val === '✓' ? 'Pre-approved' : x.val}</div>
        ))}
      </Cam>
    </AbsoluteFill>
  );
};

// Scene 7 — score to 92, Serious buyer tag, data dot moves on
export const S7: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const score = 92 * tween(f, 6, d * 0.45, 0, 1, easeOut);
  const tagAt = beat(7, 'serious', Math.round(d * 0.5));
  const dotP = tween(f, d * 0.72, d * 0.95);
  return (
    <AbsoluteFill>
      <DashboardBG f={f} tint="rgba(34,197,94,.10)" />
      <Cam f={f} d={d} s0={1.0} s1={1.05} oy={900}>
        <TopBoard f={f} active={dotP >= 1 ? 2 : 1} dot={dotP > 0 && dotP < 1 ? {seg: 1, p: dotP} : null} />
        <ScoreMeter x={40} y={820} value={score} />
        <InquiryCard x={480} y={900} w={550} tagK={f >= tagAt ? pop(f, tagAt, 30, 10, 180) : 0} />
        <Card style={{left: 480, top: 1150, width: 550, padding: '22px 28px', boxSizing: 'border-box'}}>
          {['Budget fits listing', 'Moving within 60 days', 'Pre-approved'].map((t, i) => (
            <div key={t} style={{display: 'flex', alignItems: 'center', gap: 14, fontSize: 24, fontWeight: 600, margin: '8px 0', opacity: tween(f, 10 + i * 8, 18 + i * 8)}}>
              <CheckBadge size={28} k={pop(f, 10 + i * 8)} /> {t}
            </div>
          ))}
        </Card>
      </Cam>
    </AbsoluteFill>
  );
};

// Scene 8 — Match Homes: scan grid, 3 cards fly to phone, 2 hearts
export const S8: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const scan = tween(f, 4, d * 0.32);
  const pick = [0, 4, 5];
  const lift = tween(f, d * 0.3, d * 0.38);
  const flyK = tween(f, d * 0.4, d * 0.58);
  const inPhone = f > d * 0.56;
  const loved = beat(8, 'loved', Math.round(d * 0.75));
  const hearts = [tween(f, loved - 4, loved + 6), tween(f, loved + 12, loved + 22)];
  const tapIdx = f < loved + 9 ? 0 : 1;
  const cardPos = (i: number) => ({x: 50 + (i % 3) * 182, y: 810 + Math.floor(i / 3) * 210});
  const phonePos = (j: number) => ({x: 640 + (j % 2) * 175, y: 930 + Math.floor(j / 2) * 205});
  const tapTarget = phonePos(tapIdx + 1);
  return (
    <AbsoluteFill>
      <DashboardBG f={f} />
      <Cam f={f} d={d} s0={1.0} s1={1.05} oy={900}>
        <TopBoard f={f} active={2} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const pi = pick.indexOf(i);
          const p = cardPos(i);
          if (pi >= 0 && inPhone) return null;
          const fk = pi >= 0 ? flyK : 0;
          const tgt = phonePos(pi >= 0 ? pi : 0);
          return (
            <ListingCard key={i} v={i} w={170} heart={false} style={{left: lerp(p.x, tgt.x, fk), top: lerp(p.y, tgt.y, fk) - (pi >= 0 ? lift * 20 : 0), opacity: pi >= 0 ? 1 : 1 - 0.5 * lift, transform: `scale(${pi >= 0 ? 1 + 0.06 * lift : 1})`, boxShadow: pi >= 0 && lift > 0 ? '0 0 40px rgba(45,212,191,.6)' : undefined, zIndex: pi >= 0 ? 5 : 1}} />
          );
        })}
        {/* scan line */}
        {scan > 0 && scan < 1 && <div style={abs({left: 40, top: 800 + scan * 420, width: 560, height: 6, borderRadius: 3, background: C.teal, boxShadow: `0 0 30px ${C.teal}, 0 0 80px rgba(45,212,191,.6)`})} />}
        <BuyerPhone f={f} x={810} time="2:05">
          <Bubble from="system" k={pop(f, d * 0.42)}>3 homes that match what you’re looking for:</Bubble>
          <div style={{height: 420}} />
        </BuyerPhone>
        {inPhone && pick.map((v, j) => {
          const q = phonePos(j);
          return <ListingCard key={v} v={v} w={160} light liked={j > 0 ? hearts[j - 1] : 0} style={{left: q.x, top: q.y, zIndex: 6}} />;
        })}
        {f > loved - 20 && f < loved + 40 && <Thumb x={tapTarget.x + 136} y={tapTarget.y + 24} press={tween(f, loved - 6 + tapIdx * 16, loved + tapIdx * 16)} />}
      </Cam>
    </AbsoluteFill>
  );
};

// Scene 9 — Book Showing: tap Saturday 10:00, block slides into calendar
const SLOTS = ['Fri 4:00 PM', 'Sat 10:00 AM', 'Sat 1:00 PM', 'Sun 11:00 AM'];
export const S9: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const tapAt = Math.round(d * 0.3);
  const chosen = f > tapAt + 4;
  const block = chosen ? pop(f, tapAt + 10, 30, 9, 120) : 0;
  return (
    <AbsoluteFill>
      <DashboardBG f={f} />
      <Cam f={f} d={d} s0={1.0} s1={1.05} oy={900}>
        <TopBoard f={f} active={3} />
        <WeekCalendar x={40} y={790} w={540} block={block} />
        <BuyerPhone f={f} x={815} time="2:06">
          <Bubble from="system">When would you like to see it?</Bubble>
          <div style={{display: 'flex', flexDirection: 'column', gap: 10, alignSelf: 'stretch', padding: '0 8px'}}>
            {SLOTS.map((s, i) => {
              const sel = chosen && i === 1;
              return <div key={s} style={{padding: '14px 18px', borderRadius: 16, fontFamily: FONT, fontSize: 18, fontWeight: 700, background: sel ? C.blue : '#fff', color: sel ? '#fff' : '#1e293b', border: `1.5px solid ${sel ? C.blue : '#dbe2ea'}`, display: 'flex', justifyContent: 'space-between', transform: `scale(${sel ? 1 + 0.06 * Math.sin(Math.PI * tween(f, tapAt + 4, tapAt + 14)) : 1})`}}>{s}{sel && <span>✓</span>}</div>;
            })}
          </div>
          <Bubble from="system" k={pop(f, tapAt + 22)}>Booked! ✅ Saturday 10:00 AM at 14 Maple St.</Bubble>
        </BuyerPhone>
        {f > tapAt - 22 && f < tapAt + 26 && <Thumb x={905} y={1012} press={tween(f, tapAt - 6, tapAt)} />}
      </Cam>
    </AbsoluteFill>
  );
};

// Scene 10 — Notify Jessica, sunrise bedroom
export const S10: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const cut = Math.round(d * 0.2);
  if (f < cut) {
    const p = tween(f, 0, cut);
    return (
      <AbsoluteFill>
        <DashboardBG f={f} />
        <AbsoluteFill style={{transform: `scale(${lerp(1.25, 1.35, p)})`, transformOrigin: '540px 900px'}}>
          <WorkflowBoard f={f} states={statesFor(p > 0.55 ? 4 : 3)} dot={p < 0.55 ? {seg: 3, p: p / 0.55} : null} x={(1080 - BOARD_W) / 2} y={560} />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }
  const g = f - cut, gd = d - cut;
  const stretch = tween(g, 6, gd * 0.3) * (1 - tween(g, gd * 0.34, gd * 0.44));
  const holding = g > gd * 0.42;
  const card = pop(g, gd * 0.5);
  return (
    <AbsoluteFill>
      <Cam f={g} d={gd} s0={1.0} s1={1.07} ox={420} oy={1000}>
        <Bedroom f={g} d={gd} mode="morning" clock={[7, 0]}>
          <div style={abs({left: 150, top: 640})}>
            <Jessica outfit="pajamas" pose={holding ? 'phone' : 'stretch'} k={stretch} smile={holding ? 0.9 : 0.4} eyes={stretch > 0.5 ? 'closed' : 'open'} look={0.6} width={430} id="jm" />
          </div>
          <div style={abs({left: 90, top: 1150, width: 820, height: 300, borderRadius: 60, background: 'linear-gradient(180deg,#fff4ea,#f0d3c0)', boxShadow: '0 -20px 50px rgba(150,80,60,.18)'})} />
        </Bedroom>
      </Cam>
      {/* summary card on her screen */}
      <Phone x={820} y={760} w={340} rot={4} glow="rgba(251,191,36,.35)" style={{opacity: clamp(card * 2), transform: `rotate(4deg) translateY(${(1 - card) * 60}px)`}}>
        <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.sun1}, ${C.sun2})`}} />
        <StatusBar time="7:00" />
        <div style={abs({left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: FONT, fontWeight: 300, fontSize: 84, color: '#4a2a1a'})}>7:00</div>
        <div style={abs({left: 16, right: 16, top: 270, padding: 20, borderRadius: 24, background: 'rgba(255,255,255,.94)', fontFamily: FONT, boxShadow: '0 10px 30px rgba(120,60,40,.2)'})}>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, fontSize: 15, color: '#64748b', fontWeight: 600}}><div style={{width: 30, height: 30, borderRadius: 9, background: `linear-gradient(135deg, ${C.blue}, ${C.teal})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon name="home" size={18} color="#fff" /></div>Buyer Assistant · now</div>
          <div style={{fontSize: 24, fontWeight: 800, color: '#0f172a', margin: '12px 0 10px'}}>New buyer</div>
          {['Pre-approved', 'Showing booked', 'Sat 10:00 AM · 14 Maple St'].map((t, i) => (
            <div key={t} style={{display: 'flex', alignItems: 'center', gap: 10, fontSize: 18, fontWeight: 600, color: '#1e293b', margin: '8px 0', opacity: tween(g, gd * 0.55 + i * 6, gd * 0.55 + i * 6 + 8)}}><CheckBadge size={24} /> {t}</div>
          ))}
        </div>
      </Phone>
    </AbsoluteFill>
  );
};

// evening backdrop for scenes 11/12
const Dusk: React.FC<{f: number}> = ({f}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg,#0b1220 0%,#1b2347 45%,#4a2f55 75%,#8a4a4a 100%)'}}>
    <div style={abs({left: 0, right: 0, top: 1150, height: 420, background: 'radial-gradient(ellipse at 50% 100%, rgba(251,191,36,.35) 0%, rgba(0,0,0,0) 60%)'})} />
    {[[0, 1250, 260], [230, 1280, 230], [440, 1230, 300], [730, 1270, 350]].map(([x, y, w], i) => (
      <div key={i} style={abs({left: x, top: y, width: w, height: 400, background: '#131a30', clipPath: 'polygon(0 30%, 50% 0, 100% 30%, 100% 100%, 0 100%)'})}>
        <div style={abs({left: w * 0.3, top: 180, width: 40, height: 40, background: 'rgba(251,191,36,.8)', borderRadius: 4, boxShadow: '0 0 20px rgba(251,191,36,.6)'})} />
      </div>
    ))}
  </AbsoluteFill>
);
const MiniMap: React.FC<{f: number}> = ({f}) => (
  <div style={{alignSelf: 'flex-start', width: 290, borderRadius: 20, overflow: 'hidden', background: '#fff', border: '1px solid #e2e6ec', fontFamily: FONT}}>
    <div style={{position: 'relative', height: 150, background: '#e8eef5'}}>
      <svg width={290} height={150}><path d="M0 100 L290 60 M80 0 L120 150 M200 0 L180 150" stroke="#fff" strokeWidth={14} /><path d="M0 100 L290 60" stroke="#c9d6e6" strokeWidth={2} /><rect x={20} y={14} width={44} height={34} rx={6} fill="#cfe8d4" /><rect x={220} y={92} width={50} height={40} rx={6} fill="#cfe8d4" /></svg>
      <div style={{position: 'absolute', left: 130, top: 34 - 6 * Math.abs(Math.sin(f / 8)), filter: 'drop-shadow(0 6px 6px rgba(0,0,0,.25))'}}><Icon name="pin" size={44} color="#ef4444" fill="#ef4444" stroke={1.5} /></div>
    </div>
    <div style={{padding: '10px 14px', fontSize: 16, fontWeight: 700, color: '#0f172a'}}>14 Maple St <span style={{color: '#64748b', fontWeight: 500}}>· 12 min away</span></div>
  </div>
);
// Scene 11 — Friday evening reminder
export const S11: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Dusk f={f} />
      <Cam f={f} d={d} s0={1.0} s1={1.06} oy={1000}>
        <TopBoard f={f} active={5} />
        <div style={abs({left: 60, top: 760, padding: '10px 22px', borderRadius: 30, background: 'rgba(251,191,36,.16)', border: '1px solid rgba(251,191,36,.5)', color: C.amber, fontFamily: FONT, fontWeight: 800, fontSize: 26, opacity: tween(f, 2, 10)})}>Friday · 7:00 PM</div>
        <BuyerPhone f={f} x={600} y={1130} w={380} time="7:00">
          <Bubble from="system" k={pop(f, 10)}>See you tomorrow at 10 at 14 Maple St! 🏡</Bubble>
          <div style={{transform: `scale(${pop(f, 22)})`, transformOrigin: '0 0', alignSelf: 'flex-start'}}><MiniMap f={f} /></div>
        </BuyerPhone>
      </Cam>
    </AbsoluteFill>
  );
};
// Scene 12 — Saturday evening follow-up
export const S12: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const q = beat(12, 'which one', Math.round(d * 0.45));
  const rep = Math.max(24, q + 6);
  const fly = tween(f, rep + 4, rep + 18);
  return (
    <AbsoluteFill>
      <Dusk f={f} />
      <AbsoluteFill style={{background: 'rgba(13,20,36,.55)'}} />
      <Cam f={f} d={d} s0={1.0} s1={1.05} oy={1000}>
        <TopBoard f={f} active={6} />
        <div style={abs({left: 60, top: 760, padding: '10px 22px', borderRadius: 30, background: 'rgba(251,191,36,.16)', border: '1px solid rgba(251,191,36,.5)', color: C.amber, fontFamily: FONT, fontWeight: 800, fontSize: 26})}>Saturday · 6:30 PM</div>
        <Card style={{left: 50, top: 860, width: 450, padding: 26, boxSizing: 'border-box', opacity: tween(f, rep + 14, rep + 20), borderColor: 'rgba(45,212,191,.5)'}} glow="rgba(45,212,191,.25)">
          <div style={{fontSize: 20, color: C.muted, fontWeight: 600}}>Buyer feedback</div>
          <div style={{fontSize: 30, fontWeight: 800, margin: '10px 0 16px'}}>“The second one 😍”</div>
          <div style={{position: 'relative', height: 230}}><ListingCard v={1} w={250} heart={false} style={{left: 0, top: 0}} /></div>
          <span style={{display: 'inline-block', marginTop: 8, fontSize: 18, fontWeight: 800, padding: '6px 14px', borderRadius: 20, background: 'rgba(34,197,94,.18)', color: C.green}}>Ready for an offer</span>
        </Card>
        <BuyerPhone f={f} x={810} time="6:30">
          <Bubble from="system" k={pop(f, 6)}>Thanks for coming today! 🙌</Bubble>
          <Bubble from="system" k={pop(f, 12)}>Which one felt like home?</Bubble>
          <div style={{display: 'flex', gap: 8, opacity: tween(f, 14, 22)}}>
            {[0, 1].map((v) => <div key={v} style={{width: 140, borderRadius: 14, overflow: 'hidden', border: '1px solid #e2e6ec'}}><HouseArt v={v} w={140} h={84} /></div>)}
          </div>
          <Bubble from="buyer" k={pop(f, rep)}>The second one 😍</Bubble>
        </BuyerPhone>
        {fly > 0 && fly < 1 && (
          <div style={abs({left: lerp(780, 120, fly), top: lerp(1330, 930, fly), padding: '12px 20px', borderRadius: 22, background: '#e9edf3', fontFamily: FONT, fontWeight: 600, fontSize: 22, color: '#0f172a', boxShadow: `0 0 40px rgba(45,212,191,.7)`, transform: `scale(${1 - 0.15 * fly})`})}>The second one 😍</div>
        )}
      </Cam>
    </AbsoluteFill>
  );
};
// Scene 13 — Nurture loop: weeks flip, new listings keep coming
export const S13: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const per = Math.max(12, Math.floor((d - 10) / 6));
  const wk = Math.min(6, Math.floor(Math.max(0, f - 6) / per) + 1);
  const flip = ((Math.max(0, f - 6)) % per) < 5 ? 1 - ((Math.max(0, f - 6)) % per) / 5 : 0;
  return (
    <AbsoluteFill>
      <DashboardBG f={f} />
      <Cam f={f} d={d} s0={1.0} s1={1.05} oy={900}>
        <TopBoard f={f} active={7} loop={tween(f, 4, 20)} />
        <WeekCalendar x={40} y={790} w={540} weekLabel={`Week ${wk}`} flip={flip} />
        <BuyerPhone f={f} x={815} time="Mon">
          {[wk - 1, wk].filter((w) => w >= 1).map((w) => (
            <React.Fragment key={w}>
              <Bubble from="system" k={pop(f, 6 + (w - 1) * per)}>New this week (week {w}) 🏡</Bubble>
              <div style={{position: 'relative', height: 250, alignSelf: 'flex-start', transform: `translateX(${(1 - pop(f, 10 + (w - 1) * per)) * 300}px)`}}><ListingCard v={w + 1} w={270} light heart={false} style={{left: 0, top: 0}} /></div>
            </React.Fragment>
          ))}
        </BuyerPhone>
      </Cam>
    </AbsoluteFill>
  );
};
// Scene 14 — full dashboard on the wall, Jessica relaxed with coffee, SOLD sign outside
export const S14: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const checkK = NODES.map((_, i) => pop(f, 4 + i * 4));
  const cnt = tween(f, 6, d * 0.8, 0, 1, easeOut);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#e7ebf3 0%,#cfd7e6 100%)'}}>
      <Cam f={f} d={d} s0={1.0} s1={1.06} ox={540} oy={1000}>
        <Par f={f} d={d} dx={-14}>
          {/* window with SOLD sign */}
          <div style={abs({left: 650, top: 930, width: 380, height: 420, borderRadius: 24, overflow: 'hidden', border: '14px solid #f7f9fc', background: 'linear-gradient(180deg,#9fd0ff,#e8f5ff)', boxShadow: '0 20px 40px rgba(30,40,70,.18)'})}>
            <div style={abs({left: 0, right: 0, top: 260, height: 160, background: '#8fd19a'})} />
            <div style={abs({left: 40, top: 70, width: 220, height: 120, background: '#f6efe4'})} />
            <div style={abs({left: 20, top: 20, width: 260, height: 70, background: '#6a7b99', clipPath: 'polygon(0 100%, 50% 0, 100% 100%)'})} />
            <div style={abs({left: 236, top: 210, width: 8, height: 150, background: '#5a3f2e'})} />
            <div style={abs({left: 180, top: 210, width: 150, height: 90, borderRadius: 8, background: '#fff', border: '6px solid #b91c1c', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 42, color: '#b91c1c', transform: `rotate(${Math.sin(f / 20) * 2}deg)`})}>SOLD</div>
          </div>
        </Par>
        {/* wall dashboard */}
        <div style={abs({left: 50, top: 250, width: 980, height: 640, borderRadius: 34, background: C.dash, border: `10px solid #1b2232`, boxShadow: '0 40px 80px rgba(20,30,60,.35)', overflow: 'hidden'})}>
          <DashboardBG f={f} />
          <WorkflowBoard f={f} states={statesFor(0, true)} checkK={checkK} x={36} y={110} scale={0.6} />
          <div style={abs({left: 36, top: 34, fontFamily: FONT, fontWeight: 700, fontSize: 26, color: C.text})}>Buyer pipeline <span style={{color: C.green, fontSize: 20}}>● Live</span></div>
          <Counter x={612} y={110} w={320} label="Buyers replied" value={128 * cnt} icon="chat" />
          <Counter x={612} y={280} w={320} label="Showings booked" value={23 * cnt} icon="calendar" />
          <Counter x={612} y={450} w={320} label="Avg. reply time" value={8} icon="bolt" />
        </div>
        {/* desk + Jessica */}
        <div style={abs({left: 60, top: 870})}><Jessica outfit="blazer" pose="desk" smile={0.75} blink={(f % 95) < 4 ? 1 : 0} look={0.2} width={420} id="jd" /></div>
        <div style={abs({left: 0, top: 1330, width: 1080, height: 260, background: 'linear-gradient(180deg,#c89d78,#a77c5a)', boxShadow: '0 -10px 30px rgba(80,50,30,.25)'})} />
        <div style={abs({left: 0, top: 1330, width: 1080, height: 8, background: 'rgba(255,255,255,.35)'})} />
        {/* coffee */}
        <div style={abs({left: 380, top: 1240, width: 90, height: 100, borderRadius: '10px 10px 24px 24px', background: 'linear-gradient(90deg,#ffffff,#dfe5ee)', boxShadow: '0 10px 20px rgba(0,0,0,.2)'})}>
          <div style={abs({left: 82, top: 22, width: 34, height: 44, borderRadius: 20, border: '10px solid #e3e8f0'})} />
          <div style={abs({left: 30, top: 34, width: 30, height: 30, borderRadius: 30, background: C.teal, opacity: 0.85})} />
        </div>
        {[0, 1].map((i) => <div key={i} style={abs({left: 405 + i * 26, top: 1150 - ((f * 1.2 + i * 30) % 80), width: 10, height: 50, borderRadius: 10, background: 'rgba(255,255,255,.6)', filter: 'blur(4px)', opacity: 0.6})} />)}
        <div style={abs({left: 560, top: 1250, width: 360, height: 70, borderRadius: 12, background: '#2b3342', transform: 'skewX(-12deg)'})} />
      </Cam>
    </AbsoluteFill>
  );
};
// Scene 15 — workflow fades back, DM HOME
export const S15: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const dm = beat(15, 'DM', Math.round(d * 0.35));
  const k = pop(f, dm - 2, 30, 14, 110);
  const fade = tween(f, 0, d * 0.4);
  return (
    <AbsoluteFill>
      <DashboardBG f={f} />
      <AbsoluteFill style={{transform: `scale(${lerp(1, 1.12, tween(f, 0, d))})`, transformOrigin: '540px 800px', opacity: lerp(1, 0.28, fade), filter: `blur(${lerp(0, 5, fade)}px)`}}>
        <WorkflowBoard f={f} states={statesFor(0, true)} x={(1080 - BOARD_W) / 2} y={460} />
      </AbsoluteFill>
      <div style={abs({left: 0, right: 0, top: 1290, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 132, color: '#fff', letterSpacing: 2, opacity: clamp(k * 1.5), transform: `scale(${0.85 + 0.15 * k})`, textShadow: `0 0 30px rgba(45,212,191,.9), 0 0 80px rgba(45,212,191,.6)`})}>DM HOME</div>
    </AbsoluteFill>
  );
};

export const SCENE_COMPONENTS: Record<number, React.FC<SP>> = {1: S1, 2: S2, 3: S3, 4: S4, 5: S5, 6: S6, 7: S7, 8: S8, 9: S9, 10: S10, 11: S11, 12: S12, 13: S13, 14: S14, 15: S15};
export {SCREEN_H, SCREEN_W};
