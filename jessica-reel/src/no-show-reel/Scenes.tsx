import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {Phone, SCREEN_W, StatusBar} from '../shared/Phone';
import {clamp, easeOut, lerp, pop, tween} from '../shared/motion';
import {C} from './theme';
import {beat} from './timing';
import {
  abs, Bubble, ChatScreen, CheckDot, DaveAvatar, Float3D, Icon, Invoice, MapBase, NavyBG, Notif, NOTIFS, Pin, ROUTE, RoutePath, routeAt, TradeIcon, Van, VisitCard,
} from './UI';

type SP = {d: number};
const F = 'Inter';

/** Named moments (frames from scene start) — shared by the visuals and the sound effects. */
export const EV = (id: number, d: number): Record<string, number> => {
  switch (id) {
    case 1: return {stamp: Math.max(beat(1, '$5,000', 30), 26) + 6};
    case 3: return {ring: 0};
    case 4: return {p1: 2, p2: 12, p3: 22};
    case 5: return {drop: Math.max(6, beat(5, 'booked', 12)), card: beat(5, 'text and', Math.round(d * 0.35))};
    case 6: return {tap: Math.round(d * 0.5)};
    case 7: return {msg: Math.round(d * 0.4), reply: Math.round(d * 0.72)};
    case 8: return {move: Math.max(10, beat(8, 'confirmed', 10)), calls: beat(8, 'Nobody', Math.round(d * 0.55))};
    case 10: return {msg: 8};
    case 11: return {reply: 4, slots: beat(11, 'AI', Math.round(d * 0.33)), tap: beat(11, 'AI', Math.round(d * 0.33)) + 40, open: beat(11, 'notified', Math.round(d * 0.6)), fill: beat(11, 'fill', Math.round(d * 0.8))};
    case 12: return {h1: Math.round(d * 0.2), h2: Math.round(d * 0.42), h3: Math.round(d * 0.64)};
    case 13: { const c2 = Math.max(14, beat(13, 'plumbers', 30)); const c3 = c2 + 12; return {c1: 3, c2, c3, c4: Math.max(c3 + 12, beat(13, 'inspectors', 60))}; }
    case 14: return {sales: beat(14, 'Comment', Math.round(d * 0.55))};
    default: return {};
  }
};

/** Camera move for a whole scene. */
const Cam: React.FC<{f: number; d: number; s0?: number; s1?: number; x0?: number; x1?: number; y0?: number; y1?: number; r0?: number; r1?: number; ox?: number; oy?: number; children: React.ReactNode}> = ({f, d, s0 = 1, s1 = 1.06, x0 = 0, x1 = 0, y0 = 0, y1 = 0, r0 = 0, r1 = 0, ox = 540, oy = 860, children}) => {
  const k = tween(f, 0, d);
  return <AbsoluteFill style={{transform: `translate(${lerp(x0, x1, k)}px,${lerp(y0, y1, k)}px) rotate(${lerp(r0, r1, k)}deg) scale(${lerp(s0, s1, k)})`, transformOrigin: `${ox}px ${oy}px`}}>{children}</AbsoluteFill>;
};
const PhoneScreen: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{background: '#f7f8fa'}}>{children}</AbsoluteFill>;
const Pill: React.FC<{color: string; children: React.ReactNode; k?: number; style?: React.CSSProperties; size?: number}> = ({color, children, k = 1, style, size = 30}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, padding: `${size * 0.45}px ${size * 0.9}px`, borderRadius: 60, background: color, color: '#fff', fontFamily: F, fontWeight: 800, fontSize: size, boxShadow: `0 0 40px ${color}88, 0 16px 30px rgba(0,0,0,.35)`, transform: `scale(${k})`, opacity: clamp(k * 2), whiteSpace: 'nowrap', ...style}}>{children}</div>
);

// ===== 1. Paid invoice =====
export const S1: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const e = EV(1, d);
  const fly = pop(f, 0, 30, 15, 90);
  const back = tween(f, e.stamp + 12, e.stamp + 32);
  const daveK = pop(f, e.stamp + 30);
  return (
    <AbsoluteFill>
      <NavyBG f={f} green={tween(f, e.stamp, e.stamp + 10)} />
      <Float3D x={lerp(540, 380, back)} y={lerp(860, 820, back)} w={880} h={1150} rx={lerp(48, 4, fly) + 6 * back} ry={-10 * back} s={lerp(0.25, 1, fly) * lerp(1, 0.6, back)} z={0} radius={40}>
        <Invoice stamp={f >= e.stamp ? pop(f, e.stamp, 30, 9, 220) : 0} />
      </Float3D>
      <div style={abs({left: 690, top: 420, width: 330, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, opacity: clamp(daveK * 1.5), transform: `perspective(1400px) rotateY(${lerp(-30, -12, daveK)}deg) translateX(${(1 - daveK) * 200}px)`})}>
        <DaveAvatar size={250} />
        <div style={{fontFamily: F, fontWeight: 800, fontSize: 40, color: C.text}}>Dave</div>
        <div style={{fontFamily: F, fontWeight: 600, fontSize: 24, color: C.muted, marginTop: -10}}>Electrician · 1 van</div>
      </div>
    </AbsoluteFill>
  );
};

