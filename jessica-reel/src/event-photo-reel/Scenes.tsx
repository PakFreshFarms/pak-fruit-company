import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {Phone, SCREEN_H, SCREEN_W, StatusBar} from '../shared/Phone';
import {clamp, easeOut, lerp, pop, tween} from '../shared/motion';
import {Thumb} from '../real-estate-reel/Characters';
import {Guest} from './People';
import {Bokeh, Candle, Confetti, Crowd, CrowdPhoto, EventPhoto, GOLD, Logo, QR, Rose, StringLights} from './World';

type SP = {d: number};
const abs = (s: React.CSSProperties): React.CSSProperties => ({position: 'absolute', ...s});
export const REVEAL_AT = 15; // frames into scene 5 when the gallery appears (beat drop)
export const FLASH_AT = 0.42; // fraction of scene 4 when the selfie flash fires

/** Handheld camera: gentle drift + push-in. */
const Hand: React.FC<{f: number; d: number; s0?: number; s1?: number; ox?: number; oy?: number; amp?: number; children: React.ReactNode}> = ({f, d, s0 = 1, s1 = 1.07, ox = 540, oy = 860, amp = 1, children}) => {
  const k = tween(f, 0, d);
  const x = (Math.sin(f / 17) * 5 + Math.sin(f / 7.3) * 1.6) * amp, y = (Math.cos(f / 19) * 4 + Math.sin(f / 5.9) * 1.2) * amp, r = Math.sin(f / 23) * 0.35 * amp;
  return <AbsoluteFill style={{transform: `translate(${x}px,${y}px) rotate(${r}deg) scale(${lerp(s0, s1, k)})`, transformOrigin: `${ox}px ${oy}px`}}>{children}</AbsoluteFill>;
};
/** Quick zoom-blur in for an internal cut. */
const Cut: React.FC<{f: number; at: number; children: React.ReactNode}> = ({f, at, children}) => {
  const k = tween(f, at, at + 5, 0, 1, easeOut);
  return <AbsoluteFill style={{transform: `scale(${1.06 - 0.06 * k})`, filter: k < 1 ? `blur(${(1 - k) * 10}px)` : undefined}}>{children}</AbsoluteFill>;
};
const Grade: React.FC<{cool?: boolean; warm?: number}> = ({cool, warm = 1}) => (
  <>
    <AbsoluteFill style={{background: cool ? 'linear-gradient(180deg, rgba(40,70,120,.28), rgba(10,20,40,.35))' : `linear-gradient(160deg, rgba(255,170,80,${0.16 * warm}) 0%, rgba(255,120,60,0) 45%, rgba(120,40,20,${0.12 * warm}) 100%)`, mixBlendMode: cool ? 'multiply' : 'soft-light', pointerEvents: 'none'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 78% 62% at 50% 44%, rgba(0,0,0,0) 55%, rgba(10,5,2,.5) 100%)', pointerEvents: 'none'}} />
  </>
);
const ReceptionBG: React.FC<{f: number; cool?: boolean; blur?: number; crowd?: boolean}> = ({f, cool, blur = 12, crowd = true}) => (
  <AbsoluteFill style={{background: cool ? 'linear-gradient(180deg,#1a1d2a,#2a2230)' : 'linear-gradient(180deg,#2a1710 0%,#6a3a20 55%,#2a1510 100%)', filter: cool ? 'saturate(.55) brightness(.75)' : undefined}}>
    <StringLights f={f} blur={blur * 0.5} rows={[{y: 140, sag: 110}, {y: 330, sag: 80}]} />
    {crowd && <Crowd f={f} y={1380} n={8} scale={0.95} blur={blur} dark={cool ? '#15161f' : '#3a1f14'} />}
    <Bokeh f={f} blur={blur} warm={cool ? 0.5 : 1} />
  </AbsoluteFill>
);

// ---------- phone screens (390 x 812 logical) ----------
const AlbumScreen: React.FC<{off: number; blur?: number}> = ({off, blur = 0}) => (
  <AbsoluteFill style={{background: '#fff'}}>
    <div style={abs({left: 0, top: 120 - (off % 136), width: SCREEN_W, filter: blur ? `blur(${blur}px)` : undefined})}>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2}}>
        {Array.from({length: 24}).map((_, i) => <CrowdPhoto key={i} v={i + Math.floor(off / 136) * 3} w={129} h={134} />)}
      </div>
    </div>
    <div style={abs({left: 0, top: 0, width: SCREEN_W, height: 120, background: 'rgba(255,255,255,.96)', borderBottom: '1px solid #eee'})}>
      <StatusBar time="11:42" />
      <div style={abs({left: 20, top: 62, fontFamily: 'Inter', fontWeight: 800, fontSize: 22, color: '#111'})}>Wedding · Shared album</div>
      <div style={abs({left: 20, top: 92, fontFamily: 'Inter', fontWeight: 500, fontSize: 14, color: '#777'})}>2,148 photos · 63 people</div>
    </div>
  </AbsoluteFill>
);
const GroupPhotoScreen: React.FC<{zoom: number}> = ({zoom}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <div style={abs({left: 0, top: 190, width: SCREEN_W, height: 430, overflow: 'hidden'})}>
      <div style={abs({left: 0, top: 0, width: SCREEN_W, height: 430, transform: `scale(${zoom})`, transformOrigin: '62% 46%', background: 'linear-gradient(170deg,#5a3a26,#c98a52)'})}>
        {Array.from({length: 26}).map((_, i) => { const row = Math.floor(i / 9), x = 20 + (i % 9) * 42 + row * 12, y = 120 + row * 70; return <div key={i} style={abs({left: x, top: y, width: 26, height: 26, borderRadius: 26, background: ['#f1c7a3', '#d99a74', '#a86d4a', '#f7d6bf'][i % 4], boxShadow: `0 26px 0 10px ${['#2b3a55', '#6a2f3a', '#e9e3d6', '#3a2a22', '#0b7a55'][i % 5]}`})} />; })}
      </div>
    </div>
    <StatusBar time="11:43" dark />
  </AbsoluteFill>
);
const ChatFlood: React.FC<{f: number}> = ({f}) => {
  const n = Math.min(14, Math.floor(f / 2.2));
  return (
    <AbsoluteFill style={{background: '#efeae2'}}>
      <div style={abs({left: 0, bottom: 70, width: SCREEN_W, display: 'flex', flexDirection: 'column', gap: 8, padding: '0 14px', boxSizing: 'border-box'})}>
        {Array.from({length: n}).map((_, i) => (
          <div key={i} style={{alignSelf: i % 3 === 1 ? 'flex-end' : 'flex-start', borderRadius: 14, overflow: 'hidden', border: '4px solid #fff', boxShadow: '0 1px 2px rgba(0,0,0,.15)', display: 'flex', gap: 3, background: '#fff'}}>
            {[0, 1].map((j) => <CrowdPhoto key={j} v={i * 2 + j + 40} w={96} h={78} />)}
          </div>
        ))}
      </div>
      <div style={abs({left: 0, top: 0, width: SCREEN_W, height: 120, background: '#f6f6f6', borderBottom: '1px solid #ddd'})}>
        <StatusBar time="11:44" />
        <div style={abs({left: 20, top: 64, fontFamily: 'Inter', fontWeight: 800, fontSize: 20, color: '#111'})}>Wedding Squad 💍</div>
        <div style={abs({left: 20, top: 92, fontFamily: 'Inter', fontSize: 14, color: '#777'})}>Dani sent 48 photos</div>
      </div>
      <div style={abs({right: 16, top: 70, padding: '6px 12px', borderRadius: 20, background: '#ef4444', color: '#fff', fontFamily: 'Inter', fontWeight: 800, fontSize: 16})}>+{120 + n * 17}</div>
    </AbsoluteFill>
  );
};
const ScanScreen: React.FC<{f: number; ok: number}> = ({f, ok}) => (
  <AbsoluteFill style={{background: '#2a1a10'}}>
    <div style={abs({inset: 0, background: 'radial-gradient(circle at 50% 45%, #f2e6d6 0%, #b08a64 60%, #3a2414 100%)', filter: 'blur(2px)'})} />
    <div style={abs({left: 85, top: 240, transform: 'rotate(-4deg)'})}><QR size={220} /></div>
    {[[70, 225, 1, 1], [320, 225, -1, 1], [70, 475, 1, -1], [320, 475, -1, -1]].map(([x, y, dx, dy], i) => <div key={i} style={abs({left: x - (dx < 0 ? 40 : 0), top: y - (dy < 0 ? 40 : 0), width: 40, height: 40, borderLeft: dx > 0 ? `6px solid ${GOLD}` : undefined, borderRight: dx < 0 ? `6px solid ${GOLD}` : undefined, borderTop: dy > 0 ? `6px solid ${GOLD}` : undefined, borderBottom: dy < 0 ? `6px solid ${GOLD}` : undefined, borderRadius: 6})} />)}
    {ok < 1 && <div style={abs({left: 76, top: 230 + ((f * 9) % 240), width: 238, height: 4, background: GOLD, boxShadow: `0 0 16px ${GOLD}`})} />}
    <div style={abs({left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', opacity: ok, transform: `scale(${0.8 + 0.2 * ok})`})}>
      <div style={{padding: '12px 22px', borderRadius: 30, background: 'rgba(255,255,255,.95)', fontFamily: 'Inter', fontWeight: 800, fontSize: 19, color: '#0b7a55'}}>✓ Event found · Ava &amp; Leo’s Wedding</div>
    </div>
    <StatusBar time="11:46" dark />
  </AbsoluteFill>
);
const SelfieScreen: React.FC<{f: number}> = ({f}) => {
  const scan = (f % 30) / 30;
  return (
    <AbsoluteFill style={{background: '#3a2016'}}>
      <ReceptionBG f={f} blur={14} crowd={false} />
      <div style={abs({left: -5, top: 120})}><Guest id="sf" mood="smile" width={400} look={0} t={f} /></div>
      {[[80, 150, 1, 1], [310, 150, -1, 1], [80, 440, 1, -1], [310, 440, -1, -1]].map(([x, y, dx, dy], i) => <div key={i} style={abs({left: x - (dx < 0 ? 46 : 0), top: y - (dy < 0 ? 46 : 0), width: 46, height: 46, borderLeft: dx > 0 ? '5px solid #2fd39a' : undefined, borderRight: dx < 0 ? '5px solid #2fd39a' : undefined, borderTop: dy > 0 ? '5px solid #2fd39a' : undefined, borderBottom: dy < 0 ? '5px solid #2fd39a' : undefined, borderRadius: 8, boxShadow: '0 0 12px rgba(47,211,154,.5)'})} />)}
      <div style={abs({left: 86, top: 156 + scan * 280, width: 218, height: 3, background: '#2fd39a', boxShadow: '0 0 14px #2fd39a'})} />
      <div style={abs({left: 0, right: 0, top: 620, textAlign: 'center', fontFamily: 'Inter', fontWeight: 700, fontSize: 20, color: '#fff', textShadow: '0 2px 8px rgba(0,0,0,.5)'})}>Finding you in 2,148 photos…</div>
      <div style={abs({left: 155, top: 690, width: 80, height: 80, borderRadius: 80, border: '6px solid #fff', boxSizing: 'border-box'})}><div style={abs({inset: 6, borderRadius: 60, background: '#fff'})} /></div>
    </AbsoluteFill>
  );
};
const GalleryScreen: React.FC<{f: number; reveal: number; off?: number; open?: number; saved?: number}> = ({f, reveal, off = 0, open = 0, saved = 0}) => {
  const loading = f < reveal;
  return (
    <AbsoluteFill style={{background: '#fbf8f4'}}>
      {loading ? (
        <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
          <svg width={110} height={110} style={{transform: `rotate(${f * 14}deg)`}}><circle cx={55} cy={55} r={44} fill="none" stroke="#efe6da" strokeWidth={10} /><circle cx={55} cy={55} r={44} fill="none" stroke={GOLD} strokeWidth={10} strokeLinecap="round" strokeDasharray="90 300" /></svg>
          <div style={{marginTop: 26, fontFamily: 'Inter', fontWeight: 700, fontSize: 20, color: '#6b5a4a'}}>Finding your photos…</div>
        </AbsoluteFill>
      ) : (
        <>
          <div style={abs({left: 0, top: 128 - off, width: SCREEN_W, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, padding: '0 8px', boxSizing: 'border-box'})}>
            {Array.from({length: 10}).map((_, i) => {
              const k = pop(f, reveal + i * 2.5, 30, 12, 160);
              return <div key={i} style={{borderRadius: 14, overflow: 'hidden', transform: `scale(${0.6 + 0.4 * k}) translateY(${(1 - k) * 30}px)`, opacity: clamp(k * 1.5), boxShadow: '0 6px 16px rgba(80,50,20,.18)'}}><EventPhoto kind={i} w={183} h={i % 3 === 0 ? 240 : 200} f={f} /></div>;
            })}
          </div>
          <div style={abs({left: 0, top: 0, width: SCREEN_W, height: 122, background: 'rgba(251,248,244,.97)'})}>
            <StatusBar time="11:47" />
            <div style={abs({left: 20, top: 60, fontFamily: 'Inter', fontWeight: 800, fontSize: 24, color: '#1a1410'})}>Your photos ✨</div>
            <div style={abs({left: 20, top: 92, fontFamily: 'Inter', fontWeight: 600, fontSize: 14, color: '#0b7a55'})}>47 photos of you · only visible to you</div>
          </div>
          {open > 0 && (
            <AbsoluteFill style={{background: `rgba(0,0,0,${0.92 * open})`}}>
              <div style={abs({left: lerp(8, 0, open), top: lerp(128, 150, open), width: lerp(183, SCREEN_W, open), height: lerp(240, 520, open), overflow: 'hidden', borderRadius: lerp(14, 0, open)})}><EventPhoto kind={2} w={SCREEN_W} h={520} f={f} /></div>
              <div style={abs({left: 30, right: 30, top: 700, height: 60, borderRadius: 30, background: saved > 0 ? '#0b7a55' : GOLD, opacity: open, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 21, color: saved > 0 ? '#fff' : '#3a2410', transform: `scale(${1 - 0.06 * Math.sin(Math.PI * clamp(saved * 3))})`})}>{saved > 0 ? '✓ Saved to Photos' : '⬇  Download'}</div>
            </AbsoluteFill>
          )}
        </>
      )}
    </AbsoluteFill>
  );
};
const Sparkles: React.FC<{f: number; at: number; cx: number; cy: number; n?: number}> = ({f, at, cx, cy, n = 26}) => (
  <>
    {Array.from({length: n}).map((_, i) => {
      const t = (f - at - random(`sk${i}`) * 20) / 45;
      if (t < 0 || t > 1) return null;
      const a = random(`sa${i}`) * Math.PI * 2, r = 120 + random(`sr${i}`) * 320;
      const x = cx + Math.cos(a) * r * t, y = cy + Math.sin(a) * r * t * 0.8 - t * 140;
      const s = (10 + random(`ss${i}`) * 18) * Math.sin(Math.PI * t);
      return <div key={i} style={abs({left: x - s / 2, top: y - s / 2, width: s, height: s, background: GOLD, clipPath: 'polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%)', filter: 'drop-shadow(0 0 6px rgba(255,220,140,.9))'})} />;
    })}
  </>
);

// ---------- on-screen text ----------
const HL = /(2,000|3 you're|YOUR|Instantly\.|✨)/;
export const OnText: React.FC<{f: number; text: string; at?: number; y?: number; size?: number}> = ({f, text, at = 4, y = 1500, size = 66}) => {
  const words = text.split(' ');
  return (
    <>
    <div style={abs({left: -100, right: -100, top: y - 230, height: 460, background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(10,6,4,.55) 0%, rgba(10,6,4,0) 100%)', opacity: clamp(pop(f, at, 30, 20, 120)), pointerEvents: 'none'})} />
    <div style={abs({left: 40, right: 40, top: y - 150, height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', alignContent: 'center', textAlign: 'center', gap: '0 16px'})}>
      {words.map((w, i) => {
        const k = pop(f, at + i * 1.6, 30, 14, 170);
        return <span key={i} style={{display: 'inline-block', fontFamily: 'Inter', fontWeight: 800, fontSize: size, lineHeight: 1.18, letterSpacing: -1, color: HL.test(w) ? GOLD : '#fff', opacity: clamp(k * 1.4), transform: `translateY(${(1 - k) * 30}px)`, textShadow: '0 4px 24px rgba(0,0,0,.55), 0 2px 6px rgba(0,0,0,.5)'}}>{w}</span>;
      })}
    </div>
    </>
  );
};

// ================= SCENES =================
export const S1: React.FC<SP & {text: string}> = ({d, text}) => {
  const f = useCurrentFrame();
  const swipe = (f % 9) / 9;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(900px 1200px at 50% 45%, #1c2436 0%, #0a0d14 70%)'}}>
      <Hand f={f} d={d} s0={1.05} s1={1.14} amp={2}>
        <div style={abs({left: -120, top: 1220, width: 700, height: 700, borderRadius: '50%', background: 'linear-gradient(140deg,#1fa77a,#05493a 70%)', filter: 'blur(18px)', opacity: 0.8})} />
        <div style={abs({left: 540 - 460, top: 820 - 460, width: 920, height: 920, borderRadius: 920, background: 'radial-gradient(circle, rgba(140,180,255,.30) 0%, rgba(0,0,0,0) 62%)'})} />
        <Phone x={540} y={800} w={560} rot={6}>
          <AlbumScreen off={f * 46} blur={2.5} />
        </Phone>
        <Thumb x={lerp(740, 700, swipe)} y={lerp(1180, 860, swipe)} rot={-18} scale={0.72} />
      </Hand>
      <Grade cool />
      <OnText f={f} text={text} at={3} y={1520} size={64} />
    </AbsoluteFill>
  );
};
export const S2: React.FC<SP & {text: string}> = ({d, text}) => {
  const f = useCurrentFrame();
  const c1 = Math.round(d * 0.32), c2 = Math.round(d * 0.62), c3 = Math.round(d * 0.84);
  return (
    <AbsoluteFill style={{background: '#14151c'}}>
      {f < c1 && (
        <Hand f={f} d={c1} s0={1.0} s1={1.06} oy={900}>
          <ReceptionBG f={f} cool />
          <div style={abs({left: 140, top: 560})}><Guest id="g2a" pose="phone" mood="frown" lookY={7} width={800 / 1.4 * 1.0} t={f} phoneGlow={1} /></div>
          <div style={abs({left: 0, top: 1350, width: 1080, height: 600, background: 'linear-gradient(180deg,#d9d3cc,#9a948e)', filter: 'brightness(.6)'})} />
        </Hand>
      )}
      {f >= c1 && f < c2 && (
        <Cut f={f} at={c1}>
          <Hand f={f - c1} d={c2 - c1} s0={1.0} s1={1.05}>
            <ReceptionBG f={f} cool blur={20} />
            <div style={abs({left: -260, top: 900, width: 620, height: 900, borderRadius: '50%', background: 'linear-gradient(160deg,#3a2418,#140c08)', filter: 'blur(14px)'})} />
            <Phone x={600} y={790} w={600} rot={-4}><GroupPhotoScreen zoom={lerp(1, 2.6, tween(f, c1 + 4, c2 - 6))} /></Phone>
            {[-1, 1].map((s) => { const sp = tween(f, c1 + 4, c2 - 6); return <div key={s} style={abs({left: 640 + s * lerp(30, 120, sp) - 34, top: 780 + s * lerp(20, 90, sp) - 34, width: 68, height: 68, borderRadius: 68, background: 'radial-gradient(circle at 40% 35%, #fbe3d3, #e2a983)', boxShadow: '0 10px 20px rgba(0,0,0,.35)', opacity: 0.95})} />; })}
          </Hand>
        </Cut>
      )}
      {f >= c2 && f < c3 && (
        <Cut f={f} at={c2}>
          <Hand f={f - c2} d={c3 - c2} s0={1.02} s1={1.08}>
            <ReceptionBG f={f} cool blur={20} />
            <Phone x={540} y={790} w={600} rot={3}><ChatFlood f={f - c2} /></Phone>
          </Hand>
        </Cut>
      )}
      {f >= c3 && (
        <Cut f={f} at={c3}>
          <Hand f={f - c3} d={d - c3} s0={1.08} s1={1.12} oy={800}>
            <ReceptionBG f={f} cool />
            <div style={abs({left: 140, top: 560 + tween(f, c3, d) * 18})}><Guest id="g2d" pose="phone" mood="sigh" width={571} t={f} tilt={-3} /></div>
          </Hand>
        </Cut>
      )}
      <Grade cool />
      <OnText f={f} text={text} at={4} />
    </AbsoluteFill>
  );
};
export const S3: React.FC<SP & {text: string}> = ({d, text}) => {
  const f = useCurrentFrame();
  const c = Math.round(d * 0.6);
  return (
    <AbsoluteFill style={{background: '#2a1710'}}>
      {f < c ? (
        <Hand f={f} d={c} s0={1.0} s1={1.1} oy={1000}>
          <AbsoluteFill style={{background: 'linear-gradient(180deg,#3a2012 0%,#7a4a2a 45%,#f3e8dc 46%,#e8d9c6 100%)'}} />
          <Bokeh f={f} blur={16} bottom={820} />
          <Candle x={180} y={1150} f={f} h={230} />
          <Candle x={900} y={1100} f={f} h={180} />
          <Candle x={760} y={1230} f={f} h={120} s={0.9} />
          <Rose x={110} y={1300} r={70} /><Rose x={230} y={1350} r={56} /><Rose x={960} y={1300} r={64} /><Rose x={860} y={1380} r={50} />
          {/* place card */}
          <div style={abs({left: 380, top: 960, width: 320, height: 400, borderRadius: 14, background: 'linear-gradient(180deg,#ffffff,#f4efe8)', boxShadow: '0 30px 60px rgba(60,30,10,.35)', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 34, boxSizing: 'border-box', transform: 'perspective(900px) rotateX(10deg)'})}>
            <div style={{fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 30, color: '#6b4a2e'}}>Ava &amp; Leo</div>
            <div style={{margin: '18px 0', padding: 10, background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,.08)'}}><QR size={190} /></div>
            <div style={{fontFamily: 'Inter', fontWeight: 700, fontSize: 18, letterSpacing: 2, color: '#8a6a4a'}}>FIND YOUR PHOTOS</div>
          </div>
          {/* phone hovering to scan */}
          <div style={abs({left: 0, top: lerp(-500, 0, tween(f, 2, 22, 0, 1, easeOut))})}>
            <Phone x={560} y={560} w={420} rot={-6} glow="rgba(255,210,140,.35)"><ScanScreen f={f} ok={tween(f, c - 22, c - 12)} /></Phone>
          </div>
        </Hand>
      ) : (
        <Cut f={f} at={c}>
          <Hand f={f - c} d={d - c} s0={1.04} s1={1.1} oy={760}>
            <ReceptionBG f={f} />
            <div style={abs({left: 140, top: 560})}><Guest id="g3" mood="curious" look={0.6} lookY={-4} width={800} t={f} tilt={4} /></div>
          </Hand>
        </Cut>
      )}
      <Grade />
      <OnText f={f} text={text} at={4} size={96} />
    </AbsoluteFill>
  );
};
export const S4: React.FC<SP & {text: string}> = ({d, text}) => {
  const f = useCurrentFrame();
  const flash = Math.round(d * FLASH_AT), c = Math.round(d * 0.66);
  const fl = f >= flash ? Math.exp(-(f - flash) / 4) : 0;
  return (
    <AbsoluteFill style={{background: '#2a1710'}}>
      {f < c ? (
        <Hand f={f} d={c} s0={1.0} s1={1.05} oy={800} amp={0.6}>
          <ReceptionBG f={f / 2} blur={16} />
          <div style={abs({left: 120, top: 520})}><Guest id="g4" pose="selfie" k={tween(f, 0, 14, 0, 1, easeOut)} mood={f > flash - 6 ? 'laugh' : 'smile'} look={0.5} lookY={-6} width={820} t={f / 2} tilt={-4} /></div>
          <AbsoluteFill style={{background: `radial-gradient(circle at 78% 30%, rgba(255,255,255,${0.95 * fl}) 0%, rgba(255,240,220,${0.5 * fl}) 30%, rgba(0,0,0,0) 65%)`}} />
        </Hand>
      ) : (
        <Cut f={f} at={c}>
          <Hand f={f - c} d={d - c} s0={1.0} s1={1.06}>
            <ReceptionBG f={f} blur={22} />
            <Phone x={540} y={820} w={560} rot={-3} glow="rgba(47,211,154,.35)"><SelfieScreen f={f} /></Phone>
          </Hand>
        </Cut>
      )}
      <Grade />
      <OnText f={f} text={text} at={4} size={96} />
    </AbsoluteFill>
  );
};
export const S5: React.FC<SP & {text: string}> = ({d, text}) => {
  const f = useCurrentFrame();
  const glowK = tween(f, REVEAL_AT - 2, REVEAL_AT + 8) * (0.7 + 0.3 * Math.sin(f / 6));
  return (
    <AbsoluteFill style={{background: '#2a1710'}}>
      <Hand f={f} d={d} s0={1.0} s1={1.09} oy={820}>
        <ReceptionBG f={f} blur={22} />
        <div style={abs({left: 540 - 520, top: 820 - 620, width: 1040, height: 1240, borderRadius: '50%', background: `radial-gradient(ellipse, rgba(255,214,140,${0.55 * glowK}) 0%, rgba(0,0,0,0) 60%)`})} />
        <Phone x={600} y={800} w={570} rot={-3} glow={`rgba(255,210,130,${0.6 * glowK})`}><GalleryScreen f={f} reveal={REVEAL_AT} /></Phone>
        <Sparkles f={f} at={REVEAL_AT} cx={600} cy={760} />
        {/* her shoulder + hair in the foreground (over-the-shoulder) */}
        <div style={abs({left: -330, top: 820, width: 640, height: 1100, borderRadius: '50%', background: 'linear-gradient(160deg,#3a261c,#120a07)', filter: 'blur(10px)'})} />
        <div style={abs({left: -200, top: 1380, width: 700, height: 600, borderRadius: '50%', background: 'radial-gradient(circle at 60% 30%, #f3c9ab, #b97b58)', filter: 'blur(12px)'})} />
        <div style={abs({left: 120, top: 1330, width: 14, height: 300, background: '#0b7a55', transform: 'rotate(18deg)', filter: 'blur(6px)'})} />
      </Hand>
      <Grade warm={1.3} />
      <OnText f={f} text={text} at={REVEAL_AT + 2} />
    </AbsoluteFill>
  );
};
export const S6: React.FC<SP & {text: string}> = ({d, text}) => {
  const f = useCurrentFrame();
  const c = Math.round(d * 0.5);
  const tapAt = Math.round(c * 0.35), dlAt = Math.round(c * 0.72);
  return (
    <AbsoluteFill style={{background: '#2a1710'}}>
      {f < c ? (
        <Hand f={f} d={c} s0={1.0} s1={1.05} oy={800}>
          <ReceptionBG f={f} blur={22} />
          <Phone x={540} y={800} w={570} rot={2}><GalleryScreen f={f} reveal={-30} off={lerp(0, 160, tween(f, 0, tapAt))} open={tween(f, tapAt, tapAt + 8, 0, 1, easeOut)} saved={tween(f, dlAt, dlAt + 4)} /></Phone>
          {(f < tapAt + 4 || (f > dlAt - 10 && f < dlAt + 8)) && <Thumb x={f < tapAt + 4 ? 440 : 600} y={f < tapAt + 4 ? 470 : 1100} press={f < tapAt + 4 ? tween(f, tapAt - 4, tapAt) : tween(f, dlAt - 4, dlAt)} scale={0.45} />}
        </Hand>
      ) : (
        <Cut f={f} at={c}>
          <Hand f={f - c} d={d - c} s0={1.02} s1={1.08} oy={900}>
            <ReceptionBG f={f} />
            <div style={abs({left: 560, top: 620})}><Guest id="g6f" friend mood={f - c < 14 ? 'gasp' : 'laugh'} look={-0.7} width={560} t={f} tilt={-4} /></div>
            <div style={abs({left: -40, top: 600})}><Guest id="g6" pose="show" mood="laugh" look={0.7} width={600} t={f} tilt={5} /></div>
            <div style={abs({left: 0, top: 0})}><Phone x={500} y={1180} w={200} rot={-12}><GalleryScreen f={f} reveal={-30} /></Phone></div>
            <Sparkles f={f} at={c + 6} cx={520} cy={900} n={14} />
          </Hand>
        </Cut>
      )}
      <Grade />
      <OnText f={f} text={text} at={4} size={50} />
    </AbsoluteFill>
  );
};
export const S7: React.FC<SP & {text: string}> = ({d}) => {
  const f = useCurrentFrame();
  const logo = pop(f, 12, 30, 14, 120);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#120a14 0%,#2a1418 40%,#5a2e1c 75%,#2a140c 100%)'}}>
      <Hand f={f} d={d} s0={1.22} s1={1.0} oy={1000} amp={0.7}>
        <StringLights f={f} rows={[{y: 560, sag: 120}, {y: 700, sag: 100}, {y: 840, sag: 80}]} bulb={10} />
        <Bokeh f={f} blur={14} top={560} bottom={1500} n={26} />
        <Crowd f={f} y={1560} n={10} scale={1.05} blur={3} dark="#2a160e" seed="fa" />
        <div style={abs({left: 250, top: 820})}><Guest id="g7" pose="dance" mood="laugh" k={tween(f, 0, 12)} width={580} t={f} tilt={Math.sin(f / 9) * 4} /></div>
        <Crowd f={f + 20} y={1980} n={7} scale={1.35} blur={8} dark="#1a0c07" seed="fb" />
        <Confetti f={f} />
      </Hand>
      <Grade warm={1.2} />
      {/* clean space at the top for the logo */}
      <div style={abs({left: 0, right: 0, top: 260, display: 'flex', justifyContent: 'center', transform: `translateY(${(1 - logo) * -30}px)`})}><Logo size={0.82} k={logo} /></div>
      <OnText f={f} text="Every guest finds their moments 📸" at={18} y={1440} size={50} />
      <OnText f={f} text="Link in bio" at={34} y={1560} size={42} />
    </AbsoluteFill>
  );
};

export const SCENES_EP: Record<number, React.FC<SP & {text: string}>> = {1: S1, 2: S2, 3: S3, 4: S4, 5: S5, 6: S6, 7: S7};
export {SCREEN_H};
