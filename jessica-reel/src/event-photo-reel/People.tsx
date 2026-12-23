import React from 'react';
import {lerp} from '../shared/motion';

/**
 * MAIN GUEST — late 20s, shoulder-length dark wavy hair, emerald-green satin slip dress, gold earrings.
 * The friend uses the same rig with `friend` (blonde bun, champagne dress).
 * Drawn in a 400 x 560 box (head + upper body).
 */
export type Mood = 'frown' | 'sigh' | 'curious' | 'smile' | 'laugh' | 'gasp';
export type Pose = 'none' | 'phone' | 'selfie' | 'show' | 'toast' | 'dance';

const SKIN = ['#f7d6bf', '#dca07c'];
const FRIEND_SKIN = ['#f1c7a3', '#c98b62'];

export const Guest: React.FC<{
  pose?: Pose; mood?: Mood; k?: number; blink?: number; look?: number; lookY?: number; tilt?: number;
  width?: number; id: string; friend?: boolean; t?: number; style?: React.CSSProperties; phoneGlow?: number;
}> = ({pose = 'none', mood = 'smile', k = 1, blink = 0, look = 0, lookY = 0, tilt = 0, width = 400, id, friend = false, t = 0, style, phoneGlow = 0}) => {
  const g = (n: string) => `url(#${id}-${n})`;
  const skin = friend ? FRIEND_SKIN : SKIN;
  const hair = friend ? ['#f3dc9b', '#c99a48', '#a77a34'] : ['#5a3b2c', '#2e1d16', '#1b110d'];
  const dress = friend ? ['#f3e3c2', '#d8bb88', '#b99a66'] : ['#1fa77a', '#0b7a55', '#05493a'];
  const sway = Math.sin(t / 14) * 2;
  // ---------- arms ----------
  const arm = (pts: number[][], key: string, hand = true) => {
    const d = `M${pts[0][0]},${pts[0][1]} Q${pts[1][0]},${pts[1][1]} ${pts[2][0]},${pts[2][1]}`;
    return (
      <g key={key}>
        <path d={d} stroke={g('skin')} strokeWidth={40} strokeLinecap="round" fill="none" />
        <path d={d} stroke="rgba(120,60,40,.12)" strokeWidth={14} strokeLinecap="round" fill="none" transform="translate(8,4)" />
        {hand && <circle cx={pts[2][0]} cy={pts[2][1]} r={22} fill={g('skin')} />}
      </g>
    );
  };
  const phoneBack = (x: number, y: number, rot: number, s = 1) => (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      <rect x={-36} y={-66} width={72} height={132} rx={14} fill="#1a1d24" />
      <rect x={-32} y={-62} width={64} height={124} rx={11} fill="#2a2f3a" />
      <circle cx={-14} cy={-44} r={8} fill="#11141a" /><circle cx={-14} cy={-44} r={4} fill="#3a4250" />
    </g>
  );
  let back: React.ReactNode = null, front: React.ReactNode = null;
  if (pose === 'phone') {
    front = (
      <g>
        {arm([[110, 420], [70, 540], [175, 470]], 'l', false)}
        {arm([[290, 420], [330, 540], [228, 470]], 'r', false)}
        <g transform="translate(200,420) rotate(4)">
          <rect x={-46} y={-70} width={92} height={130} rx={14} fill="#1a1d24" />
          {phoneGlow > 0 && <rect x={-60} y={-90} width={120} height={60} rx={30} fill={`rgba(160,200,255,${0.25 * phoneGlow})`} filter={`url(#${id}-blur)`} />}
        </g>
        <circle cx={168} cy={472} r={22} fill={g('skin')} /><circle cx={234} cy={472} r={22} fill={g('skin')} />
      </g>
    );
  } else if (pose === 'selfie') {
    const ex = lerp(330, 360, k), ey = lerp(330, 170, k);
    back = null;
    front = (
      <g>
        {arm([[290, 410], [lerp(340, 400, k), lerp(400, 300, k)], [ex, ey]], 'r', false)}
        {phoneBack(ex - 4, ey - 54, -8)}
        <circle cx={ex} cy={ey} r={22} fill={g('skin')} />
      </g>
    );
  } else if (pose === 'show') {
    front = (
      <g>
        {arm([[290, 410], [360, 520], [360, 400]], 'r', false)}
        <circle cx={360} cy={400} r={22} fill={g('skin')} />
      </g>
    );
  } else if (pose === 'toast') {
    front = (
      <g>
        {arm([[290, 410], [360, 380], [330, 250]], 'r', false)}
        <g transform="translate(330,190)">
          <path d="M-18,-40 L18,-40 L10,10 L-10,10 Z" fill="rgba(255,240,200,.75)" stroke="#fff" strokeWidth={3} />
          <path d="M-14,-30 L14,-30 L9,4 L-9,4 Z" fill="#f5c76b" />
          <rect x={-2} y={10} width={4} height={40} fill="#fff" /><rect x={-14} y={48} width={28} height={4} rx={2} fill="#fff" />
        </g>
        <circle cx={330} cy={250} r={22} fill={g('skin')} />
      </g>
    );
  } else if (pose === 'dance') {
    const w = Math.sin(t / 6) * 20 * k;
    back = [arm([[110, 410], [40, lerp(480, 260, k)], [lerp(90, 70, k) + w, lerp(560, 90, k)]], 'l'), arm([[290, 410], [360, lerp(480, 260, k)], [lerp(310, 330, k) - w, lerp(560, 90, k)]], 'r')];
  }
  // ---------- face ----------
  const eyeY = 205;
  const closed = blink > 0.6 || mood === 'sigh';
  const smileAmt = {frown: -0.5, sigh: -0.25, curious: 0.35, smile: 0.75, laugh: 1, gasp: 0}[mood];
  return (
    <svg viewBox="0 0 400 560" width={width} height={width * 1.4} style={{overflow: 'visible', ...style}}>
      <defs>
        <radialGradient id={`${id}-skin`} cx="0.4" cy="0.32" r="0.85"><stop offset="0" stopColor={skin[0]} /><stop offset="1" stopColor={skin[1]} /></radialGradient>
        <linearGradient id={`${id}-hair`} x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor={hair[0]} /><stop offset="0.5" stopColor={hair[1]} /><stop offset="1" stopColor={hair[2]} /></linearGradient>
        <linearGradient id={`${id}-dress`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={dress[0]} /><stop offset="0.55" stopColor={dress[1]} /><stop offset="1" stopColor={dress[2]} /></linearGradient>
        <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="rgba(255,255,255,0)" /><stop offset="0.5" stopColor="rgba(255,255,255,.45)" /><stop offset="1" stopColor="rgba(255,255,255,0)" /></linearGradient>
        <filter id={`${id}-blur`}><feGaussianBlur stdDeviation="10" /></filter>
      </defs>
      <g transform={`rotate(${tilt + sway * 0.3} 200 400)`}>
        {back}
        {/* back hair */}
        {friend ? (
          <circle cx={200} cy={92} r={52} fill={g('hair')} />
        ) : (
          <path d="M104,170 C92,60 308,60 296,170 L306,300 Q312,330 290,336 Q296,352 272,352 Q262,368 240,356 L160,356 Q138,368 128,352 Q104,352 110,336 Q88,330 94,300 Z" fill={g('hair')} />
        )}
        {/* shoulders + chest (skin), neck */}
        <path d="M176,250 L224,250 L230,330 L170,330 Z" fill="#d89a76" />
        <path d="M70,560 C66,400 112,330 200,322 C288,330 334,400 330,560 Z" fill={g('skin')} />
        {/* gold necklace */}
        <path d="M168,334 Q200,366 232,334" stroke="#e8c26a" strokeWidth={3} fill="none" />
        <circle cx={200} cy={360} r={5} fill="#f5d27a" />
        {/* satin slip dress with cowl neckline and thin straps */}
        <path d="M86,560 C88,450 104,420 128,400 Q200,450 272,400 C296,420 312,450 314,560 Z" fill={g('dress')} />
        <path d="M128,400 Q200,470 272,400 Q200,430 128,400 Z" fill="rgba(0,0,0,.18)" />
        <path d="M150,420 Q200,452 250,420" stroke="rgba(255,255,255,.35)" strokeWidth={3} fill="none" />
        <path d="M130,402 L146,336 M270,402 L254,336" stroke={dress[1]} strokeWidth={5} strokeLinecap="round" />
        <path d={`M${150 + sway * 4},470 C170,520 160,540 168,560 L196,560 C186,530 194,500 ${178 + sway * 4},466 Z`} fill={g('sheen')} opacity={0.7} />
        <path d="M262,470 C272,510 268,540 274,560 L290,560 C286,530 290,500 280,466 Z" fill={g('sheen')} opacity={0.4} />
        {/* head */}
        <g transform={`rotate(${tilt * 0.5} 200 200)`}>
          <ellipse cx={200} cy={192} rx={80} ry={90} fill={g('skin')} />
          {/* earrings */}
          {[120, 280].map((x) => <g key={x}><circle cx={x} cy={236} r={6} fill="#f5d27a" /><circle cx={x} cy={252} r={8} fill="none" stroke="#e8c26a" strokeWidth={3} /></g>)}
          {/* eyes */}
          {closed
            ? [168, 232].map((x) => <path key={x} d={`M${x - 15},${eyeY + lookY} Q${x},${eyeY + 10 + lookY} ${x + 15},${eyeY + lookY}`} stroke="#3a2620" strokeWidth={4.5} fill="none" strokeLinecap="round" />)
            : [168, 232].map((x) => (
              <g key={x}>
                <ellipse cx={x + look * 5} cy={eyeY + lookY} rx={10.5} ry={(mood === 'gasp' ? 15 : 13) * (1 - blink)} fill="#221a17" />
                <ellipse cx={x + look * 5} cy={eyeY + 2 + lookY} rx={6.5} ry={8 * (1 - blink)} fill={friend ? '#3b7a6a' : '#6b4a2e'} />
                <circle cx={x + 3 + look * 5} cy={eyeY - 5 + lookY} r={3.4} fill="#fff" />
                <path d={`M${x - 15},${eyeY - 11 + lookY} Q${x},${eyeY - 21 + lookY} ${x + 15},${eyeY - 11 + lookY}`} stroke="#2a1c18" strokeWidth={4} fill="none" strokeLinecap="round" />
                <path d={`M${x + (x < 200 ? -15 : 15)},${eyeY - 11 + lookY} l${x < 200 ? -7 : 7},-6`} stroke="#2a1c18" strokeWidth={3} strokeLinecap="round" />
              </g>
            ))}
          {/* brows */}
          {[168, 232].map((x) => {
            const tiltB = mood === 'frown' ? (x < 200 ? 6 : -6) : mood === 'gasp' || mood === 'curious' ? -4 : 0;
            const up = mood === 'gasp' ? -8 : mood === 'curious' ? -4 : 0;
            return <path key={x} d={`M${x - 18},${eyeY - 30 + up + (x < 200 ? -tiltB : tiltB)} Q${x},${eyeY - 38 + up} ${x + 18},${eyeY - 30 + up + (x < 200 ? tiltB : -tiltB)}`} stroke={friend ? '#a77a34' : '#2a1a14'} strokeWidth={6} fill="none" strokeLinecap="round" />;
          })}
          <path d="M197,222 Q191,238 201,241" stroke="#c9856a" strokeWidth={3.5} fill="none" strokeLinecap="round" />
          <ellipse cx={150} cy={240} rx={17} ry={11} fill="rgba(255,110,110,.24)" />
          <ellipse cx={250} cy={240} rx={17} ry={11} fill="rgba(255,110,110,.24)" />
          {mood === 'gasp' ? (
            <ellipse cx={200} cy={266} rx={14} ry={18} fill="#8a2f3f" />
          ) : mood === 'laugh' ? (
            <g><path d="M176,256 Q200,292 224,256 Z" fill="#8a2f3f" /><path d="M180,257 Q200,266 220,257 Z" fill="#fff" /></g>
          ) : (
            <path d={`M180,${262 - smileAmt * 4} Q200,${262 + 16 * smileAmt} 220,${262 - smileAmt * 4}`} stroke="#b84a5e" strokeWidth={5.5} fill="none" strokeLinecap="round" />
          )}
          {/* front hair */}
          {friend ? (
            <g>
              <path d="M118,180 C110,96 210,80 284,124 C294,140 290,160 284,176 C258,132 200,124 160,140 C138,150 124,166 118,190 Z" fill={g('hair')} />
              <path d="M122,170 C114,210 118,240 128,262 L138,256 C132,230 132,200 140,176 Z" fill={g('hair')} />
            </g>
          ) : (
            <g>
              <path d="M112,182 C104,88 220,70 290,124 C300,142 298,164 292,184 C270,140 236,118 196,122 C170,136 140,150 112,198 Z" fill={g('hair')} />
              {/* wavy side strands to the shoulders */}
              <path d="M116,150 C96,200 112,230 102,262 C94,290 112,316 104,346 L138,348 C146,320 128,296 138,266 C148,236 130,206 144,170 Z" fill={g('hair')} />
              <path d="M286,140 C306,196 290,230 300,262 C308,290 290,318 298,346 L264,348 C256,320 274,296 264,266 C254,236 272,206 258,166 Z" fill={g('hair')} />
              <path d="M150,104 C190,92 244,100 276,124" stroke="rgba(255,220,190,.28)" strokeWidth={6} fill="none" strokeLinecap="round" />
              <path d="M122,210 C114,240 124,262 118,290" stroke="rgba(255,220,190,.18)" strokeWidth={4} fill="none" strokeLinecap="round" />
            </g>
          )}
        </g>
        {front}
      </g>
    </svg>
  );
};