// ===== 2. Route to an empty house =====
const MapScene: React.FC<{f: number; d: number; children: React.ReactNode}> = ({f, d, children}) => (
  <Float3D x={540} y={850} w={1000} h={1200} rx={24} rz={-4} radius={44}>
    <MapBase w={1000} h={1200} f={f} />
    {children}
    <div style={abs({inset: 0, background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(5,10,20,.65) 100%)'})} />
  </Float3D>
);
export const S2: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const p = tween(f, 4, d * 0.72);
  const v = routeAt(ROUTE, p);
  const arrived = p >= 1;
  const ak = arrived ? pop(f, Math.round(d * 0.72)) : 0;
  return (
    <AbsoluteFill>
      <NavyBG f={f} red={ak} />
      <Cam f={f} d={d} s0={1.0} s1={1.1} oy={700}>
        <MapScene f={f} d={d}>
          <RoutePath pts={ROUTE} f={f} p={p} />
          <div style={abs({left: 860 - 40, top: 300 - 76})}><Pin color={arrived ? C.red : C.teal} size={80} pulse={arrived ? (f % 30) / 30 : 0} /></div>
          <div style={abs({left: v.x - 50, top: v.y - 34})}><Van size={100} flip={v.dir < 0} /></div>
          {arrived && <div style={abs({left: 640, top: 140, transformOrigin: '50% 100%'})}><Pill color={C.red} k={ak} size={32}><Icon n="x" size={30} color="#fff" stroke={3.5} /> No one home</Pill></div>}
          <div style={abs({left: 40, top: 1080, padding: '14px 22px', borderRadius: 18, background: 'rgba(21,31,53,.9)', border: `1px solid ${C.border}`, fontFamily: F, color: C.text, fontSize: 24, fontWeight: 700, display: 'flex', gap: 12, alignItems: 'center'})}><Icon n="clock" size={26} color={C.teal} />{arrived ? 'Arrived · 10:00 AM' : `ETA ${Math.max(1, Math.round(22 * (1 - p)))} min`}</div>
        </MapScene>
      </Cam>
    </AbsoluteFill>
  );
};

// ===== 3. Doorbell camera: no one answered =====
const Porch: React.FC<{f: number}> = ({f}) => (
  <div style={abs({inset: 0, background: 'linear-gradient(180deg,#3a4a5e,#1e2836)', filter: 'saturate(.8) contrast(1.05)'})}>
    <div style={abs({left: 120, top: 40, width: 150, height: 250, borderRadius: 8, background: 'linear-gradient(180deg,#5b3b28,#3e271a)', border: '8px solid #d9d4cb'})}><div style={abs({left: 112, top: 120, width: 12, height: 12, borderRadius: 12, background: '#d4af37'})} /></div>
    <div style={abs({left: 290, top: 70, width: 24, height: 34, borderRadius: 6, background: '#ffe9b0', boxShadow: '0 0 30px rgba(255,220,150,.7)'})} />
    <div style={abs({left: 0, top: 290, width: 390, height: 40, background: '#8a8f96'})} /><div style={abs({left: 0, top: 330, width: 390, height: 80, background: '#6b7078'})} />
    <div style={abs({left: 30, top: 200, width: 70, height: 90, borderRadius: '50% 50% 10px 10px', background: '#2f6b45'})} />
    <div style={abs({left: 0, top: 0, right: 0, bottom: 0, background: 'repeating-linear-gradient(0deg, rgba(255,255,255,.03) 0 2px, rgba(0,0,0,0) 2px 4px)'})} />
    <div style={abs({left: 14, top: 12, fontFamily: F, fontSize: 13, color: '#fff', fontWeight: 600, opacity: 0.85})}>{`10:0${Math.floor(f / 30) % 10}:${String(Math.floor((f * 2) % 60)).padStart(2, '0')} AM`}</div>
  </div>
);
export const S3: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const banner = pop(f, Math.round(d * 0.3));
  const steps = ['2:00', '4:00', '6:00'];
  const si = Math.min(2, Math.max(0, Math.floor((f - d * 0.42) / (d * 0.18))));
  return (
    <AbsoluteFill>
      <NavyBG f={f} red={banner} />
      <Cam f={f} d={d} s0={1.0} s1={1.08} r0={-1} r1={1}>
        <Phone x={540} y={840} w={560} rot={-3}>
          <AbsoluteFill style={{background: '#0b1220'}}>
            <StatusBar time="10:06" dark />
            <div style={abs({left: 24, top: 70, fontFamily: F, color: '#fff'})}>
              <div style={{fontSize: 26, fontWeight: 800}}>Front door</div>
              <div style={{display: 'flex', alignItems: 'center', gap: 8, marginTop: 8, fontSize: 15, fontWeight: 700, color: C.amber}}><span style={{width: 10, height: 10, borderRadius: 10, background: C.amber}} />Motion detected</div>
            </div>
            <div style={abs({left: 0, top: 160, width: SCREEN_W, height: 410, overflow: 'hidden'})}>
              <Porch f={f} />
              <div style={abs({left: 14, bottom: 12, padding: '4px 10px', borderRadius: 6, background: C.red, color: '#fff', fontFamily: F, fontSize: 13, fontWeight: 800})}>● LIVE</div>
            </div>
            <div style={abs({left: 16, right: 16, top: 590, padding: '16px 18px', borderRadius: 18, background: C.red, color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 22, display: 'flex', alignItems: 'center', gap: 12, opacity: clamp(banner * 2), transform: `translateY(${(1 - banner) * 40}px)`, boxShadow: '0 0 30px rgba(239,68,68,.6)'})}><Icon n="bell" size={26} color="#fff" stroke={2.4} />No one answered</div>
            {f > d * 0.4 && (
              <div style={abs({left: 16, right: 16, top: 680, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: F, color: C.text})}>
                <div style={{display: 'flex', alignItems: 'center', gap: 10}}><DaveAvatar size={44} ring={C.red} /><span style={{fontSize: 17, fontWeight: 600, color: C.muted}}>Dave waiting</span></div>
                <span style={{fontSize: 40, fontWeight: 900, color: C.red, fontVariantNumeric: 'tabular-nums', transform: `scale(${1 + 0.12 * Math.max(0, 1 - ((f - d * 0.42) % (d * 0.18)) / 6)})`}}>{steps[si]}</span>
              </div>
            )}
          </AbsoluteFill>
        </Phone>
      </Cam>
    </AbsoluteFill>
  );
};

