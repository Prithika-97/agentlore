// lore-map "world" scenes: ONE diagram that lives for the whole video and transforms in step with the narration
// (owner's review of M1·E1, 2026-12-19: "never clear the screen mid-story").
//
// The first scene with lore.world defines every part once: nodes (x/y in a free design space; d: {x, y} = position in
// the side-by-side recap), edges (id "from>to") and badges (id "node!name": a lock, a step number ...). Every scene
// with lore.kind "world" lists steps on spoken words; the state at any moment is all steps so far, across scenes:
//   { cue, show: [ids], hide: [ids], focus: [ids] | null, band: {...} | null, active: k, dual: {...}, side, take: [...] }
// - show/hide: parts pop in / fade out; a node can take another's place (same x/y) as the other fades.
// - band: a row of cards across the top of the stage (a list the narration promises: "three options"), each card with
//   its text already in it; "active" lights one card as its definition is spoken. extra: {text, cue} adds a line.
// - take: takeaway lines in a strip at the bottom of the stage, each new line appears on its step.
// - dual: the recap: the same diagram split into two copies side by side (left/right: {title, c, nodes, edges, badges}),
//   morphing out of the single diagram; "side" lights one copy.
// The diagram is always fitted to the free part of the stage (between band and takeaway) and glides when that changes.
import React from 'react';
import { Easing, getInputProps } from 'remotion';
import type { Scene } from '../lib/types';
import { F } from '../lib/fonts';
import { Icon } from '../lib/util';
import { cueT } from './ProtocolMap';
import { ZONES, wrap, fitFont, textW, union, fitBox, type Box } from '../lib/zones';

