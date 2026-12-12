// lore-map: agentlore's own explainer style (docs/VISUAL_STYLE.md, docs/next-visuals.md).
// An architecture diagram that builds itself as the narration names each part: icon nodes pop in on their spoken word,
// curved connectors draw, packets travel along them (request out, result back) with labels such as tool_use landing on
// the arrow, the camera zooms into the part being explained and pulls back for a recap, step badges number a process.
// Other scene kinds: code (large mono, 3-5 lines, line highlight on cue), split (A vs B), and any scene can be drawn in
// "sketch" (hand-drawn lines, handwriting font, paper) for intuition beats. A scene marked "illustration" says so.
//
// Layout (1080x1920), all text inside the platform safe zone x 65-885, y 290-1250:
//   headline y 300-430 · stage y 450-1000 · caption band y 1030-1240 (own karaoke captions, never over the stage).
// Storyboard: scene.lore = { kind: diagram|code|split, sketch?, label?, keep?, nodes, edges, cam, code, split, recap }.
// Every cue is a spoken word ("model", "tool#2") or seconds; see docs/storyboard.md "lore-map".
import React from 'react';
import { AbsoluteFill, Easing, getInputProps, useCurrentFrame } from 'remotion';
import type { SceneProps, StyleDef, VideoProps, Scene } from '../lib/types';
import { F } from '../lib/fonts';
import { Icon } from '../lib/util';
import { cueT } from './ProtocolMap';

const FPS = 30;
// v2 (after the style test): the cautious safe zone left the lower third blank; the stage now fills y 420-1280 and the
// captions sit at y 1300-1480, above where the platforms draw the title/channel line. Storyboard coordinates stay in an
// 820 x 550 design space and are stretched to the stage.
const SAFE = { x0: 50, x1: 960, y0: 230, y1: 1480 };
const STAGE = { x: 50, y: 450, w: 910, h: 830 };
const CAP = { y: 1300, h: 180 };
const DW = 820, DH = 550; const sx = (x: number) => x * STAGE.w / DW, sy = (y: number) => y * STAGE.h / DH;
const DARK = { bg: '#0b1220', bg2: '#111a2e', ink: '#f1f5f9', ink2: '#cbd5e1', muted: '#94a3b8', line: '#334155', card: '#16213a' };
const PAPER = { bg: '#fbf7ee', bg2: '#f3ecdc', ink: '#1f2937', ink2: '#374151', muted: '#6b7280', line: '#9ca3af', card: '#fffdf7' };
const ACC: Record<string, string> = { blue: '#60a5fa', green: '#4ade80', amber: '#fbbf24', violet: '#a78bfa', teal: '#2dd4bf', rose: '#fb7185', slate: '#94a3b8' };
const ACC_PAPER: Record<string, string> = { blue: '#2563eb', green: '#16a34a', amber: '#b45309', violet: '#7c3aed', teal: '#0d9488', rose: '#e11d48', slate: '#475569' };

const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ramp = (t: number, a: number, d = 0.5) => cl((t - a) / d);
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const back = (x: number) => { const c = 1.4; x = cl(x); return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };   // slight overshoot
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const T0 = (sc: Scene, cue: any, dflt: number) => (cue === undefined || cue === null ? dflt : cueT(sc, cue, 0));

type Pal = typeof DARK;
const pal = (sketch: boolean): Pal => (sketch ? PAPER : DARK);
const acc = (k: string | undefined, sketch: boolean) => (sketch ? ACC_PAPER : ACC)[k || 'blue'] || (sketch ? ACC_PAPER.blue : ACC.blue);

// -------------------------------------------------------------- diagram carried over from earlier scenes (keep: true)
function carried(index: number): { nodes: any[]; edges: any[] } {
  const all: any[] = ((getInputProps() as any)?.scenes || []) as any[];
  const nodes: Record<string, any> = {}; const edges: Record<string, any> = {};
  for (let i = index - 1; i >= 0; i--) {
    const L = all[i]?.lore; if (!L || L.kind && L.kind !== 'diagram') break;
    for (const n of L.nodes || []) if (!nodes[n.id]) nodes[n.id] = n;
    for (const e of L.edges || []) { const k = `${e.from}>${e.to}`; if (!edges[k]) edges[k] = e; }
    if (!L.keep) break;
  }
  return { nodes: Object.values(nodes), edges: Object.values(edges) };
}

