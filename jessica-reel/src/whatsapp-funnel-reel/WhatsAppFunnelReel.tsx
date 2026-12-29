import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {clamp, easeOut, lerp, pop, tween} from '../shared/motion';
import {AdCard, AiCard, BuyerCard, CalendarCard, ChatCard, ChatIcon, CrmCard, CtaCard, FormCard, G, HomesCard, ReminderCard, TitleCard} from './Cards';
import {CARD_SCENE, CardId, CH, CTA, CW, cardPos, GRID, LABELS, ORDER, TITLE} from './layout';
import {MUSIC, MUSIC_VOLUME, VOICEOVER} from './timeline';
import {beat, CAM_KEYS, cameraAt, sceneOf, WA_CAPTIONS, WA_FRAMES, WA_TOTAL} from './timing';

export type WAProps = {captions: boolean};
const abs = (s: React.CSSProperties): React.CSSProperties => ({position: 'absolute', ...s});
const F = 'Inter';

/** First frame the camera starts flying to a card (its content animates from there). */
const arrival = (id: string) => (CAM_KEYS.find((k) => k.focus === id)?.start ?? 0);

// ---------- arrows between cards ----------
const edgePts = (a: CardId, b: CardId) => {
  const A = cardPos(a), B = cardPos(b);
  if (A.y === B.y) { const dir = Math.sign(B.x - A.x); const y = A.y + CH / 2; return dir > 0 ? [[A.x + CW + 14, y], [B.x - 14, y]] : [[A.x - 14, y], [B.x + CW + 14, y]]; }
  const x = A.x + CW / 2; return [[x, A.y + CH + 14], [x, B.y - 150]];
};
const Arrows: React.FC<{f: number; dot: {seg: number; p: number} | null; vis: number[]}> = ({dot, vis}) => (
  <svg style={abs({left: -500, top: -1000, overflow: 'visible'})} width={10} height={10}>
    <g transform="translate(500,1000)">
      {ORDER.slice(0, 8).map((id, i) => {
        const [[x1, y1], [x2, y2]] = edgePts(id, ORDER[i + 1]);
        const ang = Math.atan2(y2 - y1, x2 - x1), s = 18;
        return (
          <g key={i} opacity={vis[i]}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#94a3b8" strokeWidth={5} strokeLinecap="round" />
            <polygon points={`${x2},${y2} ${x2 - s * Math.cos(ang - 0.45)},${y2 - s * Math.sin(ang - 0.45)} ${x2 - s * Math.cos(ang + 0.45)},${y2 - s * Math.sin(ang + 0.45)}`} fill="#94a3b8" />
          </g>
        );
      })}
      {dot && (() => {
        const [[x1, y1], [x2, y2]] = edgePts(ORDER[dot.seg], ORDER[dot.seg + 1]);
        const x = lerp(x1, x2, dot.p), y = lerp(y1, y2, dot.p);
        return <g><circle cx={x} cy={y} r={26} fill="rgba(22,163,74,.22)" /><circle cx={x} cy={y} r={13} fill={G.green} stroke="#fff" strokeWidth={4} /></g>;
      })()}
    </g>
  </svg>
);

