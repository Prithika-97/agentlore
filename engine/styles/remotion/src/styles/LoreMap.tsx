// lore-map: agentlore's own explainer style (docs/VISUAL_STYLE.md, docs/next-visuals.md).
// An architecture diagram that builds itself as the narration names each part: icon nodes pop in on their spoken word,
// curved connectors draw, packets travel along them (request out, result back) with labels such as tool_use landing on
// the arrow, the camera zooms into the part being explained and pulls back for a recap, step badges number a process.
// Other scene kinds: code (large mono, 3-5 lines, line highlight on cue), split (A vs B), and any scene can be drawn in
// "sketch" (hand-drawn lines, handwriting font, paper) for intuition beats. A scene marked "illustration" says so.
//
// Layout (1080x1920): one band per element, defined in lib/zones.ts (headline, source/label line, stage, captions),
// top 250 px and bottom 350 px kept clear for the platforms' own UI. Every element is fitted into its band: the diagram
// is measured and scaled to the stage (never cropped), arrow labels look for a free spot, captions/headline/cards
// shrink their font to fit. The camera "cam" highlights a part (dims the rest, glows the part); it no longer zooms.
// Storyboard: scene.lore = { kind: diagram|code|split, sketch?, label?, keep?, nodes, edges, cam, code, split, recap }.
// Every cue is a spoken word ("model", "tool#2") or seconds; see docs/storyboard.md "lore-map".
import React from 'react';
import { AbsoluteFill, Easing, getInputProps, useCurrentFrame } from 'remotion';
import type { SceneProps, StyleDef, VideoProps, Scene } from '../lib/types';
import { F } from '../lib/fonts';
import { Icon } from '../lib/util';
import { cueT } from './ProtocolMap';
import { ZONES, W as ZW, wrap, fitFont, textW, overlaps, area, union, fitBox, type Box } from '../lib/zones';
import { World, headAt } from './LoreWorld';

const FPS = 30;
// Storyboard coordinates are in an 820 x 550 design space; nodes are laid out from them, then the whole diagram
// (nodes, labels, arrows) is measured and fitted into the stage zone.
const STAGE = ZONES.stage, HEAD = ZONES.head, META = ZONES.meta, CAP = ZONES.cap;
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

// an arrow attaches to the disc, except when it leaves or enters through the bottom: then it starts or ends
// under the node's name tag (and note), so it never runs through that text
const port = (n: any, o: any) => {
  const dx = o.x - n.x, dy = o.discY - n.discY, len = Math.hypot(dx, dy) || 1;
  if (dy / len > 0.35) return { x: n.x, y: n.y1 + 12 };
  return { x: n.x + (dx / len) * (n.R + 28), y: n.discY + (dy / len) * (n.R + 28) };
};
const link = (a: any, b: any, bend = 0.16) => geo(port(a, b), port(b, a), bend, 0);