// -------------------------------------------------------------- hand-drawn look: wobble filter (sketch scenes only)
const SketchDefs: React.FC = () => (
  <svg width={0} height={0} style={{ position: 'absolute' }}>
    <defs>
      <filter id="lore-rough"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={2} seed={3} />
        <feDisplacementMap in="SourceGraphic" scale={5} /></filter>
    </defs>
  </svg>
);

// -------------------------------------------------------------- geometry: curved connector between two node centres
const geo = (a: any, b: any, bend = 0.16, r = 138) => {
  const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
  const p0 = { x: a.x + ux * r, y: a.y + uy * r }, p2 = { x: b.x - ux * r, y: b.y - uy * r };
  const c = { x: (p0.x + p2.x) / 2 - uy * len * bend, y: (p0.y + p2.y) / 2 + ux * len * bend };
  const at = (u: number) => ({ x: (1 - u) * (1 - u) * p0.x + 2 * (1 - u) * u * c.x + u * u * p2.x, y: (1 - u) * (1 - u) * p0.y + 2 * (1 - u) * u * c.y + u * u * p2.y });
  return { d: `M ${p0.x} ${p0.y} Q ${c.x} ${c.y} ${p2.x} ${p2.y}`, at, p2, c };
};

// -------------------------------------------------------------- diagram scene
const Diagram: React.FC<{ sc: Scene; L: any; t: number; index: number; P: Pal; sketch: boolean }> = ({ sc, L, t, index, P, sketch }) => {
  const old = L.keep ? carried(index) : { nodes: [], edges: [] };
  const ids = new Set((L.nodes || []).map((n: any) => n.id));
  const nodes = [...old.nodes.filter((n) => !ids.has(n.id)).map((n) => ({ ...n, _old: true })), ...(L.nodes || [])];
  const ek = new Set((L.edges || []).map((e: any) => `${e.from}>${e.to}`));
  const had = new Set(old.edges.map((e: any) => `${e.from}>${e.to}`));
  const edges = [...old.edges.filter((e) => !ek.has(`${e.from}>${e.to}`)).map((e) => ({ ...e, _old: true })),
    ...(L.edges || []).map((e: any) => (had.has(`${e.from}>${e.to}`) ? { ...e, _had: true } : e))];
  const byId: Record<string, any> = {}; nodes.forEach((n) => (byId[n.id] = { ...n, x: sx(n.x), y: sy(n.y) }));
  const rec = L.recap ? T0(sc, L.recap, sc.dur - 2) : 1e9;

  // camera: list of {cue, node|'all', zoom}; ease between successive targets, pull back for the recap
  const cams = [{ t: 0, node: 'all', zoom: 1 }, ...((L.cam || []).map((c: any) => ({ t: T0(sc, c.cue, 0), node: c.node || 'all', zoom: c.zoom || 1.35 })))];
  if (L.recap) cams.push({ t: rec, node: 'all', zoom: 1 });
  cams.sort((a, b) => a.t - b.t);
  const state = (c: any) => { const n = byId[c.node]; if (!n || c.node === 'all') return { z: 1, x: 0, y: 0 }; return { z: c.zoom, x: STAGE.w / 2 - n.x * c.zoom, y: STAGE.h / 2 - n.y * c.zoom }; };
  let cur = state(cams[0]), prev = cur, k0 = 0;
  cams.forEach((c, i) => { if (t >= c.t) { k0 = i; } });
  cur = state(cams[k0]); prev = state(cams[Math.max(0, k0 - 1)]);
  const p = k0 === 0 ? 1 : ease(ramp(t, cams[k0].t, 0.9));
  const cam = { z: lerp(prev.z, cur.z, p), x: lerp(prev.x, cur.x, p), y: lerp(prev.y, cur.y, p) };

  const focusId = cams[k0]?.node !== 'all' && t < rec ? cams[k0].node : null;
  const lineC = P.line;
  return (
    <div style={{ position: 'absolute', left: STAGE.x, top: STAGE.y, width: STAGE.w, height: STAGE.h, overflow: 'hidden', borderRadius: 28 }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: STAGE.w, height: STAGE.h, transformOrigin: '0 0', transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.z})` }}>
        <svg width={STAGE.w} height={STAGE.h} style={{ position: 'absolute', overflow: 'visible', filter: sketch ? 'url(#lore-rough)' : undefined }}>
          {edges.map((e, i) => {
            const a = byId[e.from], b = byId[e.to]; if (!a || !b) return null;
            const g = geo(a, b, e.bend ?? 0.16); const c0 = e._old ? -1 : T0(sc, e.cue, 0.4 + i * 0.3);
            const dp = e._old || e._had ? 1 : ease(ramp(t, c0, 0.7)); const col = acc(e.c, sketch);
            const hi = focusId && (e.from === focusId || e.to === focusId);
            return <g key={i} opacity={focusId && !hi ? 0.45 : 1}>
              <path d={g.d} pathLength={1} fill="none" stroke={dp > 0 ? col : 'none'} strokeWidth={sketch ? 9 : 10} strokeLinecap="round"
                strokeDasharray={1} strokeDashoffset={1 - dp} />
              {dp >= 1 ? <polygon points="-22,-15 6,0 -22,15" fill={col}
                transform={`translate(${g.p2.x},${g.p2.y}) rotate(${Math.atan2(g.p2.y - g.c.y, g.p2.x - g.c.x) * 180 / Math.PI})`} /> : null}
            </g>;
          })}
        </svg>
        {/* packets: a dot travels the arrow once it is drawn (request out); "back" sends one the other way (result back) */}
        {edges.map((e, i) => {
          const a = byId[e.from], b = byId[e.to]; if (!a || !b || e.packet === false) return null;
          const g = geo(a, b, e.bend ?? 0.16); const c0 = e._old ? 0 : T0(sc, e.cue, 0.4 + i * 0.3) + 0.7;
          if (t < c0) return null;
          const period = e.period || 1.6; const u = ((t - c0) % period) / period;
          const pt = g.at(ease(u)); const col = acc(e.c, sketch);
          if (focusId && e.from !== focusId && e.to !== focusId) return null;
          return <div key={`p${i}`} style={{ position: 'absolute', left: pt.x - 17, top: pt.y - 17, width: 34, height: 34, borderRadius: 17, background: col,
            boxShadow: sketch ? 'none' : `0 0 22px ${col}`, opacity: Math.sin(u * Math.PI) * 0.9 + 0.1 }} />;
        })}
        {/* labels on arrows (tool_use, tool_result ...), each on its own cue */}
        {edges.map((e, i) => {
          if (!e.label || (e._old && t < rec)) return null; const a = byId[e.from], b = byId[e.to]; if (!a || !b) return null;   // old labels return only for the recap
          const g = geo(a, b, e.bend ?? 0.16); const m = g.at(0.5); const lt = e._old ? -1 : T0(sc, e.label_cue ?? e.cue, 0.6) + 0.35;
          const s = e._old ? back(ramp(t, rec, 0.45)) : back(ramp(t, lt, 0.45)); if (s <= 0) return null; const col = acc(e.c, sketch);
          return <div key={`l${i}`} style={{ position: 'absolute', left: m.x + (e.lx || 0), top: m.y + (e.ly || 0), transform: `translate(-50%,-50%) scale(${s})`,
            padding: '6px 16px', borderRadius: 14, background: sketch ? P.card : '#0b1220', border: `3px solid ${col}`,
            fontFamily: sketch ? F.hand : F.code, fontSize: 46, fontWeight: 700, color: col, whiteSpace: 'nowrap' }}>{e.label}</div>;
        })}
        {/* nodes: icon disc + label (≥44 px) + optional sub + optional step badge; pop with a small overshoot */}
        {nodes.map((n, i) => {
          const c0 = n._old ? -1 : T0(sc, n.cue, 0.2 + i * 0.4); const s = n._old ? 1 : back(ramp(t, c0, 0.5)); if (s <= 0.001) return null;
          const col = acc(n.c, sketch); const on = focusId === n.id || (!focusId && t >= rec);
          const dim = focusId && !on ? 0.45 : 1; const R = n.r || 110; const NW = n.w ? n.w * 1.4 : 380;
          const pulse = on ? 1 + 0.04 * Math.sin(t * 5) : 1;
          const nx = sx(n.x), ny = sy(n.y);
          return <div key={n.id} style={{ position: 'absolute', left: nx, top: ny, transform: `translate(-50%,-50%) scale(${s * pulse})`, opacity: dim,
            display: 'flex', flexDirection: 'column', alignItems: 'center', width: NW }}>
            <div style={{ width: R * 2, height: R * 2, borderRadius: sketch ? '46% 54% 50% 50%' : R, background: sketch ? `${col}2e` : `${col}38`,
              border: `${sketch ? 4 : 5}px solid ${col}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: sketch ? 'none' : on ? `0 0 46px ${col}aa` : `0 0 18px ${col}44`, filter: sketch ? 'url(#lore-rough)' : undefined }}>
              <Icon name={n.icon || 'circle'} size={R * 1.15} color={col} stroke={sketch ? 2.4 : 2.2} />
            </div>
            {n.step ? <div style={{ position: 'absolute', top: -8, left: NW / 2 + R - 40, width: 66, height: 66, borderRadius: 33, background: col,
              color: sketch ? '#fff' : '#0b1220', fontFamily: F.ui, fontWeight: 900, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{n.step}</div> : null}
            <div style={{ marginTop: 14, padding: '6px 22px', borderRadius: 16, background: sketch ? P.card : '#16213a', border: `3px solid ${col}`, fontFamily: sketch ? F.hand : F.ui, fontWeight: 800, fontSize: n.size || 56, color: P.ink, textAlign: 'center', lineHeight: 1.05 }}>{n.label}</div>
            {n.sub ? <div style={{ marginTop: 4, fontFamily: n.mono ? F.code : (sketch ? F.hand : F.ui), fontWeight: 600, fontSize: 38, color: P.muted, textAlign: 'center' }}>{n.sub}</div> : null}
          </div>;
        })}
      </div>
    </div>
  );
};

