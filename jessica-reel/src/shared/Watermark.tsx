import React from 'react';

export const Watermark: React.FC<{text?: string}> = ({text = 'Mintloop AI'}) => (
  <div style={{position: 'absolute', right: 40, bottom: 38, fontFamily: 'Inter', fontWeight: 600, fontSize: 30, color: 'rgba(255,255,255,.3)', letterSpacing: 0.3}}>{text}</div>
);