// ===== 4. Reminder buried in notifications =====
export const S4: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const n = Math.min(8, 2 + Math.floor(f / 5));
  return (
    <AbsoluteFill>
      <NavyBG f={f} />
      <Cam f={f} d={d} s0={1.04} s1={1.12} oy={760}>
        <Phone x={540} y={840} w={560} rot={3}>
          <AbsoluteFill style={{background: 'linear-gradient(160deg,#4b5d8a,#26304f 60%,#1a1f33)'}}>
            <StatusBar time="9:58" dark />
            <div style={abs({left: 0, right: 0, top: 70, textAlign: 'center', fontFamily: F, color: '#fff'})}>
              <div style={{fontSize: 18, fontWeight: 600, opacity: 0.85}}>Tuesday, March 12</div>
              <div style={{fontSize: 84, fontWeight: 700, letterSpacing: -2}}>9:58</div>
            </div>
            <div style={abs({left: 15, top: 250, display: 'flex', flexDirection: 'column', gap: 10})}>
              {Array.from({length: n}).map((_, i) => {
                const it = NOTIFS[(n - 1 - i) % NOTIFS.length];
                const k = i === 0 ? pop(f, (n - 2) * 5 + 2) : 1;
                return <div key={n - i} style={{transform: `translateY(${(1 - k) * -40}px) scale(${0.94 + 0.06 * k})`, opacity: clamp(k * 2)}}><Notif {...it} time={`${i + 1}m`} /></div>;
              })}
              <Notif icon="chat" color="#9ca3af" app="Messages" title="Bright Spark Electric" body="Your visit is tomorrow at 10:00 AM" grey time="1d" />
            </div>
            <div style={abs({right: 22, top: 222, padding: '4px 12px', borderRadius: 20, background: C.red, color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 16})}>+{30 + n * 7}</div>
          </AbsoluteFill>
        </Phone>
      </Cam>
    </AbsoluteFill>
  );
};