// -------------------------------------------------------------- code panel: big font, few lines, highlight on cue
const Code: React.FC<{ sc: Scene; L: any; t: number; P: Pal; sketch: boolean }> = ({ sc, L, t, P }) => {
  const C = L.code || {}; const lines: string[] = C.lines || [];
  const marks: { cue: any; line: number | number[] }[] = C.focus || [];
  let act: number[] = [];
  marks.forEach((m) => { if (t >= T0(sc, m.cue, 0)) act = Array.isArray(m.line) ? m.line : [m.line]; });
  const fs = C.size || 44, lh = fs * 1.5;
  const top = 70; const y = act.length ? top + Math.min(...act) * lh : -999; const hh = act.length * lh;
  const lastMark = marks.filter((m) => t >= T0(sc, m.cue, 0)).length;
  const hy = act.length ? y : -999;
  return <div style={{ position: 'absolute', left: STAGE.x, top: STAGE.y, width: STAGE.w, height: STAGE.h, borderRadius: 28, background: '#0d1424',
    border: '2px solid #23314f', overflow: 'hidden', opacity: ease(ramp(t, 0, 0.4)) }}>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 52, background: '#111c33', display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 24 }}>
      {['#f87171', '#fbbf24', '#4ade80'].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}
      <div style={{ marginLeft: 16, fontFamily: F.code, fontSize: 28, color: '#94a3b8' }}>{C.file || 'agent.py'}</div>
    </div>
    {act.length ? <div style={{ position: 'absolute', left: 0, right: 0, top: hy, height: hh, background: 'rgba(96,165,250,0.16)', borderLeft: '8px solid #60a5fa',
      transition: 'none' }} key={lastMark} /> : null}
    {lines.map((ln, i) => {
      const c0 = (C.type_from ?? 0) + i * (C.line_gap ?? 0.18); const s = ramp(t, c0, 0.25);
      const on = !act.length || act.includes(i);
      return <div key={i} style={{ position: 'absolute', left: 30, top: top + i * lh, height: lh, display: 'flex', alignItems: 'center', fontFamily: F.code, fontSize: fs,
        color: on ? '#e2e8f0' : '#e2e8f066', whiteSpace: 'pre', opacity: s, transform: `translateX(${(1 - s) * 20}px)` }}>{ln}</div>;
    })}
  </div>;
};

