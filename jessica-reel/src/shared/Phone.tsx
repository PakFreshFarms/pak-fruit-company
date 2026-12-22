import React from 'react';

/**
 * Smartphone mockup (rounded body, bezel, dynamic island, glass sheen).
 * Children are laid out on a logical 390 x 812 screen and scaled to fit.
 */
export const SCREEN_W = 390;
export const SCREEN_H = 812;

export const Phone: React.FC<{
  x: number; // center x
  y: number; // center y
  w: number; // outer width in px
  rot?: number; // degrees
  glow?: string; // optional colored glow behind the phone
  screenStyle?: React.CSSProperties;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({x, y, w, rot = 0, glow, screenStyle, children, style}) => {
  const bezel = w * 0.038;
  const scale = (w - 2 * bezel) / SCREEN_W;
  const h = SCREEN_H * scale + 2 * bezel;
  return (
    <div
      style={{
        position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h,
        transform: `rotate(${rot}deg)`, borderRadius: w * 0.16,
        background: 'linear-gradient(135deg,#3b4252 0%,#11151c 45%,#2b313d 100%)',
        boxShadow: `0 ${w * 0.08}px ${w * 0.2}px rgba(0,0,0,.55)${glow ? `, 0 0 ${w * 0.35}px ${glow}` : ''}`,
        ...style,
      }}
    >
      <div style={{position: 'absolute', inset: 1.5, borderRadius: w * 0.157, border: '1px solid rgba(255,255,255,.18)'}} />
      <div
        style={{
          position: 'absolute', left: bezel, top: bezel, width: SCREEN_W * scale, height: SCREEN_H * scale,
          borderRadius: w * 0.125, overflow: 'hidden', background: '#000',
        }}
      >
        <div style={{position: 'absolute', left: 0, top: 0, width: SCREEN_W, height: SCREEN_H, transform: `scale(${scale})`, transformOrigin: '0 0', overflow: 'hidden', ...screenStyle}}>
          {children}
        </div>
        <div style={{position: 'absolute', left: '50%', top: 11 * scale, width: 118 * scale, height: 34 * scale, marginLeft: -59 * scale, borderRadius: 20 * scale, background: '#05070a'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(125deg,rgba(255,255,255,.10) 0%,rgba(255,255,255,0) 32%)', pointerEvents: 'none'}} />
      </div>
    </div>
  );
};

/** iOS-like status bar for the logical screen. */
export const StatusBar: React.FC<{time?: string; dark?: boolean}> = ({time = '9:41', dark}) => {
  const c = dark ? '#fff' : '#0f172a';
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: SCREEN_W, height: 54, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 30px 0', boxSizing: 'border-box', fontFamily: 'Inter', fontWeight: 600, fontSize: 16, color: c}}>
      <span>{time}</span>
      <span style={{display: 'flex', gap: 5, alignItems: 'flex-end'}}>
        {[5, 8, 11, 14].map((hh) => <i key={hh} style={{width: 4, height: hh, background: c, borderRadius: 1}} />)}
        <i style={{width: 24, height: 12, border: `1.5px solid ${c}`, borderRadius: 4, marginLeft: 6}} />
      </span>
    </div>
  );
};