const STAGE = ZONES.stage;
const ACC: Record<string, string> = { blue: '#60a5fa', green: '#4ade80', amber: '#fbbf24', violet: '#a78bfa', teal: '#2dd4bf', rose: '#fb7185', slate: '#94a3b8' };
const INK = '#f1f5f9', MUTED = '#94a3b8', BG = '#0b1220', CARD = '#16213a';
const col = (k?: string) => ACC[k || 'blue'] || ACC.blue;
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ramp = (t: number, a: number, d = 0.5) => cl((t - a) / d);
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const back = (x: number) => { const c = 1.4; x = cl(x); return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const BAND_GAP = 22, TAKE_LINE = 84, TITLE_H = 74, MAXZ = 1.25;

type Fit = { x: number; y: number; z: number };
const lfit = (a: Fit, b: Fit, p: number): Fit => ({ x: lerp(a.x, b.x, p), y: lerp(a.y, b.y, p), z: lerp(a.z, b.z, p) });

// ------------------------------------------------------------------ world + all steps on one timeline (built once)
let BUILT: any = null;
function build() {
  if (BUILT) return BUILT;
  const all: any[] = ((getInputProps() as any)?.scenes || []) as any[];
  const world = all.find((s) => s?.lore?.world)?.lore?.world || { nodes: [], edges: [], badges: [] };
  const nodes: Record<string, any> = {}; (world.nodes || []).forEach((n: any) => (nodes[n.id] = n));
  const edges: Record<string, any> = {}; (world.edges || []).forEach((e: any) => (edges[e.id || `${e.from}>${e.to}`] = { ...e, id: e.id || `${e.from}>${e.to}` }));
  const badges: Record<string, any> = {}; (world.badges || []).forEach((b: any) => (badges[b.id] = b));
  const evs: any[] = [];
  all.forEach((sc, i) => {
    const L = sc?.lore; if (!L || L.kind !== 'world') return;
    (L.steps || []).forEach((st: any, k: number) => evs.push({ t: sc.start + cueT(sc as Scene, st.cue, 0), i, k, st }));
  });
  evs.sort((a, b) => a.t - b.t || a.i - b.i || a.k - b.k);
  const t0 = (all[0]?.start || 0) + 0.5;      // parts shown this early are already there on the first frame (thumbnail)
  const takeLines = Math.max(0, ...evs.map((e) => (Array.isArray(e.st.take) ? e.st.take.length : 0)));
  BUILT = { all, world, nodes, edges, badges, evs, t0, takeLines };
  return BUILT;
}

// size of a node in design units: disc + one-line name tag
const geom = (n: any) => {
  const R = n.r || 95, fs = n.size || 58; const tagW = textW(n.label, fs) + 50, th = fs * 1.05 + 18;
  const w = Math.max(2 * R, tagW), h = 2 * R + 14 + th;
  return { R, fs, w, h, th };
};
const nbox = (n: any, p: { x: number; y: number }): Box => { const g = geom(n); return { x0: p.x - g.w / 2, x1: p.x + g.w / 2, y0: p.y - g.h / 2, y1: p.y + g.h / 2 }; };

// free part of the stage (stage coordinates) for a state: under the band, above the takeaway
const region = (s: any, takeLines: number) => {
  const top = s.band ? (s.band.h || 200) + BAND_GAP : 0;
  const bot = s.take.length || s.dual ? takeLines * TAKE_LINE + BAND_GAP : 0;
  return { x: 0, y: top, w: STAGE.w, h: STAGE.h - top - bot };
};
function fitSingle(s: any, B: any): Fit {
  const ids = Object.keys(s.vis).filter((id) => B.nodes[id]);
  const r = region(s, B.takeLines);
  if (!ids.length) return { x: r.w / 2, y: r.y + r.h / 2, z: 1 };
  const f = fitBox(union(ids.map((id) => nbox(B.nodes[id], B.nodes[id]))), r.w, r.h, 16, MAXZ);
  return { x: f.x, y: f.y + r.y, z: f.z };
}
function fitDual(s: any, B: any, side: 'left' | 'right'): Fit {
  const D = s.dual[side]; const r = region(s, B.takeLines); const hw = (r.w - 24) / 2;
  const bb = union((D.nodes || []).filter((id: string) => B.nodes[id]).map((id: string) => nbox(B.nodes[id], B.nodes[id].d || B.nodes[id])));
  const f = fitBox(bb, hw, r.h - TITLE_H, 10, MAXZ);
  return { x: f.x + (side === 'right' ? hw + 24 : 0), y: f.y + r.y + TITLE_H, z: f.z };
}

// state at global time T, plus the single-diagram fit, glided continuously from step to step
function stateAt(T: number) {
  const B = build();
  const s: any = { vis: {}, hid: {}, focus: null, focusT: 0, band: null, bandT: -9, bandI: 0, old: null, oldT: -9, active: -1, activeT: -9,
    dual: null, dualT: -9, side: null, sideT: -9, take: [], takeT: [] };
  let from: Fit = fitSingle(s, B), to: Fit = from, tk = -9;
  for (const e of B.evs) {
    if (e.t > T) break;
    const st = e.st; const t = e.t <= B.t0 ? -9 : e.t;
    for (const id of st.show || []) if (s.vis[id] === undefined) { s.vis[id] = t; delete s.hid[id]; }
    for (const id of st.hide || []) if (s.vis[id] !== undefined) { delete s.vis[id]; s.hid[id] = t; }
    if ('focus' in st) { s.focus = st.focus && st.focus !== 'all' ? [].concat(st.focus) : null; s.focusT = t; }
    if ('band' in st) { s.old = s.band; s.oldT = t; s.band = st.band; s.bandT = t; s.bandI = e.i; s.active = st.band?.active ?? -1; s.activeT = t; }
    if ('active' in st) { s.active = st.active; s.activeT = t; }
    if ('dual' in st) { s.dual = st.dual; s.dualT = t; }
    if ('side' in st) { s.side = st.side; s.sideT = t; }
    if ('take' in st) { const nt = st.take || []; s.takeT = nt.map((_: any, k: number) => (k < s.take.length ? s.takeT[k] : t)); s.take = nt; }
    const p = tk < -1 ? 1 : ease(ramp(e.t, tk, 0.8));
    from = lfit(from, to, p); to = fitSingle(s, B); tk = t;
  }
  const fit = tk < -1 ? to : lfit(from, to, ease(ramp(T, tk, 0.8)));
  return { s, fit, B };
}

// ------------------------------------------------------------------ drawing
type SN = { id: string; n: any; x: number; y: number; z: number; R: number; discY: number; y1: number; a: number; dim: number; on: boolean };
const screen = (n: any, p: { x: number; y: number }, f: Fit): Omit<SN, 'a' | 'dim' | 'on'> => {
  const g = geom(n); const z = f.z; const x = STAGE.x + f.x + p.x * z, y = STAGE.y + f.y + p.y * z;
  return { id: n.id, n, x, y, z, R: g.R * z, discY: y + (-g.h / 2 + g.R) * z, y1: y + (g.h / 2) * z };
};
const lerpSN = (a: any, b: any, p: number) => ({ ...b, x: lerp(a.x, b.x, p), y: lerp(a.y, b.y, p), z: lerp(a.z, b.z, p), R: lerp(a.R, b.R, p), discY: lerp(a.discY, b.discY, p), y1: lerp(a.y1, b.y1, p) });
const port = (n: SN, o: SN) => {
  const dx = o.x - n.x, dy = o.discY - n.discY, len = Math.hypot(dx, dy) || 1;
  if (dy / len > 0.35) return { x: n.x, y: n.y1 + 10 * n.z };
  return { x: n.x + (dx / len) * (n.R + 24 * n.z), y: n.discY + (dy / len) * (n.R + 24 * n.z) };
};
const curve = (a: SN, b: SN, bend = 0.16) => {
  const p0 = port(a, b), p2 = port(b, a); const dx = p2.x - p0.x, dy = p2.y - p0.y, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
  const c = { x: (p0.x + p2.x) / 2 - uy * len * bend, y: (p0.y + p2.y) / 2 + ux * len * bend };
  const at = (u: number) => ({ x: (1 - u) * (1 - u) * p0.x + 2 * (1 - u) * u * c.x + u * u * p2.x, y: (1 - u) * (1 - u) * p0.y + 2 * (1 - u) * u * c.y + u * u * p2.y });
  return { d: `M ${p0.x} ${p0.y} Q ${c.x} ${c.y} ${p2.x} ${p2.y}`, at, p2, c, nx: -uy, ny: ux };
};

const NodeV: React.FC<{ q: SN; T: number; badges: any[] }> = ({ q, T, badges }) => {
  const g = geom(q.n); const c = col(q.n.c); const pulse = q.on ? 1.06 + 0.03 * Math.sin(T * 5) : 1;
  return <div style={{ position: 'absolute', left: q.x, top: q.y, width: Math.max(g.w, 2 * g.R), transform: `translate(-50%,-50%) scale(${q.z * q.a * pulse})`,
    opacity: q.dim * cl(q.a * 1.5), display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: q.on ? 3 : 2 }}>
    <div style={{ position: 'relative', width: g.R * 2, height: g.R * 2, borderRadius: g.R, background: `${c}38`, border: `6px solid ${c}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: q.on ? `0 0 56px ${c}cc` : `0 0 18px ${c}44` }}>
      <Icon name={q.n.icon || 'circle'} size={g.R * 1.12} color={c} stroke={2.3} />
      {badges.map((b, k) => { const bc = col(b.c); const s = b.a;
        return <div key={k} style={{ position: 'absolute', right: -30, top: -26, width: 84, height: 84, borderRadius: 42, background: bc, border: `5px solid ${BG}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${s})`, opacity: cl(s * 1.5),
          fontFamily: F.ui, fontWeight: 900, fontSize: 50, color: BG }}>{b.icon ? <Icon name={b.icon} size={46} color={BG} stroke={3} /> : b.text}</div>; })}
    </div>
    <div style={{ marginTop: 14, padding: '6px 24px', borderRadius: 16, background: CARD, border: `4px solid ${c}`, fontFamily: F.ui, fontWeight: 800,
      fontSize: g.fs, color: INK, lineHeight: 1.05, whiteSpace: 'nowrap' }}>{q.n.label}</div>
  </div>;
};

const EdgeV: React.FC<{ e: any; a: SN; b: SN; dp: number; alpha: number; T: number; t0: number; label: boolean; packets: boolean; lp?: { x: number; y: number } }> = ({ e, a, b, dp, alpha, T, t0, label, packets, lp }) => {
  const g = curve(a, b, e.bend ?? 0.16); const c = col(e.c); const z = Math.min(a.z, b.z);
  const ang = Math.atan2(g.p2.y - g.c.y, g.p2.x - g.c.x) * 180 / Math.PI;
  const per = e.period || 1.6; const u = T > t0 + 0.7 ? ((T - t0 - 0.7) % per) / per : -1; const pt = u >= 0 ? g.at(ease(u)) : null;
  const m = lp || g.at(e.lu ?? 0.5); const lo = lp ? 0 : (e.lo ?? 0) * z; const ls = label && e.label ? back(ramp(T, t0 + 0.35, 0.45)) : 0;
  return <>
    <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: alpha, zIndex: 1 }}>
      <path d={g.d} pathLength={1} fill="none" stroke={c} strokeWidth={11 * z} strokeLinecap="round" strokeDasharray={e.dash ? `${0.03} ${0.03}` : 1} strokeDashoffset={e.dash ? 0 : 1 - dp} opacity={e.dash ? dp : 1} />
      {dp >= 1 ? <polygon points={`${-24 * z},${-16 * z} ${6 * z},0 ${-24 * z},${16 * z}`} fill={c} transform={`translate(${g.p2.x},${g.p2.y}) rotate(${ang})`} /> : null}
    </svg>
    {packets && pt && dp >= 1 && e.packet !== false ? <div style={{ position: 'absolute', left: pt.x - 18 * z, top: pt.y - 18 * z, width: 36 * z, height: 36 * z, borderRadius: 18 * z,
      background: c, boxShadow: `0 0 22px ${c}`, opacity: alpha * (Math.sin(u * Math.PI) * 0.9 + 0.1), zIndex: 1 }} /> : null}
    {ls > 0 ? <div style={{ position: 'absolute', left: m.x + g.nx * lo, top: m.y + g.ny * lo, transform: `translate(-50%,-50%) scale(${ls * z})`, opacity: alpha, zIndex: 4,
      padding: '6px 18px', borderRadius: 14, background: BG, border: `4px solid ${c}`, fontFamily: F.code, fontSize: 46, fontWeight: 700, color: c, whiteSpace: 'nowrap' }}>{e.label}</div> : null}
  </>;
};

// one graph (the single diagram, or one copy of the recap)
function Graph({ B, s, T, place, ids, eids, bids, alphaOf, onOf, dpOf, label, packets, keepOut }: any) {
  const q: Record<string, SN> = {};
  ids.forEach((id: string) => { const n = B.nodes[id]; if (!n) return; const p = place(n); if (!p) return;
    q[id] = { ...p, a: alphaOf(id), dim: 1, on: false } as SN; });
  const focus: string[] | null = s.focus;
  Object.values(q).forEach((x) => { x.on = onOf(x.id); if (focus && !focus.includes(x.id) && !x.on) x.dim = 0.42; });
  // arrow labels: the first spot along the arrow (either side) that covers no node and no other label
  const occ: Box[] = Object.values(q).filter((x) => x.a > 0.05).map((x) => { const g = geom(x.n); const hw = (Math.max(g.w, 2 * g.R) / 2) * x.z;
    return { x0: x.x - hw, x1: x.x + hw, y0: x.y - (g.h / 2) * x.z, y1: x.y + (g.h / 2) * x.z }; }).concat(keepOut || []);
  const lps: Record<string, { x: number; y: number }> = {};
  if (label) eids.forEach((eid: string) => { const e = B.edges[eid]; if (!e?.label || !q[e.from] || !q[e.to] || dpOf(eid).alpha <= 0.01) return;
    const g = curve(q[e.from], q[e.to], e.bend ?? 0.16); const z = Math.min(q[e.from].z, q[e.to].z);
    const lw = (String(e.label).length * 46 * 0.6 + 50) * z, lh = (46 * 1.15 + 22) * z; let best: any = null;
    for (const u of [e.lu ?? 0.5, 0.4, 0.6, 0.3, 0.7, 0.22, 0.78]) for (const k of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5]) {
      const m = g.at(u); const x = m.x + g.nx * k * 34 * z, y = m.y + g.ny * k * 34 * z; const bx = { x0: x - lw / 2, x1: x + lw / 2, y0: y - lh / 2, y1: y + lh / 2 };
      let c = 0; for (const o of occ) c += Math.max(0, Math.min(bx.x1, o.x1 + 6) - Math.max(bx.x0, o.x0 - 6)) * Math.max(0, Math.min(bx.y1, o.y1 + 6) - Math.max(bx.y0, o.y0 - 6));
      c += (Math.abs(k) * 6 + Math.abs(u - 0.5) * 30) * z;   // prefer on the arrow, near its middle
      if (!best || c < best.c) best = { x, y, bx, c };
    }
    if (best) { lps[eid] = { x: best.x, y: best.y }; occ.push(best.bx); } });
  return <>
    {eids.map((eid: string) => { const e = B.edges[eid]; if (!e || !q[e.from] || !q[e.to]) return null; const d = dpOf(eid); if (d.dp <= 0 || d.alpha <= 0.01) return null;
      const dim = focus && !(focus.includes(e.from) && focus.includes(e.to)) ? 0.42 : 1;
      return <EdgeV key={eid} e={e} a={q[e.from]} b={q[e.to]} dp={d.dp} alpha={d.alpha * dim * Math.min(q[e.from].a, q[e.to].a, 1)} T={T} t0={d.t0} label={label} packets={packets && dim === 1} lp={lps[eid]} />; })}
    {Object.values(q).filter((x) => x.a > 0.001).map((x) => <NodeV key={x.id} q={x} T={T}
      badges={bids.filter((b: string) => B.badges[b]?.node === x.id).map((b: string) => ({ ...B.badges[b], a: alphaOf(b) })).filter((b: any) => b.a > 0.01)} />)}
  </>;
}

const appear = (t: number | undefined, T: number, d = 0.5) => (t === undefined ? 0 : t < -1 ? 1 : back(ramp(T, t, d)));
const fade = (t: number | undefined, T: number) => (t === undefined ? 0 : 1 - ramp(T, t, 0.4));

function Band({ band, t0, T, active, activeT, alpha, scene }: any) {
  const items: any[] = band.items || []; const n = Math.max(1, items.length); const gap = 18; const w = (STAGE.w - gap * (n - 1)) / n; const h = band.h || 200;
  const a = t0 < -1 ? 1 : ease(ramp(T, t0, 0.5));
  // list cards share one size: the longest word must fit the card width, and the longest label at most 2 lines
  const word = Math.max(1, ...items.map((it) => Math.max(...String(it.label).split(' ').map((x) => x.length))));
  const listFs = Math.min(54, (w - 50) / (word * 0.57), ...items.map((it) => fitFont(it.label, w - 50, h - 96, 54, 28, 2, 1.1, 0.57)));
  return <>{items.map((it, k) => {
    const c = col(it.c); const on = active === k; const any = active >= 0; const p = ease(ramp(T, activeT, 0.35));
    const op = any ? (on ? 1 : lerp(1, 0.45, p)) : 1; const sc = on ? lerp(1, 1.04, p) : 1;
    const stack = !it.text;   // a list card: number on top, name below, as large as the card allows
    const lfs = stack ? listFs : fitFont(it.label, w - 50 - (it.n || it.icon ? 70 : 0), 60, 50, 28, 1, 1.1, 0.64);
    const xt = it.extra ? scene.start + cueT(scene as Scene, it.extra.cue, 1) : 1e9; const xa = ease(ramp(T, xt, 0.4));
    const lines = it.text ? wrap(it.text, 38, w - 40) : [];
    return <div key={k} style={{ position: 'absolute', left: STAGE.x + k * (w + gap), top: STAGE.y + (1 - a) * -20, width: w, height: h, boxSizing: 'border-box',
      borderRadius: 26, border: `5px solid ${c}`, background: on ? `${c}30` : `${c}14`, padding: '16px 20px', opacity: alpha * a * op, transform: `scale(${sc})`,
      boxShadow: on ? `0 0 40px ${c}88` : 'none', zIndex: 5, display: 'flex', flexDirection: 'column', justifyContent: lines.length ? 'flex-start' : 'center' }}>
      <div style={{ display: 'flex', flexDirection: stack ? 'column' : 'row', alignItems: 'center', gap: stack ? 8 : 14 }}>
        {it.n ? <div style={{ minWidth: 56, height: 56, borderRadius: 28, background: c, color: BG, fontFamily: F.ui, fontWeight: 900, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{it.n}</div>
          : it.icon ? <Icon name={it.icon} size={54} color={c} /> : null}
        <div style={{ fontFamily: F.ui, fontWeight: 900, fontSize: lfs, color: c, lineHeight: 1.1, textAlign: stack ? 'center' : undefined, whiteSpace: stack ? 'normal' : 'nowrap' }}>{it.label}</div>
      </div>
      {lines.map((l, i) => <div key={i} style={{ marginTop: i ? 0 : 10, fontFamily: F.ui, fontWeight: 700, fontSize: 38, lineHeight: 1.18, color: INK }}>{l}</div>)}
      {it.extra ? <div style={{ marginTop: 8, fontFamily: F.ui, fontWeight: 800, fontSize: 36, lineHeight: 1.15, color: c, opacity: xa, transform: `translateY(${(1 - xa) * 10}px)` }}>{it.extra.text}</div> : null}
    </div>;
  })}</>;
}

const Accent: React.FC<{ text: string; c: string }> = ({ text, c }) => <>{String(text).split('*').map((p, i) => <span key={i} style={{ color: i % 2 ? c : INK }}>{p}</span>)}</>;

export const World: React.FC<{ sc: Scene; t: number }> = ({ sc, t }) => {
  const T = sc.start + t; const { s, fit, B } = stateAt(T);
  const allIds = Object.keys(B.nodes), allE = Object.keys(B.edges), allB = Object.keys(B.badges);
  const alphaOf = (id: string) => (s.vis[id] !== undefined ? appear(s.vis[id], T) : fade(s.hid[id], T));
  const dpOf = (eid: string) => s.vis[eid] !== undefined ? { dp: s.vis[eid] < -1 ? 1 : ease(ramp(T, s.vis[eid], 0.7)), alpha: 1, t0: s.vis[eid] }
    : { dp: 1, alpha: fade(s.hid[eid], T), t0: s.hid[eid] ?? 0 };
  const onOf = (id: string) => !!s.focus && s.focus.includes(id);
  const single = (n: any) => screen(n, n, fit);
  const pm = s.dual ? ease(ramp(T, s.dualT, 0.9)) : 0;           // morph single -> side by side
  const r = region(s, B.takeLines);
  const keepOut: Box[] = [];
  if (s.band) keepOut.push({ x0: 0, x1: 1080, y0: 0, y1: STAGE.y + (s.band.h || 200) + 8 });
  if (s.take.length || s.dual) keepOut.push({ x0: 0, x1: 1080, y0: STAGE.y + STAGE.h - B.takeLines * TAKE_LINE - 8, y1: 1920 });
  let body: React.ReactNode;
  if (!s.dual) {
    body = <Graph B={B} s={s} T={T} place={single} ids={allIds} eids={allE} bids={allB} alphaOf={alphaOf} onOf={onOf} dpOf={dpOf} label packets keepOut={keepOut} />;
  } else {
    const L = s.dual.left, R = s.dual.right; const fl = fitDual(s, B, 'left'), fr = fitDual(s, B, 'right');
    const inL = new Set(L.nodes || []);
    const sideOp = (k: string) => (s.side && s.side !== k ? lerp(1, 0.4, ease(ramp(T, s.sideT, 0.35))) : 1);
    const ns = { ...s, focus: null };
    const copy = (D: any, f: Fit, k: 'left' | 'right', morph: boolean) => {
      const ap = k === 'left' ? 1 : ease(ramp(T, s.dualT + 0.35, 0.6));
      return <div style={{ position: 'absolute', inset: 0, opacity: sideOp(k) * ap }}>
        <Graph B={B} s={ns} T={T} ids={D.nodes || []} eids={D.edges || []} bids={D.badges || []}
          place={(n: any) => { const dq = screen(n, n.d || n, f); return morph && s.vis[n.id] !== undefined ? lerpSN(single(n), dq, pm) : dq; }}
          alphaOf={(id: string) => (morph && s.vis[id] !== undefined) || (B.badges[id] && morph && s.vis[id] !== undefined) ? 1 : ease(ramp(T, s.dualT + 0.3, 0.5))}
          onOf={() => s.side === k} dpOf={(eid: string) => (morph && s.vis[eid] !== undefined ? { dp: 1, alpha: 1, t0: s.vis[eid] } : { dp: ease(ramp(T, s.dualT + 0.4, 0.7)), alpha: 1, t0: s.dualT + 0.4 })}
          label={false} packets={s.side === k} />
        <div style={{ position: 'absolute', left: STAGE.x + (k === 'right' ? (r.w + 24) / 2 : 0), width: (r.w - 24) / 2, top: STAGE.y + r.y, height: TITLE_H, display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontFamily: F.ui, fontWeight: 900, fontSize: 56, color: col(D.c), opacity: ease(ramp(T, s.dualT + 0.3, 0.5)) }}>{D.title}</div>
      </div>;
    };
    body = <>
      {/* the single diagram's other parts fade while the left copy forms out of it */}
      <div style={{ position: 'absolute', inset: 0, opacity: 1 - pm }}>
        <Graph B={B} s={s} T={T} place={single} ids={allIds.filter((id) => !inL.has(id))} eids={allE.filter((e) => !(L.edges || []).includes(e))} bids={allB}
          alphaOf={alphaOf} onOf={onOf} dpOf={dpOf} label packets={false} />
      </div>
      {copy(L, fl, 'left', true)}
      {copy(R, fr, 'right', false)}
    </>;
  }
  const oldA = s.old ? 1 - ramp(T, s.oldT, 0.3) : 0;
  return <>
    {body}
    {s.old && oldA > 0 ? <Band band={s.old} t0={-9} T={T} active={-1} activeT={-9} alpha={oldA} scene={B.all[s.bandI]} /> : null}
    {s.band ? <Band band={s.band} t0={s.bandT} T={T} active={s.active} activeT={s.activeT} alpha={1} scene={B.all[s.bandI]} /> : null}
    {s.take.map((ln: any, k: number) => { const a = s.takeT[k] < -1 ? 1 : ease(ramp(T, s.takeT[k], 0.45)); const y = STAGE.y + STAGE.h - B.takeLines * TAKE_LINE + k * TAKE_LINE;
      return <div key={k} style={{ position: 'absolute', left: STAGE.x, width: STAGE.w, top: y, height: TAKE_LINE - 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: 20, background: `${col(ln.c)}1c`, border: `4px solid ${col(ln.c)}`, opacity: a, transform: `translateY(${(1 - a) * 14}px)`, zIndex: 5,
        fontFamily: F.ui, fontWeight: 900, fontSize: fitFont(ln.text.replace(/\*/g, ''), STAGE.w - 40, 70, 50, 34, 1), color: INK }}>{/* one box: as bare flex children the space before the accent word is dropped */}<span style={{ whiteSpace: 'nowrap' }}><Accent text={ln.text} c={col(ln.c)} /></span></div>; })}
  </>;
};

// ------------------------------------------------------------------ headline timeline
// lore.heads = [{cue, text}]: the headline changes on the spoken word where the narration changes topic, never
// before. Until a scene's first head cue, the previous scene's last headline stays up.
const htext = (x: any, lang: string) => (x && typeof x === 'object' ? x[lang] || x.en || '' : String(x || ''));
function headsOf(sc: any, lang: string): { t: number; text: string }[] {
  const H = sc?.lore?.heads; if (!Array.isArray(H) || !H.length) return [{ t: 0, text: String(sc?.headline || '') }];
  return H.map((h: any) => ({ t: cueT(sc as Scene, h.cue, 0), text: htext(h.text, lang) })).sort((a, b) => a.t - b.t);
}
export function headAt(index: number, t: number): { text: string; since: number } | null {
  const P = getInputProps() as any; const all: any[] = P?.scenes || []; const lang = P?.lang || 'en';
  if (!all[index]?.lore?.heads) return null;
  const H = headsOf(all[index], lang); let cur = -1; H.forEach((h, k) => { if (t >= h.t - 0.02) cur = k; });
  if (cur >= 0) return { text: H[cur].text, since: index === 0 && H[cur].t <= 0.3 ? -9 : H[cur].t };
  for (let i = index - 1; i >= 0; i--) { const h = headsOf(all[i], lang); if (h.length) return { text: h[h.length - 1].text, since: -9 }; }
  return { text: H[0].text, since: -9 };
}