// -------------------------------------------------------------- split: left vs right, items reveal on cues
const Split: React.FC<{ sc: Scene; L: any; t: number; P: Pal; sketch: boolean }> = ({ sc, L, t, P, sketch }) => {
  const S = L.split || {}; const sides = [S.left || {}, S.right || {}]; const gap = 24, w = (STAGE.w - gap) / 2;
  return <>{sides.map((sd: any, k: number) => {
    const c0 = T0(sc, sd.cue, k * 1.5); const s = back(ramp(t, c0, 0.5)); const col = acc(sd.c || (k ? 'green' : 'amber'), sketch);
    return <div key={k} style={{ position: 'absolute', left: STAGE.x + k * (w + gap), top: STAGE.y, width: w, height: STAGE.h, borderRadius: 28,
      background: sketch ? P.card : `${col}14`, border: `4px solid ${col}`, transform: `scale(${s})`, opacity: cl(s), padding: 26, boxSizing: 'border-box',
      filter: sketch ? 'url(#lore-rough)' : undefined }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}><Icon name={sd.icon || 'circle'} size={60} color={col} />
        <div style={{ fontFamily: sketch ? F.hand : F.ui, fontWeight: 900, fontSize: 48, color: col }}>{sd.title}</div></div>
      {(sd.points || []).map((pt: any, i: number) => {
        const it = typeof pt === 'string' ? { text: pt } : pt; const a = ramp(t, T0(sc, it.cue, c0 + 0.6 + i * 0.6), 0.4);
        return <div key={i} style={{ marginTop: 26, fontFamily: sketch ? F.hand : F.ui, fontWeight: 650, fontSize: 44, lineHeight: 1.15, color: P.ink,
          opacity: a, transform: `translateY(${(1 - a) * 16}px)` }}>{it.text}</div>;
      })}
    </div>;
  })}</>;
};