// -------------------------------------------------------------- layout of a diagram (shared by its "keep" scenes)
// Every node that will appear in the run of scenes is placed once. Start from the storyboard positions; while two
// nodes (disc + name tag) touch or an arrow label has no free spot, spread the nodes apart (wide and tall separately)
// and/or use smaller discs; of the clean layouts, keep the one whose text is largest once scaled to fit the stage.
const TAG_MAX = 340, LBL_MAX = 320;   // name tags and arrow labels wrap onto 2 lines beyond these widths
const isDia = (sc: any) => !!sc?.lore && (!sc.lore.kind || sc.lore.kind === 'diagram');
const LAYOUTS = new Map<number, any>();
function chainLayout(index: number) {
  const all: any[] = ((getInputProps() as any)?.scenes || []) as any[];
  let s0 = index; while (s0 > 0 && all[s0]?.lore?.keep && isDia(all[s0 - 1])) s0--;
  if (LAYOUTS.has(s0)) return LAYOUTS.get(s0);
  let s1 = s0; while (s1 + 1 < all.length && isDia(all[s1 + 1]) && all[s1 + 1].lore.keep) s1++;
  const nm: Record<string, any> = {}, em: Record<string, any> = {};
  for (let i = s0; i <= Math.max(s1, index); i++) {
    for (const n of all[i]?.lore?.nodes || []) if (!nm[n.id]) nm[n.id] = n;
    for (const e of all[i]?.lore?.edges || []) { const k = `${e.from}>${e.to}`; if (!em[k]) em[k] = e; }
  }
  const nodes = Object.values(nm), edges = Object.values(em);
  const base: Record<string, { x: number; y: number }> = {}; nodes.forEach((n: any) => (base[n.id] = { x: sx(n.x), y: sy(n.y) }));
  const cx = nodes.reduce((u: number, n: any) => u + base[n.id].x, 0) / Math.max(1, nodes.length);
  const cy = nodes.reduce((u: number, n: any) => u + base[n.id].y, 0) / Math.max(1, nodes.length);
  const layout = (fx: number, fy: number, rs: number) => {
    const by: Record<string, any> = {}; const nb: Record<string, Box> = {};
    nodes.forEach((n: any) => {
      const x = cx + (base[n.id].x - cx) * fx, y = cy + (base[n.id].y - cy) * fy;
      const R = (n.r || 110) * rs, fs = n.size || 56;
      const tl = wrap(n.label, fs, TAG_MAX - 50); const tagW = Math.max(...tl.map((l) => textW(l, fs))) + 50, tagH = tl.length * fs * 1.05 + 18;
      const nw = Math.max(TAG_MAX, 2 * R + 60); const sl = n.sub ? wrap(n.sub, 38, nw) : [];   // the note wraps like it is drawn
      const subH = sl.length ? sl.length * 38 * 1.2 + 8 : 0;
      const w = Math.max(2 * R + (n.step ? 50 : 0), tagW, ...sl.map((l) => textW(l, 38))), h = 2 * R + 14 + tagH + subH;
      nb[n.id] = { x0: x - w / 2, x1: x + w / 2, y0: y - h / 2, y1: y + h / 2 };
      by[n.id] = { ...n, x, y, R, discY: y - h / 2 + R, y1: y + h / 2 };       // arrows attach to the disc centre, not the column centre
    });
    const ids = Object.keys(nb); let cost = 0;
    for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++)
      cost += area(nb[ids[i]], { x0: nb[ids[j]].x0 - 24, y0: nb[ids[j]].y0 - 24, x1: nb[ids[j]].x1 + 24, y1: nb[ids[j]].y1 + 24 });
    const placed: Box[] = []; const lp: Record<string, { x: number; y: number }> = {};
    edges.forEach((e: any) => {
      const a = by[e.from], b = by[e.to]; if (!a || !b) return;
      const g = link(a, b, e.bend ?? 0.16);
      for (let u = 0.1; u < 0.95; u += 0.1) { const m = g.at(u);
        for (const id of ids) if (id !== e.from && id !== e.to) { const o = nb[id];
          if (m.x > o.x0 - 10 && m.x < o.x1 + 10 && m.y > o.y0 - 10 && m.y < o.y1 + 10) cost += 4000; } }
      if (!e.label) return;
      const ll = wrap(e.label, 46, LBL_MAX - 38, 0.6); const lw = Math.max(...ll.map((l) => textW(l, 46, 0.6))) + 38, lh = ll.length * 46 * 1.15 + 18;
      const d = { x: b.x - a.x, y: b.discY - a.discY }; const len = Math.hypot(d.x, d.y) || 1; const nx = -d.y / len, ny = d.x / len;
      let best: any = null;
      for (const u of [0.5, 0.38, 0.62]) { for (const k of [0, 1, -1, 2, -2]) {
        const m = g.at(u); const x = m.x + nx * k * 56, y = m.y + ny * k * 56;
        const bx: Box = { x0: x - lw / 2, x1: x + lw / 2, y0: y - lh / 2, y1: y + lh / 2 };
        let c = 0; for (const o of [...Object.values(nb), ...placed]) c += area(bx, { x0: o.x0 - 18, y0: o.y0 - 18, x1: o.x1 + 18, y1: o.y1 + 18 });
        if (!best || c < best.c) best = { x, y, bx, c };
        if (c === 0) break; } if (best && best.c === 0) break; }
      if (best) { lp[`${e.from}>${e.to}`] = { x: best.x, y: best.y }; placed.push(best.bx); cost += best.c; }
    });
    const fit = fitBox(union([...Object.values(nb), ...placed]), STAGE.w, STAGE.h);
    return { by, lp, fit, cost };
  };
  let best: any = null;
  const steps = [1, 1.15, 1.3, 1.45, 1.6, 1.8, 2, 2.25, 2.5];
  for (const rs of [1, 0.85, 0.72, 0.6]) for (const fx of steps) for (const fy of steps) {
    const c = layout(fx, fy, rs);
    if (!best || (c.cost === 0 && (best.cost > 0 || c.fit.z > best.fit.z)) || (best.cost > 0 && c.cost < best.cost)) best = c;
  }
  LAYOUTS.set(s0, best);
  return best;
}

