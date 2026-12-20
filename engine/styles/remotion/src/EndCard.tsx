import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame } from 'remotion';
import { useFonts } from './lib/fonts';

// Brand end card (config/brand.yaml via pipeline/end_card.py). Everything sits inside y 250-1570, the zone the Reels and
// Shorts interface leaves clear; QC "end-card" measures it.
export type EndCardProps = { seconds: number; follow: string; handle: string; code: string; icon: string;
  colors: { navy: string; cyan: string; amber: string }; fonts: { heading: string; code: string } };

export const EndCard: React.FC<EndCardProps> = ({ follow, handle, code, icon, colors, fonts }) => {
  useFonts();
  const f = useCurrentFrame();
  const pop = spring({ frame: f, fps: 30, config: { damping: 14, stiffness: 170 } });
  const inAt = (a: number) => interpolate(f, [a, a + 8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const lead = follow.split(handle)[0].trim();
  const rise = (a: number): React.CSSProperties => ({ opacity: inAt(a), transform: `translateY(${(1 - inAt(a)) * 24}px)` });
  return (
    <AbsoluteFill style={{ background: colors.navy }}>
      <div style={{ position: 'absolute', top: 250, bottom: 350, left: 90, right: 90, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        {icon ? <Img src={staticFile(icon)} style={{ width: 380, height: 380, transform: `scale(${0.7 + 0.3 * pop})` }} /> : null}
        <div style={{ ...rise(3), marginTop: 84, fontFamily: `'${fonts.heading}', sans-serif`, fontWeight: 600, fontSize: 64, lineHeight: 1.1, color: '#fff' }}>{lead}</div>
        <div style={{ ...rise(3), marginTop: 10, fontFamily: `'${fonts.heading}', sans-serif`, fontWeight: 800, fontSize: 98, lineHeight: 1.15, color: colors.cyan, whiteSpace: 'nowrap' }}>{handle}</div>
        <div style={{ ...rise(8), marginTop: 64, padding: '20px 40px', borderRadius: 22, border: `4px solid ${colors.amber}`, fontFamily: `'${fonts.code} Var', '${fonts.code}', monospace`, fontWeight: 700, fontSize: 52, color: colors.amber, whiteSpace: 'nowrap' }}>{code}</div>
      </div>
    </AbsoluteFill>
  );
};