// -------------------------------------------------------------- stat: big numbers that count on their spoken word
// lore.stat = { items: [{ value: 581, label: "attacks got through", cue: "Five", c: "rose", prefix?, suffix? }, ...], scope: "Qwen3.5-27B · AgentDojo" }
const Stat: React.FC<{ sc: Scene; L: any; t: number; P: Pal; sketch: boolean }> = ({ sc, L, t, P, sketch }) => {
  const S = L.stat || {}; const items: any[] = S.items || []; const n = Math.max(1, items.length);
  const h = (STAGE.h - (S.scope ? 90 : 0)) / n;
  return <>
    {items.map((it, i) => {
      const c0 = T0(sc, it.cue, 0.3 + i * 1.2); const a = back(ramp(t, c0, 0.5)); const p = ease(ramp(t, c0, 1.1));
      const v = Math.round(lerp(it.from ?? 0, it.value, p)); const col = acc(it.c || (i ? 'green' : 'rose'), sketch);
      return <div key={i} style={{ position: 'absolute', left: STAGE.x, width: STAGE.w, top: STAGE.y + i * h, height: h - 24, borderRadius: 32,
        background: sketch ? P.card : `${col}1f`, border: `5px solid ${col}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        transform: `scale(${a})`, opacity: cl(a * 1.5) }}>
        <div style={{ fontFamily: F.ui, fontWeight: 900, fontSize: it.size || 200, lineHeight: 1, color: col, letterSpacing: -4 }}>{it.prefix || ''}{v}{it.suffix || ''}</div>
        <div style={{ marginTop: 10, fontFamily: sketch ? F.hand : F.ui, fontWeight: 750, fontSize: 52, color: P.ink, textAlign: 'center', padding: '0 30px' }}>{it.label}</div>
      </div>;
    })}
    {S.scope ? <div style={{ position: 'absolute', left: STAGE.x, width: STAGE.w, top: STAGE.y + STAGE.h - 70, textAlign: 'center', fontFamily: F.code, fontSize: 36,
      fontWeight: 700, color: P.muted, opacity: ramp(t, 0.6, 0.5) }}>{S.scope}</div> : null}
  </>;
};

// -------------------------------------------------------------- the scene: background, headline, stage
const SceneC: React.FC<SceneProps> = ({ scene, index }) => {
  const t = useCurrentFrame() / FPS; const sc = scene as any as Scene; const L: any = (scene as any).lore || {};
  const sketch = !!L.sketch; const P = pal(sketch);
  const head = String((scene as any).headline || '');
  const parts = head.split('*');
  const hs = ease(ramp(t, 0.05, 0.45));
  const kind = L.kind || 'diagram';
  return (
    <AbsoluteFill style={{ background: P.bg }}>
      {sketch ? <SketchDefs /> : null}
      {/* living background fills the frame: drifting dot grid + a slow glow (never static, never busy) */}
      <AbsoluteFill style={{ backgroundImage: `radial-gradient(${sketch ? '#d6cdb8' : '#1e2a44'} 2.2px, transparent 2.4px)`, backgroundSize: '44px 44px',
        backgroundPosition: `${(t * 8) % 44}px ${(t * 5) % 44}px`, opacity: 0.9 }} />
      {!sketch ? <div style={{ position: 'absolute', left: 120 + 160 * Math.sin(t * 0.25), top: 500 + 120 * Math.cos(t * 0.2), width: 900, height: 900, borderRadius: 450,
        background: 'radial-gradient(circle, rgba(96,165,250,0.13), transparent 65%)' }} /> : null}
      <div style={{ position: 'absolute', left: SAFE.x0, width: SAFE.x1 - SAFE.x0, top: 235, opacity: hs, transform: `translateY(${(1 - hs) * 18}px)`,
        fontFamily: sketch ? F.hand : F.ui, fontWeight: 900, fontSize: L.head_size || 80, lineHeight: 1.12, letterSpacing: sketch ? 0 : -1.5, color: P.ink }}>
        {parts.map((p, i) => <span key={i} style={{ color: i % 2 ? acc(L.c || 'amber', sketch) : P.ink }}>{p}</span>)}
      </div>
      {kind === 'stat' ? <Stat sc={sc} L={L} t={t} P={P} sketch={sketch} />
        : kind === 'code' ? <Code sc={sc} L={L} t={t} P={P} sketch={sketch} />
        : kind === 'split' ? <Split sc={sc} L={L} t={t} P={P} sketch={sketch} />
          : <Diagram sc={sc} L={L} t={t} index={index} P={P} sketch={sketch} />}
      {L.label ? <div style={{ position: 'absolute', right: 1080 - SAFE.x1, top: STAGE.y - 8, fontFamily: F.ui, fontSize: 30, fontWeight: 700,
        letterSpacing: 2, color: P.muted, textTransform: 'uppercase' }}>{L.label}</div> : null}
      {L.source ? <div style={{ position: 'absolute', left: SAFE.x0, top: STAGE.y - 8, fontFamily: F.ui, fontSize: 30, fontWeight: 600, color: P.muted }}>{L.source}</div> : null}
    </AbsoluteFill>
  );
};

// -------------------------------------------------------------- captions in their own band, never over the stage
const Overlay: React.FC<{ props: VideoProps }> = ({ props }) => {
  const T = useCurrentFrame() / FPS;
  const sc = props.scenes.find((s) => T >= s.start && T < s.start + s.dur) || props.scenes[props.scenes.length - 1];
  if (!sc) return null;
  const t = T - sc.start; const sketch = !!(sc as any).lore?.sketch;
  const chunks: Scene['words'][] = []; let cur: Scene['words'] = [];
  (sc.words || []).forEach((w, k) => { cur.push(w); if (/[,.?!:]$/.test(w.w) || cur.length >= 5 || k === sc.words.length - 1) { chunks.push(cur); cur = []; } });
  const ci = chunks.findIndex((c, k) => t >= c[0].s - 0.05 && (k === chunks.length - 1 || t < chunks[k + 1][0].s - 0.05));
  const ch = ci >= 0 && t < chunks[ci][chunks[ci].length - 1].e + 0.6 ? chunks[ci] : null;
  if (!ch) return null;
  const keyC = sketch ? '#b45309' : '#fbbf24';
  return <div style={{ position: 'absolute', left: SAFE.x0, width: SAFE.x1 - SAFE.x0, top: CAP.y, height: CAP.h, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ padding: '14px 26px', borderRadius: 22, background: sketch ? 'rgba(255,253,247,0.92)' : 'rgba(8,13,26,0.78)', textAlign: 'center',
      fontFamily: F.ui, fontWeight: 800, fontSize: 62, lineHeight: 1.18, maxWidth: SAFE.x1 - SAFE.x0 }}>
      {ch.map((x, k) => <span key={k} style={{ color: t >= x.s - 0.03 ? ((x as any).emph ? keyC : (sketch ? '#1f2937' : '#f8fafc')) : (sketch ? '#9ca3af' : '#64748b') }}>
        {x.w}{k < ch.length - 1 ? ' ' : ''}</span>)}
    </div>
  </div>;
};

export const loreMap: StyleDef = { Scene: SceneC, Overlay, captions: false, transition: 'cut' };   // a fade blended paper and dark scenes into grey