// -------------------------------------------------------------- diagram scene
const Diagram: React.FC<{ sc: Scene; L: any; t: number; index: number; P: Pal; sketch: boolean }> = ({ sc, L, t, index, P, sketch }) => {
  const old = L.keep ? carried(index) : { nodes: [], edges: [] };
  const ids = new Set((L.nodes || []).map((n: any) => n.id));
  const nodes = [...old.nodes.filter((n) => !ids.has(n.id)).map((n) => ({ ...n, _old: true })), ...(L.nodes || [])];
  const ek = new Set((L.edges || []).map((e: any) => `${e.from}>${e.to}`));
  const had = new Set(old.edges.map((e: any) => `${e.from}>${e.to}`));
  const edges = [...old.edges.filter((e) => !ek.has(`${e.from}>${e.to}`)).map((e) => ({ ...e, _old: true })),
    ...(L.edges || []).map((e: any) => (had.has(`${e.from}>${e.to}`) ? { ...e, _had: true } : e))];
  // one layout for the whole run of "keep" scenes, so parts never jump when the next scene adds to the diagram
  const lay = chainLayout(index);
  const byId = lay.by, lpos = lay.lp, fit = lay.fit;
  const rec = L.recap ? T0(sc, L.recap, sc.dur - 2) : 1e9;

  // focus ("cam"): list of {cue, node|'all'}; the named part glows and grows a little, the rest dims; recap = all on
  const cams = [{ t: 0, node: 'all' }, ...((L.cam || []).map((c: any) => ({ t: T0(sc, c.cue, 0), node: c.node || 'all' })))];
  if (L.recap) cams.push({ t: rec, node: 'all' });
  cams.sort((a, b) => a.t - b.t);
  let k0 = 0; cams.forEach((c, i) => { if (t >= c.t) k0 = i; });
  const focusId = cams[k0]?.node !== 'all' && byId[cams[k0]?.node] && t < rec ? cams[k0].node : null;
  const fp = ease(ramp(t, cams[k0].t, 0.5));
  const lineC = P.line;
  return (
    <div style={{ position: 'absolute', left: STAGE.x, top: STAGE.y, width: STAGE.w, height: STAGE.h, overflow: 'hidden', borderRadius: 28 }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: STAGE.w, height: STAGE.h, transformOrigin: '0 0', transform: `translate(${fit.x}px, ${fit.y}px) scale(${fit.z})` }}>
        <svg width={STAGE.w} height={STAGE.h} style={{ position: 'absolute', overflow: 'visible', filter: sketch ? 'url(#lore-rough)' : undefined }}>
          {edges.map((e, i) => {
            const a = byId[e.from], b = byId[e.to]; if (!a || !b) return null;
            const g = link(a, b, e.bend ?? 0.16); const c0 = e._old ? -1 : T0(sc, e.cue, 0.4 + i * 0.3);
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
          const g = link(a, b, e.bend ?? 0.16); const c0 = e._old ? 0 : T0(sc, e.cue, 0.4 + i * 0.3) + 0.7;
          if (t < c0) return null;
          const period = e.period || 1.6; const u = ((t - c0) % period) / period;
          const pt = g.at(ease(u)); const col = acc(e.c, sketch);
          if (focusId && e.from !== focusId && e.to !== focusId) return null;
          return <div key={`p${i}`} style={{ position: 'absolute', left: pt.x - 17, top: pt.y - 17, width: 34, height: 34, borderRadius: 17, background: col,
            boxShadow: sketch ? 'none' : `0 0 22px ${col}`, opacity: Math.sin(u * Math.PI) * 0.9 + 0.1 }} />;
        })}
        {/* labels on arrows (tool_use, tool_result ...), each on its own cue */}
        {edges.map((e, i) => {
          if (!e.label || (e._old && t < rec) || !lpos[`${e.from}>${e.to}`]) return null;   // old labels return only for the recap
          const m = lpos[`${e.from}>${e.to}`]; const lt = e._old ? -1 : T0(sc, e.label_cue ?? e.cue, 0.6) + 0.35;
          const s = e._old ? back(ramp(t, rec, 0.45)) : back(ramp(t, lt, 0.45)); if (s <= 0) return null; const col = acc(e.c, sketch);
          return <div key={`l${i}`} style={{ position: 'absolute', left: m.x, top: m.y, transform: `translate(-50%,-50%) scale(${s})`,
            padding: '6px 16px', borderRadius: 14, background: sketch ? P.card : '#0b1220', border: `3px solid ${col}`,
            fontFamily: sketch ? F.hand : F.code, fontSize: 46, lineHeight: 1.15, fontWeight: 700, color: col, maxWidth: LBL_MAX, width: 'max-content', textAlign: 'center', boxSizing: 'border-box' }}>{e.label}</div>;
        })}
        {/* nodes: icon disc + label (≥44 px) + optional sub + optional step badge; pop with a small overshoot */}
        {nodes.map((n, i) => {
          const c0 = n._old ? -1 : T0(sc, n.cue, 0.2 + i * 0.4);
          // the video's first frame (feed thumbnail) already shows the parts cued at the start
          const s = n._old || (index === 0 && c0 <= 0.5) ? 1 : back(ramp(t, c0, 0.5)); if (s <= 0.001) return null;
          const col = acc(n.c, sketch); const on = focusId === n.id || (!focusId && t >= rec);
          const dim = focusId && !on ? 0.45 : 1; const R = byId[n.id].R; const NW = Math.max(TAG_MAX, 2 * R + 60);
          const pulse = on ? 1 + (focusId ? 0.1 * fp : 0) + 0.04 * Math.sin(t * 5) : 1;
          const nx = byId[n.id].x, ny = byId[n.id].y;
          return <div key={n.id} style={{ position: 'absolute', left: nx, top: ny, transform: `translate(-50%,-50%) scale(${s * pulse})`, opacity: dim,
            display: 'flex', flexDirection: 'column', alignItems: 'center', width: NW, zIndex: on ? 2 : 1 }}>
            <div style={{ width: R * 2, height: R * 2, borderRadius: sketch ? '46% 54% 50% 50%' : R, background: sketch ? `${col}2e` : `${col}38`,
              border: `${sketch ? 4 : 5}px solid ${col}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: sketch ? 'none' : on ? `0 0 46px ${col}aa` : `0 0 18px ${col}44`, filter: sketch ? 'url(#lore-rough)' : undefined }}>
              <Icon name={n.icon || 'circle'} size={R * 1.15} color={col} stroke={sketch ? 2.4 : 2.2} />
            </div>
            {n.step ? <div style={{ position: 'absolute', top: -8, left: NW / 2 + R - 40, width: 66, height: 66, borderRadius: 33, background: col,
              color: sketch ? '#fff' : '#0b1220', fontFamily: F.ui, fontWeight: 900, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{n.step}</div> : null}
            <div style={{ marginTop: 14, padding: '6px 22px', borderRadius: 16, background: sketch ? P.card : '#16213a', border: `3px solid ${col}`, fontFamily: sketch ? F.hand : F.ui, fontWeight: 800, fontSize: n.size || 56, color: P.ink, textAlign: 'center', lineHeight: 1.05, maxWidth: TAG_MAX, boxSizing: 'border-box' }}>{n.label}</div>
            {n.sub ? <div style={{ marginTop: 4, fontFamily: n.mono ? F.code : (sketch ? F.hand : F.ui), fontWeight: 600, fontSize: 38, lineHeight: 1.2, color: P.muted, textAlign: 'center' }}>{n.sub}</div> : null}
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
  // font: as large as possible (44 max, 32 min, phone-readable); a line still too long wraps onto an indented next line
  const rows = (fs: number) => { const cap = Math.max(12, Math.floor((STAGE.w - 60) / (0.6 * fs))); const out: { text: string; src: number }[] = [];
    lines.forEach((ln, i) => { const ind = (ln.match(/^\s*/) || [''])[0]; let rest = ln, first = true;
      while (rest.length > cap) { let cut = Math.max(rest.lastIndexOf(' ', cap), rest.lastIndexOf(',', cap - 1) + 1, rest.lastIndexOf('(', cap - 1) + 1); if (cut <= ind.length + 4) cut = cap;
        out.push({ text: rest.slice(0, cut), src: i }); rest = ind + '    ' + rest.slice(cut).trimStart(); first = false; }
      out.push({ text: rest, src: i }); void first; });
    return out; };
  let fs = C.size || 44; let R = rows(fs);
  while (fs > 32 && (R.length !== lines.length || R.length * fs * 1.5 > STAGE.h - 90)) { fs -= 2; R = rows(fs); }
  const lh = fs * 1.5; const top = 70;
  const actR = R.map((r, k) => (act.includes(r.src) ? k : -1)).filter((k) => k >= 0);
  const y = actR.length ? top + Math.min(...actR) * lh : -999; const hh = actR.length * lh;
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
    {R.map((r, k) => {
      const i = r.src; const ln = r.text;
      const c0 = (C.type_from ?? 0) + i * (C.line_gap ?? 0.18); const s = ramp(t, c0, 0.25);
      const on = !act.length || act.includes(i);
      return <div key={k} style={{ position: 'absolute', left: 30, top: top + k * lh, height: lh, display: 'flex', alignItems: 'center', fontFamily: F.code, fontSize: fs,
        color: on ? '#e2e8f0' : '#e2e8f066', whiteSpace: 'pre', opacity: s, transform: `translateX(${(1 - s) * 20}px)` }}>{ln}</div>;
    })}
  </div>;
};

// -------------------------------------------------------------- split: left vs right, items reveal on cues
const Split: React.FC<{ sc: Scene; L: any; t: number; P: Pal; sketch: boolean }> = ({ sc, L, t, P, sketch }) => {
  const S = L.split || {}; const sides = [S.left || {}, S.right || {}]; const gap = 24, w = (STAGE.w - gap) / 2;
  const txt = (pt: any) => (typeof pt === 'string' ? pt : pt.text) || '';
  const fitPts = (pts: any[], fs: number) => pts.reduce((h, pt) => h + 26 + wrap(txt(pt), fs, w - 52).length * fs * 1.15, 110);
  let pfs = 44; while (pfs > 30 && sides.some((sd: any) => fitPts(sd.points || [], pfs) > STAGE.h - 20)) pfs -= 2;
  const tfs = (sd: any) => fitFont(sd.title || '', w - 52 - 74, 120, 48, 32, 2, 1.1);
  return <>{sides.map((sd: any, k: number) => {
    // big cards ease in without overshoot, so they never grow past their zone
    const c0 = T0(sc, sd.cue, k * 1.5); const s = ease(ramp(t, c0, 0.5)); const col = acc(sd.c || (k ? 'green' : 'amber'), sketch);
    return <div key={k} style={{ position: 'absolute', left: STAGE.x + k * (w + gap), top: STAGE.y, width: w, height: STAGE.h, borderRadius: 28,
      background: sketch ? P.card : `${col}14`, border: `4px solid ${col}`, transform: `scale(${s})`, opacity: cl(s), padding: 26, boxSizing: 'border-box', overflow: 'hidden',
      filter: sketch ? 'url(#lore-rough)' : undefined }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}><Icon name={sd.icon || 'circle'} size={60} color={col} />
        <div style={{ fontFamily: sketch ? F.hand : F.ui, fontWeight: 900, fontSize: tfs(sd), lineHeight: 1.1, color: col }}>{sd.title}</div></div>
      {(sd.points || []).map((pt: any, i: number) => {
        const it = typeof pt === 'string' ? { text: pt } : pt; const a = ramp(t, T0(sc, it.cue, c0 + 0.6 + i * 0.6), 0.4);
        return <div key={i} style={{ marginTop: 26, fontFamily: sketch ? F.hand : F.ui, fontWeight: 650, fontSize: pfs, lineHeight: 1.15, color: P.ink,
          opacity: a, transform: `translateY(${(1 - a) * 16}px)` }}>{it.text}</div>;
      })}
    </div>;
  })}</>;
};

// -------------------------------------------------------------- stat: big numbers that count on their spoken word
// lore.stat = { items: [{ value: 581, label: "attacks got through", cue: "Five", c: "rose", prefix?, suffix? }, ...], scope: "Qwen3.5-27B · AgentDojo" }
const Stat: React.FC<{ sc: Scene; L: any; t: number; P: Pal; sketch: boolean; first?: boolean }> = ({ sc, L, t, P, sketch, first }) => {
  const S = L.stat || {}; const items: any[] = S.items || []; const n = Math.max(1, items.length);
  const h = (STAGE.h - (S.scope ? 96 : 0)) / n;
  return <>
    {items.map((it, i) => {
      const c0 = T0(sc, it.cue, 0.3 + i * 1.2);
      // the video's first frame is its thumbnail in the feed: a card cued at the start is already there, at its real value
      const now = first && c0 <= 0.5; const a = now ? 1 : ease(ramp(t, c0, 0.5)); const p = now ? 1 : ease(ramp(t, c0, 1.1));
      const v = Math.round(lerp(it.from ?? 0, it.value, p)); const col = acc(it.c || (i ? 'green' : 'rose'), sketch);
      const ch = h - 24; const lfs = fitFont(it.label || '', STAGE.w - 80, ch * 0.42, 52, 32, 3, 1.15);
      const nfs = Math.min(it.size || 200, ch - wrap(it.label || '', lfs, STAGE.w - 80).length * lfs * 1.15 - 40);
      return <div key={i} style={{ position: 'absolute', left: STAGE.x, width: STAGE.w, top: STAGE.y + i * h, height: h - 24, borderRadius: 32,
        background: sketch ? P.card : `${col}1f`, border: `5px solid ${col}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        transform: `scale(${a})`, opacity: cl(a * 1.5) }}>
        <div style={{ fontFamily: F.ui, fontWeight: 900, fontSize: nfs, lineHeight: 1, color: col, letterSpacing: -4 }}>{it.prefix || ''}{v}{it.suffix || ''}</div>
        <div style={{ marginTop: 10, fontFamily: sketch ? F.hand : F.ui, fontWeight: 750, fontSize: lfs, lineHeight: 1.15, color: P.ink, textAlign: 'center', padding: '0 30px' }}>{it.label}</div>
      </div>;
    })}
    {S.scope ? <div style={{ position: 'absolute', left: STAGE.x, width: STAGE.w, top: STAGE.y + STAGE.h - 80, height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: F.code,
      fontSize: fitFont(S.scope, STAGE.w, 80, 36, 26, 2, 1.15, 0.6), lineHeight: 1.15,
      fontWeight: 700, color: P.muted, opacity: first ? 1 : ramp(t, 0.6, 0.5) }}>{S.scope}</div> : null}
  </>;
};