// ===== 5. Booking → confirmation text + email =====
const DayCalendar: React.FC<{drop: number}> = ({drop}) => (
  <div style={abs({inset: 0, padding: 30, boxSizing: 'border-box'})}>
    <div style={{fontSize: 22, color: C.muted, fontWeight: 600}}>Tuesday</div>
    <div style={{fontSize: 40, fontWeight: 800, marginTop: 4}}>March 12</div>
    {[8, 9, 10, 11, 12, 13].map((h, i) => (
      <div key={h} style={{position: 'absolute', left: 30, right: 30, top: 150 + i * 88, borderTop: `1px solid ${C.border}`, color: '#5d6a82', fontSize: 18, paddingTop: 6}}>{h > 12 ? h - 12 : h}:00</div>
    ))}
    <div style={abs({left: 110, right: 30, top: 160, height: 70, borderRadius: 14, background: '#1f2c48', border: `1px solid ${C.border}`, color: C.muted, fontSize: 18, padding: '10px 14px', boxSizing: 'border-box'})}>8:00 · M. Lopez</div>
    {drop > 0 && (
      <div style={abs({left: 110, right: 30, top: lerp(-120, 160 + 2 * 88 + 6, Math.min(1, drop)), height: 150, borderRadius: 16, background: 'linear-gradient(180deg,rgba(45,212,191,.28),rgba(45,212,191,.14))', border: `2px solid ${C.teal}`, boxShadow: '0 0 30px rgba(45,212,191,.45)', padding: '12px 16px', boxSizing: 'border-box', opacity: clamp(drop * 3)})}>
        <div style={{fontSize: 18, fontWeight: 800, color: C.teal}}>10:00 – 11:00</div>
        <div style={{fontSize: 22, fontWeight: 800, marginTop: 4}}>Panel check · 42 Oak St</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 8, marginTop: 8}}><DaveAvatar size={34} ring="transparent" /><span style={{fontSize: 17, color: C.muted, fontWeight: 600}}>Dave</span></div>
      </div>
    )}
  </div>
);
const ConfirmCard: React.FC<{k: number; f: number}> = ({k, f}) => (
  <div style={{background: '#fff', borderRadius: 24, padding: 20, boxShadow: '0 10px 30px rgba(15,23,42,.12)', fontFamily: F, transform: `translateY(${(1 - k) * 60}px) scale(${0.9 + 0.1 * k})`, opacity: clamp(k * 2)}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 10}}><CheckDot size={30} /><span style={{fontSize: 21, fontWeight: 800, color: '#0f172a'}}>Visit booked</span></div>
    {[['cal', 'Tue, March 12'], ['clock', '10:00 – 11:00 AM'], ['pin', '42 Oak St, Springfield']].map(([ic, t]) => (
      <div key={t} style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 12, fontSize: 18, fontWeight: 600, color: '#1e293b'}}><Icon n={ic} size={22} color={C.blue} />{t}</div>
    ))}
    <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 14, padding: 10, borderRadius: 16, background: '#f1f5f9'}}><DaveAvatar size={48} ring={C.blue} /><div><div style={{fontSize: 17, fontWeight: 800, color: '#0f172a'}}>Dave is coming</div><div style={{fontSize: 14, color: '#64748b'}}>Licensed electrician</div></div></div>
    <div style={{marginTop: 12, padding: '10px 12px', borderRadius: 14, background: '#fef9c3', color: '#713f12', fontSize: 15, fontWeight: 600, lineHeight: 1.3}}>⚡ Please clear access to your electrical panel</div>
  </div>
);
export const S5: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const e = EV(5, d);
  const drop = f >= e.drop ? pop(f, e.drop, 30, 10, 140) : 0;
  const card = pop(f, e.card);
  const flyK = tween(f, e.card + 10, e.card + 40);
  return (
    <AbsoluteFill>
      <NavyBG f={f} />
      <Cam f={f} d={d} s0={1.08} s1={1.0} x0={170} x1={-30} oy={860}>
        <Float3D x={300} y={800} w={540} h={760} ry={20} z={-100}><DayCalendar drop={drop} /></Float3D>
        <div style={abs({left: 0, top: 0, width: 1080, height: 1920, opacity: clamp(card * 3), transform: `translateX(${(1 - card) * 300}px)`})}>
          <Phone x={740} y={860} w={500} rot={2}>
            <PhoneScreen>
              <ChatScreen title="Bright Spark Electric" time="2:14">
                <ConfirmCard k={card} f={f} />
              </ChatScreen>
            </PhoneScreen>
          </Phone>
        </div>
        {/* text + email icons flying out */}
        {[0, 1, 2, 3].map((i) => {
          const k = clamp(flyK * 1.4 - i * 0.12);
          if (k <= 0 || k >= 1) return null;
          const ang = -1.9 + i * 0.5, r = k * 520;
          return <div key={i} style={abs({left: 740 + Math.cos(ang) * r - 40, top: 620 + Math.sin(ang) * r * 0.8 - 40, width: 80, height: 80, borderRadius: 24, background: i % 2 ? C.blue : C.teal, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 30px ${i % 2 ? C.blue : C.teal}`, opacity: Math.sin(Math.PI * k)})}><Icon n={i % 2 ? 'mail' : 'chat'} size={42} color="#fff" stroke={2.2} /></div>;
        })}
      </Cam>
    </AbsoluteFill>
  );
};

// ===== 6. Add to calendar / Reschedule =====
const MiniMonth: React.FC<{k: number}> = ({k}) => (
  <div style={abs({inset: 0, padding: 26, boxSizing: 'border-box'})}>
    <div style={{fontSize: 26, fontWeight: 800}}>March</div>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8, marginTop: 16}}>
      {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((x, i) => <div key={i} style={{fontSize: 15, color: C.muted, textAlign: 'center', fontWeight: 700}}>{x}</div>)}
      {Array.from({length: 28}).map((_, i) => {
        const day = i + 1, hit = day === 12;
        return <div key={i} style={{height: 44, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17, fontWeight: 700, background: hit && k > 0 ? C.teal : '#1b2742', color: hit && k > 0 ? '#042f2b' : C.text, transform: hit ? `scale(${1 + 0.25 * Math.sin(Math.PI * clamp(k))})` : undefined, boxShadow: hit && k > 0 ? `0 0 20px ${C.teal}` : undefined}}>{day}</div>;
      })}
    </div>
    <div style={{marginTop: 16, padding: '12px 14px', borderRadius: 14, background: 'rgba(45,212,191,.16)', border: `1.5px solid ${C.teal}`, display: 'flex', alignItems: 'center', gap: 10, fontSize: 18, fontWeight: 700, opacity: clamp(k * 2), transform: `translateY(${(1 - clamp(k)) * 20}px)`}}><DaveAvatar size={32} ring="transparent" />Tue 12 · 10:00 · Electrician visit</div>
  </div>
);
export const S6: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const e = EV(6, d);
  const b1 = pop(f, 4), b2 = pop(f, 10);
  const press = clamp(1 - Math.abs(f - e.tap) / 4);
  const rip = tween(f, e.tap, e.tap + 18);
  const cal = pop(f, e.tap + 8);
  return (
    <AbsoluteFill>
      <NavyBG f={f} teal={1.3} />
      <Cam f={f} d={d} s0={1.12} s1={1.02} oy={900}>
        <Phone x={620} y={900} w={520} rot={-2}>
          <PhoneScreen>
            <ChatScreen title="Bright Spark Electric" time="2:14">
              <Bubble from="system">Your visit is booked ✓ Dave will see you Tue 12 at 10:00 AM.</Bubble>
              <div style={{background: '#fff', borderRadius: 22, padding: 18, fontFamily: F, boxShadow: '0 10px 30px rgba(15,23,42,.1)'}}>
                <div style={{fontSize: 19, fontWeight: 800, color: '#0f172a'}}>Tue 12 · 10:00 AM</div>
                <div style={{fontSize: 15, color: '#64748b', marginTop: 4}}>Dave · 42 Oak St</div>
                <div style={{display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16}}>
                  <div style={{position: 'relative', overflow: 'hidden', padding: '15px 0', borderRadius: 16, background: C.teal, color: '#042f2b', fontSize: 19, fontWeight: 800, textAlign: 'center', transform: `scale(${b1 * (1 - 0.06 * press)})`}}>
                    📅 Add to calendar
                    {rip > 0 && rip < 1 && <div style={abs({left: 150 - 200 * rip, top: 26 - 200 * rip, width: 400 * rip, height: 400 * rip, borderRadius: 400, background: `rgba(255,255,255,${0.6 * (1 - rip)})`})} />}
                  </div>
                  <div style={{padding: '14px 0', borderRadius: 16, border: `2px solid ${C.blue}`, color: C.blue, fontSize: 19, fontWeight: 800, textAlign: 'center', transform: `scale(${b2})`}}>↻ Reschedule</div>
                </div>
              </div>
            </ChatScreen>
          </PhoneScreen>
        </Phone>
        <Float3D x={270} y={600} w={430} h={540} ry={18} rz={-3} z={80} s={cal} style={{opacity: clamp(cal * 2)}}><MiniMonth k={tween(f, e.tap + 12, e.tap + 24)} /></Float3D>
      </Cam>
    </AbsoluteFill>
  );
};

// ===== 7. 24 hours before: reply C =====
export const S7: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const e = EV(7, d);
  const spin = tween(f, 0, e.msg - 6, 0, 1, easeOut);
  const slide = tween(f, e.msg - 14, e.msg, 0, 1, easeOut);
  const ha = spin * 720 + 300, ma = spin * 8640;
  return (
    <AbsoluteFill>
      <NavyBG f={f} />
      <Cam f={f} d={d} s0={1.0} s1={1.06}>
        <div style={abs({left: lerp(540, 250, slide) - 230, top: lerp(700, 470, slide) - 230, width: 460, height: 460, transform: `scale(${lerp(1, 0.6, slide)})`})}>
          <div style={abs({inset: 0, borderRadius: 460, background: `radial-gradient(circle at 40% 35%, #1c2a48, ${C.card})`, border: `2px solid ${C.border}`, boxShadow: `0 40px 80px rgba(0,0,0,.5), 0 0 60px rgba(45,212,191,${0.3 * (1 - slide) + 0.1})`})} />
          {Array.from({length: 12}).map((_, i) => <div key={i} style={abs({left: 226, top: 18, width: 8, height: 26, borderRadius: 4, background: i % 3 ? '#3a4a6a' : C.teal, transform: `rotate(${i * 30}deg)`, transformOrigin: '4px 212px'})} />)}
          <div style={abs({left: 224, top: 110, width: 12, height: 124, borderRadius: 6, background: C.text, transform: `rotate(${ha}deg)`, transformOrigin: '6px 120px'})} />
          <div style={abs({left: 226, top: 60, width: 8, height: 174, borderRadius: 4, background: C.teal, transform: `rotate(${ma}deg)`, transformOrigin: '4px 170px'})} />
          <div style={abs({left: 216, top: 216, width: 28, height: 28, borderRadius: 28, background: C.amber})} />
          <div style={abs({left: 0, right: 0, top: 480, textAlign: 'center'})}><Pill color={C.teal} k={pop(f, 10)} size={34} style={{color: '#042f2b'}}>24 hours before</Pill></div>
        </div>
        <div style={abs({left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${(1 - slide) * 1400}px)`})}>
          <Phone x={650} y={920} w={500} rot={2}>
            <PhoneScreen>
              <ChatScreen title="Bright Spark Electric" time="10:00">
                <div style={{alignSelf: 'center', fontFamily: F, fontSize: 13, color: '#94a3b8', fontWeight: 600}}>Sunday 2:14 PM</div>
                <Bubble from="system">Your visit is booked ✓ Tue 12 · 10:00 AM with Dave.</Bubble>
                <div style={{alignSelf: 'center', fontFamily: F, fontSize: 13, color: '#94a3b8', fontWeight: 600}}>Monday 10:00 AM</div>
                <Bubble from="system" k={pop(f, e.msg)} size={20}>Reminder: Dave visits tomorrow at 10:00. Reply <b>C</b> to confirm.</Bubble>
                <Bubble from="customer" k={pop(f, e.reply)} size={26}><b>C</b></Bubble>
                {f > e.reply + 10 && <div style={{alignSelf: 'flex-end', fontFamily: F, fontSize: 14, color: '#16a34a', fontWeight: 700, opacity: tween(f, e.reply + 10, e.reply + 16)}}>✓ Confirmed</div>}
              </ChatScreen>
            </PhoneScreen>
          </Phone>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// ===== 8. CRM: Booked → Confirmed =====
const COLS = [{n: 'Booked', c: C.blue}, {n: 'Confirmed', c: C.green}, {n: 'Completed', c: C.muted}];
export const S8: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const e = EV(8, d);
  const mv = f >= e.move ? pop(f, e.move, 30, 12, 110) : 0;
  const calls = pop(f, e.calls);
  const colX = (i: number) => 30 + i * 300;
  return (
    <AbsoluteFill>
      <NavyBG f={f} green={mv * 0.8} />
      <Cam f={f} d={d} s0={0.86} s1={1.06} oy={700}>
        {/* laptop */}
        <Float3D x={540} y={690} w={960} h={620} rx={10} radius={24} noCard>
          <div style={abs({inset: 0, borderRadius: 26, background: '#1b2232', padding: 14, boxSizing: 'border-box', boxShadow: '0 60px 120px rgba(0,0,0,.6)'})}>
            <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 14, background: C.dash, overflow: 'hidden', fontFamily: F, color: C.text}}>
              <div style={abs({left: 30, top: 22, fontSize: 24, fontWeight: 800})}>Visits · This week</div>
              <div style={abs({right: 30, top: 24, fontSize: 18, color: C.muted, fontWeight: 600})}>Bright Spark CRM</div>
              {COLS.map((c, i) => (
                <div key={c.n} style={abs({left: colX(i), top: 76, width: 270, bottom: 20, borderRadius: 18, background: i === 1 && mv > 0.5 ? 'rgba(34,197,94,.08)' : '#111a2d', border: `1px solid ${i === 1 && mv > 0.5 ? 'rgba(34,197,94,.5)' : C.border}`})}>
                  <div style={{padding: '14px 18px', fontSize: 18, fontWeight: 800, color: c.c, display: 'flex', alignItems: 'center', gap: 8}}><span style={{width: 10, height: 10, borderRadius: 10, background: c.c}} />{c.n}</div>
                </div>
              ))}
              <VisitCard state="booked" name="J. Kim · 7 Elm Rd" time="Wed 1:00 PM" style={{left: colX(0) + 10, top: 260}} />
              <VisitCard state="confirmed" name="M. Lopez · 19 Pine" time="Tue 8:00 AM" style={{left: colX(1) + 10, top: 260 + (mv > 0 ? 150 * Math.min(1, mv) : 0)}} />
              <VisitCard state="booked" name="R. Diaz · 3 Lake Dr" time="Thu 9:00 AM" style={{left: colX(2) + 10, top: 130, opacity: 0.6}} />
              <VisitCard state={mv > 0.5 ? 'confirmed' : 'booked'} style={{left: lerp(colX(0) + 10, colX(1) + 10, Math.min(1.05, mv)), top: lerp(130, 120, mv) - Math.sin(Math.PI * clamp(mv)) * 30, transform: `rotate(${Math.sin(Math.PI * clamp(mv)) * 4}deg) scale(${1 + 0.06 * Math.sin(Math.PI * clamp(mv))})`, zIndex: 5}} />
            </div>
          </div>
        </Float3D>
        <div style={abs({left: 140, top: 1012, width: 800, height: 34, borderRadius: '0 0 40px 40px', background: 'linear-gradient(180deg,#c9d1dc,#8a94a3)', boxShadow: '0 30px 50px rgba(0,0,0,.5)'})} />
        {/* no calls needed */}
        <div style={abs({left: 0, right: 0, top: 1130, display: 'flex', justifyContent: 'center'})}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '22px 34px', borderRadius: 28, background: C.card, border: `1px solid ${C.border}`, boxShadow: '0 30px 60px rgba(0,0,0,.45)', fontFamily: F, color: C.text, transform: `scale(${calls})`, opacity: clamp(calls * 2)}}>
            <div style={{position: 'relative', width: 64, height: 64, borderRadius: 64, background: 'rgba(239,68,68,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon n="phone" size={34} color={C.muted} /><div style={abs({left: 8, top: 30, width: 48, height: 5, borderRadius: 3, background: C.red, transform: 'rotate(-45deg)'})} /></div>
            <div style={{fontSize: 36, fontWeight: 800}}>No calls needed</div>
          </div>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

// ===== 9. Spotlight on the phone on a kitchen counter =====
export const S9: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const sweep = tween(f, 0, d * 0.45);
  const lit = tween(f, d * 0.4, d * 0.55);
  return (
    <AbsoluteFill style={{background: C.navy1}}>
      <Cam f={f} d={d} s0={1.0} s1={1.22} oy={1000}>
        <div style={abs({left: 0, top: 0, width: 1080, height: 900, background: 'linear-gradient(180deg,#17213a,#1e2a46)'})}>
          {Array.from({length: 40}).map((_, i) => <div key={i} style={abs({left: (i % 8) * 136, top: 520 + Math.floor(i / 8) * 76, width: 130, height: 70, borderRadius: 6, background: '#22304f', opacity: 0.6})} />)}
        </div>
        <div style={abs({left: -200, top: 880, width: 1480, height: 1100, background: 'linear-gradient(180deg,#e9edf3,#b9c2d0)', transform: 'perspective(900px) rotateX(55deg)', transformOrigin: '50% 0%', filter: 'brightness(.55)'})} />
        {/* coffee cup */}
        <div style={abs({left: 140, top: 900, width: 170, height: 190, borderRadius: '18px 18px 50px 50px', background: 'linear-gradient(90deg,#f8fafc,#cbd5e1)', boxShadow: '0 30px 40px rgba(0,0,0,.4)'})}><div style={abs({left: 0, top: 0, width: 170, height: 36, borderRadius: '50%', background: '#5a3a24', border: '6px solid #e2e8f0', boxSizing: 'border-box'})} /><div style={abs({left: 160, top: 50, width: 60, height: 80, borderRadius: 40, border: '14px solid #dfe5ee'})} /></div>
        {[0, 1].map((i) => <div key={i} style={abs({left: 190 + i * 44, top: 820 - ((f * 1.6 + i * 40) % 110), width: 16, height: 70, borderRadius: 20, background: 'rgba(255,255,255,.35)', filter: 'blur(6px)'})} />)}
        {/* phone lying on the counter */}
        <Float3D x={620} y={1120} w={330} h={680} rx={58} rz={-14} noCard>
          <div style={abs({inset: 0, borderRadius: 50, background: '#11151c', padding: 12, boxSizing: 'border-box', boxShadow: lit > 0 ? `0 0 ${120 * lit}px rgba(140,190,255,${0.7 * lit})` : '0 20px 40px rgba(0,0,0,.6)'})}>
            <div style={{width: '100%', height: '100%', borderRadius: 40, background: lit > 0 ? `linear-gradient(160deg, rgba(91,141,239,${lit}), rgba(30,40,80,${lit}))` : '#05070a', position: 'relative', overflow: 'hidden'}}>
              <div style={abs({left: 16, right: 16, top: 120, padding: 16, borderRadius: 20, background: `rgba(255,255,255,${0.92 * lit})`, fontFamily: F, opacity: lit})}>
                <div style={{fontSize: 14, color: '#475569', fontWeight: 700}}>MESSAGES · now</div>
                <div style={{fontSize: 20, fontWeight: 800, color: '#0f172a', marginTop: 4}}>Bright Spark Electric</div>
                <div style={{fontSize: 17, color: '#334155'}}>Dave is on the way 🚐</div>
              </div>
            </div>
          </div>
        </Float3D>
      </Cam>
      {/* spotlight sweep */}
      <AbsoluteFill style={{background: `linear-gradient(105deg, rgba(0,0,0,0) ${lerp(-30, 90, sweep)}%, rgba(255,255,255,.22) ${lerp(-20, 100, sweep)}%, rgba(0,0,0,0) ${lerp(-10, 110, sweep)}%)`, mixBlendMode: 'screen'}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 45% 35% at 57% 58%, rgba(0,0,0,0) 0%, rgba(4,8,16,${0.75 - 0.35 * lit}) 100%)`}} />
    </AbsoluteFill>
  );
};

// ===== 10. On the way, with photo + live map =====
const LiveMap: React.FC<{f: number}> = ({f}) => {
  const p = (f % 150) / 150;
  return (
    <div style={{alignSelf: 'flex-start', width: 296, height: 170, borderRadius: 20, overflow: 'hidden', position: 'relative', background: '#e8eef5', border: '1px solid #dbe2ea'}}>
      <svg width={296} height={170} style={{position: 'absolute'}}><path d="M0 120 L296 80 M70 0 L110 170 M210 0 L190 170" stroke="#fff" strokeWidth={14} /><path d="M30 140 L110 128 L190 116 L250 60" stroke={C.blue} strokeWidth={5} strokeDasharray="6 8" fill="none" /></svg>
      <div style={abs({left: lerp(10, 205, p), top: lerp(124, 66, p) - 14})}><Van size={52} /></div>
      <div style={abs({left: 238, top: 30})}><Pin color={C.green} size={40} /></div>
    </div>
  );
};
export const S10: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const e = EV(10, d);
  return (
    <AbsoluteFill>
      <NavyBG f={f} teal={1.2} />
      <Cam f={f} d={d} s0={1.05} s1={1.0} r0={2} r1={0}>
        <Phone x={540} y={860} w={560}>
          <PhoneScreen>
            <ChatScreen title="Bright Spark Electric" time="9:00">
              <Bubble from="system" k={pop(f, e.msg)} size={21}>Dave is on the way 🚐 Arriving in about 45 minutes.</Bubble>
              <div style={{alignSelf: 'flex-start', width: 296, borderRadius: 22, overflow: 'hidden', background: '#fff', border: '1px solid #e2e8f0', transform: `scale(${pop(f, e.msg + 14)})`, transformOrigin: '0 100%', fontFamily: F}}>
                <div style={{height: 150, background: 'linear-gradient(135deg,#7fb4ff,#2f5fb3)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><DaveAvatar size={120} ring="#fff" /></div>
                <div style={{padding: '12px 14px'}}><div style={{fontSize: 17, fontWeight: 800, color: '#0f172a'}}>Your electrician: Dave</div><div style={{fontSize: 14, color: '#64748b'}}>White van · Bright Spark Electric</div></div>
              </div>
              <div style={{transform: `scale(${pop(f, e.msg + 28)})`, transformOrigin: '0 100%'}}><LiveMap f={f} /></div>
            </ChatScreen>
          </PhoneScreen>
        </Phone>
      </Cam>
    </AbsoluteFill>
  );
};

// ===== 11. Can't make it → new times → slot filled =====
const SLOTS = ['Wed 9:00 AM', 'Thu 1:00 PM', 'Fri 11:00 AM'];
export const S11: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const e = EV(11, d);
  const picked = f >= e.tap;
  const openK = f >= e.open ? pop(f, e.open) : 0;
  const filled = f >= e.fill;
  const fillK = filled ? pop(f, e.fill, 30, 10, 160) : 0;
  return (
    <AbsoluteFill>
      <NavyBG f={f} green={fillK} />
      <Cam f={f} d={d} s0={1.0} s1={1.05} x0={-20} x1={20}>
        {/* team dashboard */}
        <Float3D x={310} y={560} w={540} h={520} ry={16} rz={-2} z={-60}>
          <div style={abs({inset: 0, padding: 26, boxSizing: 'border-box'})}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><div style={{fontSize: 24, fontWeight: 800}}>Team · Today</div><span style={{fontSize: 16, color: C.green, fontWeight: 700}}>● Live</span></div>
            {[['8:00', 'M. Lopez · 19 Pine', 'ok'], ['10:00', filled ? 'New: A. Brooks · 8 Birch' : 'T. Nguyen · 51 Main', 'slot'], ['1:00', 'J. Kim · 7 Elm Rd', 'ok'], ['3:00', 'R. Diaz · 3 Lake Dr', 'ok']].map(([t, n, s], i) => {
              const isSlot = s === 'slot';
              const bg = isSlot && filled ? 'rgba(34,197,94,.16)' : isSlot && openK > 0 ? `rgba(251,191,36,${0.12 + 0.1 * Math.sin(f / 3)})` : '#1b2742';
              const bd = isSlot && filled ? C.green : isSlot && openK > 0 ? C.amber : C.border;
              return (
                <div key={t} style={{marginTop: 16, height: 80, borderRadius: 16, background: bg, border: `1.5px solid ${bd}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 18px', transform: isSlot && filled ? `translateY(${(1 - fillK) * -40}px)` : undefined, boxShadow: isSlot && (filled || openK > 0) ? `0 0 24px ${filled ? C.green : C.amber}66` : undefined}}>
                  <span style={{fontSize: 20, fontWeight: 800, color: C.muted, width: 64}}>{t}</span>
                  <span style={{fontSize: 19, fontWeight: 700, flex: 1, color: isSlot && openK > 0 && !filled ? C.amber : C.text}}>{isSlot && openK > 0 && !filled ? 'Slot open' : n}</span>
                  {isSlot && filled && <span style={{fontSize: 18, fontWeight: 800, color: C.green}}>Filled ✓</span>}
                </div>
              );
            })}
          </div>
        </Float3D>
        <Phone x={760} y={1010} w={450} rot={2}>
          <PhoneScreen>
            <ChatScreen title="Bright Spark Electric" time="8:12" avatar={<div style={{width: 42, height: 42, borderRadius: 42, background: '#cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F, fontWeight: 800, color: '#334155'}}>TN</div>}>
              <Bubble from="system">Hi Tom! Reminder: Dave visits today at 10:00 AM 👋</Bubble>
              <Bubble from="customer" k={pop(f, e.reply)}>Can’t make it today, sorry!</Bubble>
              <Bubble from="system" k={pop(f, e.slots)}>No problem! Here are 3 new times 👇</Bubble>
              <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
                {SLOTS.map((s, i) => {
                  const k = pop(f, e.slots + 6 + i * 4); const sel = picked && i === 1;
                  return <div key={s} style={{padding: '13px 16px', borderRadius: 14, fontFamily: F, fontWeight: 700, fontSize: 18, background: sel ? C.blue : '#fff', color: sel ? '#fff' : '#1e293b', border: `1.5px solid ${sel ? C.blue : '#dbe2ea'}`, transform: `translateX(${(1 - k) * 200}px) scale(${sel ? 1 + 0.05 * Math.sin(Math.PI * tween(f, e.tap, e.tap + 8)) : 1})`, opacity: clamp(k * 2), display: 'flex', justifyContent: 'space-between'}}>{s}{sel && <span>✓</span>}</div>;
                })}
              </div>
              {picked && <Bubble from="customer" k={pop(f, e.tap + 6)}>Thursday works 👍</Bubble>}
            </ChatScreen>
          </PhoneScreen>
        </Phone>
      </Cam>
    </AbsoluteFill>
  );
};

// ===== 12. House after house: doors opened =====
const R2 = [[90, 1060], [90, 820], [380, 820], [380, 560], [700, 560], [700, 300], [900, 300]];
const HOUSES = [{p: 0.24, x: 90, y: 820}, {p: 0.5, x: 380, y: 560}, {p: 0.76, x: 700, y: 430}, {p: 1, x: 900, y: 300}];
export const S12: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const p = tween(f, 2, d * 0.8, 0, 1, (x) => x);
  const v = routeAt(R2, p);
  const done = HOUSES.filter((h) => p >= h.p).length;
  const count = Math.max(0, 6 - Math.floor(p * 6.6));
  return (
    <AbsoluteFill>
      <NavyBG f={f} green={0.6} />
      <Cam f={f} d={d} s0={1.0} s1={1.06} oy={700}>
        <MapScene f={f} d={d}>
          <RoutePath pts={R2} f={f} p={p} />
          {HOUSES.map((h, i) => {
            const ok = p >= h.p; const k = ok ? pop(f, Math.round(2 + h.p * (d * 0.8 - 2))) : 0;
            return (
              <React.Fragment key={i}>
                <div style={abs({left: h.x - 32, top: h.y - 62})}><Pin color={ok ? C.green : '#64748b'} size={64} /></div>
                {ok && <div style={abs({left: h.x - 20, top: h.y - 130, transform: `scale(${k})`, transformOrigin: '30% 100%'})}><Pill color={C.green} size={22} style={{color: '#04210f'}}>Door opened ✓</Pill></div>}
              </React.Fragment>
            );
          })}
          <div style={abs({left: v.x - 46, top: v.y - 30})}><Van size={92} flip={v.dir < 0} /></div>
        </MapScene>
        <div style={abs({left: 0, right: 0, top: 1300, display: 'flex', justifyContent: 'center'})}>
          <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '22px 34px', borderRadius: 28, background: C.card, border: `1px solid ${C.border}`, boxShadow: '0 30px 60px rgba(0,0,0,.5)', fontFamily: F}}>
            <div style={{fontSize: 26, color: C.muted, fontWeight: 700}}>Wasted trips this week</div>
            <div style={{fontSize: 64, fontWeight: 900, color: count === 0 ? C.green : C.amber, fontVariantNumeric: 'tabular-nums', minWidth: 50, textAlign: 'center'}}>{count}</div>
          </div>
        </div>
        {done > 0 && null}
      </Cam>
    </AbsoluteFill>
  );
};

// ===== 13. Other trades =====
const TRADES: {k: 'spray' | 'wrench' | 'bug' | 'clip'; l: string; c: string}[] = [{k: 'spray', l: 'Cleaners', c: '#38bdf8'}, {k: 'wrench', l: 'Plumbers', c: '#94a3b8'}, {k: 'bug', l: 'Pest Control', c: C.green}, {k: 'clip', l: 'Home Inspectors', c: C.amber}];
export const S13: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const e = EV(13, d);
  const at = [e.c1, e.c2, e.c3, e.c4];
  return (
    <AbsoluteFill>
      <NavyBG f={f} />
      <Cam f={f} d={d} s0={1.04} s1={1.0} r0={-2} r1={0}>
        {TRADES.map((t, i) => {
          const k = pop(f, at[i], 30, 12, 130);
          const x = 290 + (i % 2) * 500, y = 640 + Math.floor(i / 2) * 470;
          return (
            <Float3D key={t.l} x={x} y={y} w={440} h={400} ry={lerp(-90, (i % 2 ? -6 : 6), Math.min(1, k))} rx={4} s={0.8 + 0.2 * Math.min(1, k)} style={{opacity: clamp(k * 3)}}>
              <div style={abs({inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26, background: `radial-gradient(circle at 50% 30%, ${t.c}22, rgba(0,0,0,0) 70%)`})}>
                <div style={{width: 150, height: 150, borderRadius: 40, background: '#1b2742', border: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 40px ${t.c}44`}}><TradeIcon kind={t.k} size={100} /></div>
                <div style={{fontSize: 38, fontWeight: 800}}>{t.l}</div>
                <div style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: 18, color: C.green, fontWeight: 700}}><CheckDot size={22} />No-show system</div>
              </div>
            </Float3D>
          );
        })}
      </Cam>
    </AbsoluteFill>
  );
};

// ===== 14. 29 Automation Systems → Comment SALES =====
const SYS = ['No-show system', 'Missed-call text back', 'Review requests', 'Quote follow-up', 'Invoice reminders', 'Referral loop', 'Seasonal check-ups', 'Warranty reminders', 'Booking widget', 'Job photo reports', 'Maintenance plans', 'Win-back texts'];
export const S14: React.FC<SP> = ({d}) => {
  const f = useCurrentFrame();
  const e = EV(14, d);
  const card = pop(f, 2, 30, 14, 120);
  const sales = pop(f, e.sales, 30, 11, 150);
  return (
    <AbsoluteFill>
      <NavyBG f={f} teal={1.3} />
      <Cam f={f} d={d} s0={1.0} s1={1.08} oy={800}>
        {/* blurred rows scrolling behind */}
        <div style={abs({left: 120, top: 200, width: 840, height: 1200, overflow: 'hidden', filter: 'blur(5px)', opacity: 0.55, maskImage: 'linear-gradient(180deg, transparent, #000 20%, #000 80%, transparent)', WebkitMaskImage: 'linear-gradient(180deg, transparent, #000 20%, #000 80%, transparent)'})}>
          <div style={{transform: `translateY(${-((f * 3) % 1200)}px)`}}>
            {[...SYS, ...SYS, ...SYS, ...SYS].map((s, i) => (
              <div key={i} style={{height: 92, margin: '0 0 14px', borderRadius: 20, background: C.card, border: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 26px', fontFamily: F, fontSize: 28, fontWeight: 700, color: C.text}}>
                <span style={{color: C.teal}}>{String((i % 29) + 1).padStart(2, '0')}</span>{s.replace('Referral loop')}
              </div>
            ))}
          </div>
        </div>
        <Float3D x={540} y={760} w={800} h={420} rx={8} s={card} style={{opacity: clamp(card * 2)}}>
          <div style={abs({inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(circle at 50% 0%, rgba(45,212,191,.22), rgba(0,0,0,0) 70%)'})}>
            <div style={{fontSize: 170, fontWeight: 900, letterSpacing: -6, lineHeight: 1, background: `linear-gradient(180deg, #ffffff, ${C.teal})`, WebkitBackgroundClip: 'text', color: 'transparent'}}>29</div>
            <div style={{fontSize: 46, fontWeight: 800, marginTop: 10}}>Automation Systems</div>
            <div style={{fontSize: 22, color: C.muted, marginTop: 10, fontWeight: 600}}>you can sell to local businesses</div>
          </div>
        </Float3D>
        <div style={abs({left: 0, right: 0, top: 1150, textAlign: 'center', fontFamily: F, fontWeight: 900, fontSize: 104, color: '#fff', letterSpacing: -2, opacity: clamp(sales * 2), transform: `scale(${0.8 + 0.2 * sales})`, textShadow: '0 10px 40px rgba(0,0,0,.6)'})}>
          Comment <span style={{color: C.yellow, textShadow: '0 0 40px rgba(250,204,21,.6)'}}>SALES</span>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

export const NS_SCENES: Record<number, React.FC<SP>> = {1: S1, 2: S2, 3: S3, 4: S4, 5: S5, 6: S6, 7: S7, 8: S8, 9: S9, 10: S10, 11: S11, 12: S12, 13: S13, 14: S14};
/** Transition into each scene. */
export const TRANSITION: Record<number, 'zoom' | 'whip' | 'slide' | 'glow' | 'cut'> = {1: 'zoom', 2: 'whip', 3: 'zoom', 4: 'slide', 5: 'glow', 6: 'zoom', 7: 'whip', 8: 'zoom', 9: 'glow', 10: 'zoom', 11: 'slide', 12: 'whip', 13: 'zoom', 14: 'glow'};
export {random};
