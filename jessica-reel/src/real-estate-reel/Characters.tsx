import React from 'react';
import {lerp} from '../shared/motion';

/**
 * JESSICA — real estate agent, early 30s, shoulder-length blonde hair.
 * outfit: 'blazer' (navy, day) | 'pajamas' (soft grey, night)
 * pose:   'none' | 'stretch' | 'phone' | 'desk'
 * Drawn in a 400 x 560 box (head + upper body).
 */
export const Jessica: React.FC<{
  outfit: 'blazer' | 'pajamas'; pose?: 'none' | 'stretch' | 'phone' | 'desk';
  eyes?: 'open' | 'closed'; smile?: number; k?: number; blink?: number; look?: number; width?: number; style?: React.CSSProperties; id?: string;
}> = ({outfit, pose = 'none', eyes = 'open', smile = 0.6, k = 1, blink = 0, look = 0, width = 400, style, id = 'j'}) => {
  const top = outfit === 'blazer' ? ['#26407a', '#14224a'] : ['#d5dae3', '#9fa8b8'];
  const sleeve = outfit === 'blazer' ? '#1d3264' : '#b9c0cc';
  const g = (n: string) => `url(#${id}-${n})`;
  // arm geometry per pose
  const arms: React.ReactNode[] = [];
  const arm = (pts: number[][], key: string, hand = true) => {
    const d = `M${pts[0][0]},${pts[0][1]} Q${pts[1][0]},${pts[1][1]} ${pts[2][0]},${pts[2][1]}`;
    return (
      <g key={key}>
        <path d={d} stroke={sleeve} strokeWidth={54} strokeLinecap="round" fill="none" />
        <path d={d} stroke="rgba(0,0,0,.12)" strokeWidth={54} strokeLinecap="round" fill="none" transform="translate(4,4)" opacity={0.4} />
        {hand && <circle cx={pts[2][0]} cy={pts[2][1]} r={25} fill={g('skin')} />}
      </g>
    );
  };
  let back: React.ReactNode = null;
  let front: React.ReactNode = null;
  if (pose === 'stretch') {
    const up = k;
    back = [
      arm([[105, 395], [lerp(60, 40, up), lerp(470, 230, up)], [lerp(110, 120, up), lerp(540, 60, up)]], 'l'),
      arm([[295, 395], [lerp(340, 360, up), lerp(470, 230, up)], [lerp(290, 280, up), lerp(540, 60, up)]], 'r'),
    ];
  } else if (pose === 'phone') {
    front = (
      <g>
        {arm([[300, 400], [350, 520], [250, 440]], 'r', false)}
        <g transform="translate(222,372) rotate(-8)">
          <rect x={0} y={0} width={72} height={136} rx={14} fill="#11151c" />
          <rect x={4} y={4} width={64} height={128} rx={11} fill="#1e2636" />
          <circle cx={36} cy={22} r={7} fill="#2b3342" />
        </g>
        <circle cx={258} cy={452} r={25} fill={g('skin')} />
        {arm([[100, 400], [60, 520], [200, 470]], 'l')}
      </g>
    );
  } else if (pose === 'desk') {
    front = [arm([[100, 400], [70, 530], [170, 548]], 'l'), arm([[300, 400], [330, 530], [240, 548]], 'r')];
  }
  const eyeY = 205;
  return (
    <svg viewBox="0 0 400 560" width={width} height={width * 1.4} style={{overflow: 'visible', ...style}}>
      <defs>
        <radialGradient id={`${id}-skin`} cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#ffe6d2" /><stop offset="1" stopColor="#eab28c" /></radialGradient>
        <linearGradient id={`${id}-hair`} x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#f9e7a8" /><stop offset="0.55" stopColor="#e6bf62" /><stop offset="1" stopColor="#c8953c" /></linearGradient>
        <linearGradient id={`${id}-top`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={top[0]} /><stop offset="1" stopColor={top[1]} /></linearGradient>
      </defs>
      {back}
      {/* back hair */}
      <path d="M108,160 C100,58 300,58 292,160 L304,318 C306,348 276,352 258,334 L142,334 C124,352 94,348 96,318 Z" fill={g('hair')} />
      {/* neck + torso */}
      <path d="M176,250 L224,250 L228,318 L172,318 Z" fill="#dfa47e" />
      <path d="M62,560 C62,380 112,316 200,310 C288,316 338,380 338,560 Z" fill={g('top')} />
      {outfit === 'blazer' ? (
        <g>
          <path d="M168,314 L200,420 L232,314 Z" fill="#f4f6fa" />
          <path d="M160,318 L200,436 L176,480 L132,350 Z" fill="#1a2d5c" />
          <path d="M240,318 L200,436 L224,480 L268,350 Z" fill="#1a2d5c" />
          <circle cx={200} cy={500} r={6} fill="#c9d2e3" />
        </g>
      ) : (
        <g>
          <path d="M160,316 L200,372 L240,316" stroke="#eef1f6" strokeWidth={8} fill="none" strokeLinejoin="round" />
          {[400, 448, 496].map((y) => <circle key={y} cx={200} cy={y} r={6} fill="#eef1f6" />)}
          <path d="M200,380 L200,560" stroke="rgba(255,255,255,.35)" strokeWidth={3} />
        </g>
      )}
      {/* head */}
      <ellipse cx={200} cy={190} rx={80} ry={90} fill={g('skin')} />
      <ellipse cx={200} cy={250} rx={60} ry={22} fill="rgba(200,120,90,.08)" />
      {/* eyes */}
      {eyes === 'closed' || blink > 0.6 ? (
        [168, 232].map((x) => <path key={x} d={`M${x - 15},${eyeY} Q${x},${eyeY + 10} ${x + 15},${eyeY}`} stroke="#4a3328" strokeWidth={4.5} fill="none" strokeLinecap="round" />)
      ) : (
        [168, 232].map((x) => (
          <g key={x}>
            <ellipse cx={x + look * 4} cy={eyeY} rx={10} ry={13 * (1 - blink)} fill="#2a2320" />
            <ellipse cx={x + look * 4} cy={eyeY + 2} rx={6} ry={8 * (1 - blink)} fill="#3d6aa8" />
            <circle cx={x + 3 + look * 4} cy={eyeY - 5} r={3.4} fill="#fff" />
            <path d={`M${x - 14},${eyeY - 12} Q${x},${eyeY - 20} ${x + 14},${eyeY - 12}`} stroke="#3a2a22" strokeWidth={3.5} fill="none" strokeLinecap="round" />
          </g>
        ))
      )}
      {/* brows */}
      {[168, 232].map((x) => <path key={x} d={`M${x - 18},${eyeY - 30} Q${x},${eyeY - 38} ${x + 18},${eyeY - 30}`} stroke="#b98a3e" strokeWidth={6} fill="none" strokeLinecap="round" />)}
      {/* nose, blush, mouth */}
      <path d="M197,222 Q192,238 201,240" stroke="#d08f6c" strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <ellipse cx={150} cy={238} rx={17} ry={11} fill="rgba(255,120,120,.25)" />
      <ellipse cx={250} cy={238} rx={17} ry={11} fill="rgba(255,120,120,.25)" />
      <path d={`M180,258 Q200,${258 + 16 * smile} 220,258`} stroke="#c2566b" strokeWidth={5} fill={smile > 0.7 ? '#a33f55' : 'none'} strokeLinecap="round" />
      {/* front hair: side-swept bangs + strands to the shoulders */}
      <path d="M116,178 C108,92 206,74 282,118 C292,132 290,150 286,166 C262,128 214,118 176,132 C148,142 128,160 116,198 Z" fill={g('hair')} />
      <path d="M120,150 C102,226 106,290 128,330 L156,324 C138,282 136,214 150,164 Z" fill={g('hair')} />
      <path d="M282,140 C300,220 296,290 274,330 L246,324 C264,282 266,214 256,160 Z" fill={g('hair')} />
      <path d="M150,110 C190,96 240,104 270,124" stroke="rgba(255,255,255,.45)" strokeWidth={6} fill="none" strokeLinecap="round" />
      {front}
    </svg>
  );
};

/** OTHER AGENT — man in a suit (only used in the grey flashback). */
export const OtherAgent: React.FC<{width?: number; style?: React.CSSProperties}> = ({width = 400, style}) => (
  <svg viewBox="0 0 400 560" width={width} height={width * 1.4} style={style}>
    <defs><radialGradient id="oa-skin" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#f6d2b4" /><stop offset="1" stopColor="#d79c76" /></radialGradient></defs>
    <path d="M176,250 L224,250 L228,318 L172,318 Z" fill="#cf9470" />
    <path d="M58,560 C58,380 110,316 200,310 C290,316 342,380 342,560 Z" fill="#3a3f4a" />
    <path d="M168,314 L200,420 L232,314 Z" fill="#f4f6fa" />
    <path d="M192,330 L208,330 L214,440 L200,462 L186,440 Z" fill="#7a2f3a" />
    <path d="M160,318 L200,436 L170,480 L126,350 Z" fill="#2c3039" />
    <path d="M240,318 L200,436 L230,480 L274,350 Z" fill="#2c3039" />
    <ellipse cx={200} cy={190} rx={78} ry={88} fill="url(#oa-skin)" />
    <path d="M122,170 C114,96 180,78 230,88 C278,96 292,140 280,176 C268,138 236,124 200,126 C164,128 136,140 122,170 Z" fill="#2b2420" />
    {[170, 230].map((x) => <g key={x}><ellipse cx={x} cy={200} rx={9} ry={11} fill="#2a2320" /><circle cx={x + 3} cy={195} r={3} fill="#fff" /></g>)}
    {[170, 230].map((x) => <path key={x} d={`M${x - 17},176 Q${x},170 ${x + 17},176`} stroke="#2b2420" strokeWidth={7} fill="none" strokeLinecap="round" />)}
    <path d="M197,218 Q191,234 201,236" stroke="#c0805e" strokeWidth={3.5} fill="none" />
    <path d="M176,252 Q200,272 224,252" stroke="#8a3a3a" strokeWidth={5} fill="#7a2f33" strokeLinecap="round" />
  </svg>
);

/** BUYER — thumb/hand that taps the phone. (x,y) is the fingertip. */
export const Thumb: React.FC<{x: number; y: number; press?: number; rot?: number; scale?: number}> = ({x, y, press = 0, rot = -28, scale = 0.55}) => (
  <div style={{position: 'absolute', left: x - 60, top: y - 30, width: 240, height: 520, transformOrigin: '60px 30px', transform: `rotate(${rot}deg) scale(${scale * (1 - 0.06 * press)})`, filter: 'drop-shadow(0 20px 30px rgba(0,0,0,.45))'}}>
    <svg viewBox="0 0 240 520" width={240} height={520}>
      <defs><linearGradient id="th" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f4c7a6" /><stop offset="0.6" stopColor="#e3a983" /><stop offset="1" stopColor="#c98c66" /></linearGradient></defs>
      <path d="M20,40 C20,8 100,8 100,40 L118,330 C160,360 230,400 240,520 L0,520 C-4,420 10,360 24,320 Z" fill="url(#th)" />
      <ellipse cx={60} cy={44} rx={30} ry={34} fill="#fbe3d3" opacity={0.8} />
    </svg>
  </div>
);