// -------------------------------------------------------------- the scene: background, headline, stage
const SceneC: React.FC<SceneProps> = ({ scene, index }) => {
  const t = useCurrentFrame() / FPS; const sc = scene as any as Scene; const L: any = (scene as any).lore || {};
  const sketch = !!L.sketch; const P = pal(sketch);
  // lore.heads: the headline changes on a spoken word (never before it); otherwise one headline per scene
  const ha = headAt(index, t);
  const head = ha ? ha.text : String((scene as any).headline || '');
  const parts = head.split('*');
  const hs = ha ? (ha.since < -1 ? 1 : ease(ramp(t, ha.since, 0.35))) : index === 0 ? 1 : ease(ramp(t, 0.05, 0.45));   // first frame of the video shows its headline
  const hfs = fitFont(head.replace(/\*/g, ''), HEAD.w, HEAD.h, L.head_size || 80, 50, 3, 1.12);
  const kind = L.kind || 'diagram';
  return (
    <AbsoluteFill style={{ background: P.bg }}>
      {sketch ? <SketchDefs /> : null}
      {/* living background fills the frame: drifting dot grid + a slow glow (never static, never busy) */}
      <AbsoluteFill style={{ backgroundImage: `radial-gradient(${sketch ? '#d6cdb8' : '#1e2a44'} 2.2px, transparent 2.4px)`, backgroundSize: '44px 44px',
        backgroundPosition: `${(t * 8) % 44}px ${(t * 5) % 44}px`, opacity: 0.9 }} />
      {!sketch ? <div style={{ position: 'absolute', left: 120 + 160 * Math.sin(t * 0.25), top: 500 + 120 * Math.cos(t * 0.2), width: 900, height: 900, borderRadius: 450,
        background: 'radial-gradient(circle, rgba(96,165,250,0.13), transparent 65%)' }} /> : null}
      <div key={head} style={{ position: 'absolute', left: HEAD.x, width: HEAD.w, top: HEAD.y, height: HEAD.h, overflow: 'hidden', opacity: hs, transform: `translateY(${(1 - hs) * 18}px)`,
        fontFamily: sketch ? F.hand : F.ui, fontWeight: 900, fontSize: hfs, lineHeight: 1.12, letterSpacing: sketch ? 0 : -1.5, color: P.ink }}>
        {parts.map((p, i) => <span key={i} style={{ color: i % 2 ? acc(L.c || 'amber', sketch) : P.ink }}>{p}</span>)}
      </div>
      {kind === 'stat' ? <Stat sc={sc} L={L} t={t} P={P} sketch={sketch} first={index === 0} />
        : kind === 'code' ? <Code sc={sc} L={L} t={t} P={P} sketch={sketch} />
        : kind === 'split' ? <Split sc={sc} L={L} t={t} P={P} sketch={sketch} />
        : kind === 'world' ? <World sc={sc} t={t} />
          : <Diagram sc={sc} L={L} t={t} index={index} P={P} sketch={sketch} />}
      {L.label ? <div style={{ position: 'absolute', right: 1080 - (META.x + META.w), top: META.y, height: META.h, lineHeight: `${META.h}px`, fontFamily: F.ui, fontSize: 28, fontWeight: 700,
        letterSpacing: 2, color: P.muted, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{L.label}</div> : null}
      {L.source ? <div style={{ position: 'absolute', left: META.x, top: META.y, height: META.h, lineHeight: `${META.h}px`,
        width: META.w - (L.label ? textW(L.label, 28, 0.72) + 30 : 0), fontFamily: F.ui, fontSize: 28, fontWeight: 600, color: P.muted,
        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{L.source}</div> : null}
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
  (sc.words || []).forEach((w, k) => { cur.push(w); const n = cur.map((x) => x.w).join(' ').length;
    if (/[,.?!:]$/.test(w.w) || cur.length >= 5 || n >= 30 || k === sc.words.length - 1) { chunks.push(cur); cur = []; } });
  const ci = chunks.findIndex((c, k) => t >= c[0].s - 0.05 && (k === chunks.length - 1 || t < chunks[k + 1][0].s - 0.05));
  const ch = ci >= 0 && t < chunks[ci][chunks[ci].length - 1].e + 0.6 ? chunks[ci] : null;
  if (!ch) return null;
  const keyC = sketch ? '#b45309' : '#fbbf24';
  const cfs = fitFont(ch.map((x) => x.w).join(' '), CAP.w - 52, CAP.h - 28, 62, 40, 2, 1.18);
  return <div style={{ position: 'absolute', left: CAP.x, width: CAP.w, top: CAP.y, height: CAP.h, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ padding: '14px 26px', borderRadius: 22, background: sketch ? 'rgba(255,253,247,0.94)' : 'rgba(8,13,26,0.86)', textAlign: 'center',
      fontFamily: F.ui, fontWeight: 800, fontSize: cfs, lineHeight: 1.18, maxWidth: CAP.w, maxHeight: CAP.h, overflow: 'hidden',
      textShadow: sketch ? 'none' : '0 3px 10px rgba(0,0,0,0.85)', boxShadow: '0 8px 30px rgba(0,0,0,0.35)' }}>
      {ch.map((x, k) => <span key={k} style={{ color: t >= x.s - 0.03 ? ((x as any).emph ? keyC : (sketch ? '#1f2937' : '#f8fafc')) : (sketch ? '#9ca3af' : '#64748b') }}>
        {x.w}{k < ch.length - 1 ? ' ' : ''}</span>)}
    </div>
  </div>;
};

export const loreMap: StyleDef = { Scene: SceneC, Overlay, captions: false, transition: 'cut' };   // a fade blended paper and dark scenes into grey