// ---------- a card on the map (header + white body) ----------
const CardOnMap: React.FC<{id: CardId; f: number; zoomIn: number; opacity: number; done: number; children: React.ReactNode}> = ({id, zoomIn, opacity, done, children}) => {
  const p = cardPos(id), L = LABELS[id];
  return (
    <div style={abs({left: p.x, top: p.y - 150, width: CW, height: CH + 150, opacity})}>
      {/* small map label */}
      <div style={abs({left: 4, top: 70, display: 'flex', alignItems: 'center', gap: 12, fontFamily: F, fontWeight: 800, fontSize: 46, color: G.text, opacity: 1 - zoomIn})}>
        <span style={{width: 56, height: 56, borderRadius: 56, background: L.badge === '✓' || done ? G.green : G.text, color: '#fff', fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{done && L.badge !== '✓' ? '✓' : L.badge}</span>{L.label}
      </div>
      {/* zoomed header: STEP pill + title + icon tile (sits on the canvas, above the card) */}
      <div style={abs({left: 0, right: 0, top: 0, height: 140, opacity: zoomIn, transform: `translateY(${(1 - zoomIn) * 20}px)`})}>
        <div style={{display: 'inline-block', padding: '6px 14px', borderRadius: 20, background: G.text, color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 18, letterSpacing: 1}}>{L.tag}</div>
        <div style={{fontFamily: F, fontWeight: 900, fontSize: 52, color: G.text, letterSpacing: -1.5, marginTop: 8}}>{L.title}</div>
        <div style={abs({right: 0, top: 30, width: 76, height: 76, borderRadius: 20, background: '#fff', boxShadow: '0 8px 20px rgba(17,24,39,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40})}>{L.icon}</div>
      </div>
      <div style={abs({left: 0, top: 150, width: CW, height: CH, borderRadius: 16, background: '#fff', boxShadow: '0 18px 44px rgba(17,24,39,.10), 0 2px 6px rgba(17,24,39,.05)', overflow: 'hidden'})}>{children}</div>
      {done > 0 && <div style={abs({right: -14, top: 136, width: 48, height: 48, borderRadius: 48, background: G.green, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 900, transform: `scale(${done})`, boxShadow: '0 6px 16px rgba(22,163,74,.4)'})}>✓</div>}
    </div>
  );
};

const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const c = WA_CAPTIONS.find((x) => f >= x.from && f < x.to);
  if (!c) return null;
  const k = tween(f, c.from, c.from + 5, 0, 1, easeOut);
  const words = c.text.split(' ');
  const hi = words.findIndex((w) => w.replace(/[.,?!]/g, '') === c.hl.replace(/[.,?!]/g, ''));
  return (
    <div style={abs({left: 40, right: 40, top: 1620, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center'})}>
      <div style={{padding: '16px 30px', borderRadius: 40, background: '#fff', boxShadow: '0 10px 30px rgba(17,24,39,.16)', fontFamily: F, fontWeight: 800, fontSize: 54, color: '#111827', letterSpacing: -0.5, lineHeight: 1.15, textAlign: 'center', opacity: k, transform: `translateY(${(1 - k) * 14}px) scale(${0.95 + 0.05 * k})`}}>
        {words.map((w, i) => <span key={i} style={{color: i === hi ? G.green : '#111827'}}>{w}{i < words.length - 1 ? ' ' : ''}</span>)}
      </div>
    </div>
  );
};

export const WhatsAppFunnelReel: React.FC<WAProps> = ({captions}) => {
  const f = useCurrentFrame();
  const cam = cameraAt(f);
  const s1 = sceneOf(1), s4 = sceneOf(4), s5 = sceneOf(5), s6 = sceneOf(6), s9 = sceneOf(9), s11 = sceneOf(11), s12 = sceneOf(12);
  const intro = f < sceneOf(2).from;
  const fadeIn = (i: number) => (intro ? tween(f, 8 + i * 7, 18 + i * 7) : 1);
  const zoomIn = (id: string) => (cam.focus === id ? clamp((cam.z - 0.75) / 0.55) : 0);
  const cardT = (id: CardId) => f - arrival(id);
  const preview = (id: CardId) => f < arrival(id);
  const done = (id: CardId) => (f >= s11.from ? pop(f, s11.from + 8 + ORDER.indexOf(id) * 4) : 0);
  // active arrow dot
  let dot: {seg: number; p: number} | null = null;
  const fi = ORDER.indexOf(cam.from as CardId), ti = ORDER.indexOf(cam.focus as CardId);
  if (cam.moving > 0 && fi >= 0 && ti === fi + 1) dot = {seg: fi, p: cam.moving};
  if (f >= s11.from && f < s12.from) { const q = tween(f, s11.from + s11.dur * 0.25, s12.from - 4, 0, 8); if (q > 0 && q < 8) dot = {seg: Math.floor(q), p: q % 1}; }
  const vis = ORDER.slice(0, 8).map((_, i) => (intro ? tween(f, 14 + i * 7, 22 + i * 7) : 1));
  const tFor = (id: CardId) => ({t: cardT(id), d: sceneOf(CARD_SCENE[id]).dur, preview: preview(id)});
  const summary = f >= s11.from && f < s12.from ? pop(f, s11.from + Math.round(s11.dur * 0.42)) : 0;
  return (
    <AbsoluteFill style={{background: G.canvas, overflow: 'hidden'}}>
      {/* dot grid (moves with the camera) */}
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(#cbd2dc 1.6px, transparent 1.6px)', backgroundSize: `${46 * cam.z}px ${46 * cam.z}px`, backgroundPosition: `${540 - cam.x * cam.z}px ${960 - cam.y * cam.z}px`, opacity: 0.8}} />
      {/* world */}
      <div style={abs({left: 0, top: 0, transform: `translate(540px,960px) scale(${cam.z}) translate(${-cam.x}px,${-cam.y}px)`, transformOrigin: '0 0'})}>
        <div style={abs({left: TITLE.x, top: TITLE.y, width: TITLE.w, height: TITLE.h, opacity: clamp((0.75 - cam.z) / 0.2)})}><TitleCard k={intro ? pop(f, 2) : 1} /></div>
        <Arrows f={f} dot={dot} vis={vis} />
        {ORDER.map((id, i) => {
          const p = tFor(id);
          const content = {
            buyer: <BuyerCard {...p} />, ad: <AdCard {...p} tap={s4.from + 8 - arrival('ad')} />, chat: <ChatCard {...p} />,
            form: <FormCard {...p} submit={Math.min(s5.dur - 14, beat(5, 'move', 150) + 34)} />, homes: <HomesCard {...p} heart={beat(6, 'hearts', Math.round(s6.dur * 0.75)) + 4} />,
            crm: <CrmCard {...p} />, ai: <AiCard {...p} s9={f - s9.from} />, calendar: <CalendarCard {...p} land={10} />, reminder: <ReminderCard {...p} />,
          }[id];
          const rows = [cam.focus, cam.from].filter((x) => x in GRID).map((x) => GRID[x as CardId][1]);
          const other = rows.length > 0 && !rows.includes(GRID[id][1]);
          const rowFade = other ? 1 - clamp((cam.z - 0.7) / 0.25) : 1;
          return <CardOnMap key={id} id={id} f={f} zoomIn={zoomIn(id)} opacity={fadeIn(i) * rowFade} done={done(id)}>{content}</CardOnMap>;
        })}
        <div style={abs({left: CTA.x, top: CTA.y, width: CW, height: CH, borderRadius: 16, background: '#fff', boxShadow: '0 18px 44px rgba(17,24,39,.10)', opacity: f >= s12.from ? 1 : 0})}><CtaCard t={f - s12.from} d={s12.dur} /></div>
      </div>
      {/* scene 11 floating summary */}
      {summary > 0 && (
        <div style={abs({left: 90, right: 90, top: 640, padding: '30px 36px', borderRadius: 28, background: '#fff', boxShadow: '0 30px 70px rgba(17,24,39,.22)', fontFamily: F, textAlign: 'center', transform: `scale(${summary})`, opacity: clamp(summary * 2)})}>
          <div style={{display: 'flex', justifyContent: 'center', marginBottom: 10}}><ChatIcon size={56} /></div>
          <div style={{fontSize: 50, fontWeight: 900, color: G.text, letterSpacing: -1.2, lineHeight: 1.1}}>Her area, budget and dream home</div>
          <div style={{fontSize: 44, fontWeight: 900, color: G.green, letterSpacing: -1, marginTop: 6}}>before you even meet</div>
        </div>
      )}
      {VOICEOVER && <Audio src={staticFile(VOICEOVER)} />}
      {MUSIC && <Audio src={staticFile(MUSIC)} volume={(x) => MUSIC_VOLUME * Math.min(1, x / 20, (WA_TOTAL - x) / 45)} />}
      <SoundEffects />
      {captions && <Captions />}
      <div style={abs({right: 40, bottom: 38, fontFamily: F, fontWeight: 600, fontSize: 30, color: 'rgba(55,65,81,.25)'})}>HF Designs</div>
    </AbsoluteFill>
  );
};

// ---------- sound effects (derived from the same timeline) ----------
const Sfx: React.FC<{at: number; src: string; volume?: number; dur?: number}> = ({at, src, volume = 0.5, dur = 30}) => (
  <Sequence from={Math.max(0, Math.round(at))} durationInFrames={dur} layout="none"><Audio src={staticFile(`whatsapp-funnel-reel/${src}.mp3`)} volume={volume} /></Sequence>
);
const SoundEffects: React.FC = () => {
  const list: {at: number; src: string; volume?: number; dur?: number}[] = [];
  CAM_KEYS.forEach((k, i) => {
    const prev = CAM_KEYS[i - 1];
    if (k.ease !== 'cut' && prev && prev.focus !== k.focus) list.push({at: k.start, src: 'whoosh', volume: 0.18, dur: 22});
    if (k.ease === 'overshoot' && k.focus !== 'map') list.push({at: k.start + k.len - 4, src: 'pop', volume: 0.3, dur: 12});
  });
  const A = (id: string) => arrival(id);
  const s4 = sceneOf(4), s5 = sceneOf(5), s6 = sceneOf(6), s8 = sceneOf(8), s9 = sceneOf(9), s12 = sceneOf(12);
  list.push({at: s4.from + 8, src: 'click', volume: 0.45});
  list.push({at: A('chat') + 10, src: 'ping', volume: 0.22, dur: 24}, {at: A('chat') + 30, src: 'ping', volume: 0.22, dur: 24});
  ['live', 'spend', 'move'].forEach((w, i) => list.push({at: s5.from + beat(5, w, 60 + i * 30) + 6, src: 'click', volume: 0.3}));
  list.push({at: s5.from + Math.min(s5.dur - 14, beat(5, 'move', 150) + 34), src: 'click', volume: 0.45});
  list.push({at: A('homes') + 6, src: 'ping', volume: 0.22, dur: 24}, {at: s6.from + beat(6, 'hearts', 100) + 4, src: 'click', volume: 0.45});
  list.push({at: s8.from + 30, src: 'ping', volume: 0.2, dur: 24}, {at: s8.from + beat(8, 'viewing', 80), src: 'ping', volume: 0.2, dur: 24});
  list.push({at: s9.from + 10, src: 'click', volume: 0.45}, {at: A('calendar') + 10, src: 'chime', volume: 0.4});
  list.push({at: A('reminder') + 10, src: 'ping', volume: 0.25, dur: 24});
  const cs = Math.max(16, beat(12, 'Comment', Math.round(s12.dur * 0.35)) - 4);
  list.push({at: s12.from + cs + 14 * 2.2 + 10, src: 'click', volume: 0.45}, {at: s12.from + cs + 14 * 2.2 + 14, src: 'chime', volume: 0.3});
  return <>{list.map((s, i) => <Sfx key={i} {...s} />)}</>;
};
export {WA_TOTAL, WA_FRAMES};
