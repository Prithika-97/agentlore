// Layout zones for the 1080x1920 frame, shared by every scene of a style that uses them (lore-map today).
// Each element has its own band, so text can never sit on a diagram: everything is fitted INTO its band (scaled or
// wrapped), never allowed to spill out of it. The top 250 px and bottom 350 px stay free of key content because
// Instagram and YouTube draw their own UI there (status/search bar on top; title, channel name and buttons below).
//
//   y    0-250   platform UI (kept clear)
//   y  260-440   HEAD   headline, at most 3 lines, font shrinks to fit
//   y  448-488   META   source line (left) and "illustration" label (right), one line, cut with "..." if too long
//   y  500-1270  STAGE  diagram / code / split / stat, scaled to fit, never cropped
//   y 1290-1550  CAP    captions, at most 2 lines, font shrinks to fit, on a dark backing with a shadow
//   y 1570-1920  platform UI (kept clear)
// Left/right: x 60-940. The right edge stays clear of the like/comment/share buttons both apps draw at x > 950.

export const FRAME = { w: 1080, h: 1920 };
export const CLEAR = { top: 250, bottom: 350 };
export const X = { x0: 60, x1: 940 };
export const W = X.x1 - X.x0;
export const ZONES = {
  head: { x: X.x0, y: 260, w: W, h: 180 },
  meta: { x: X.x0, y: 448, w: W, h: 40 },
  stage: { x: X.x0, y: 500, w: W, h: 770 },
  cap: { x: X.x0, y: 1290, w: W, h: 260 },
} as const;

export type Box = { x0: number; y0: number; x1: number; y1: number };

// Rough text width for the UI fonts (bold sans ~0.56 em per character, mono ~0.6). Used only to choose a font size
// and wrap points, so it errs on the wide side.
export const textW = (s: string, fs: number, k = 0.56) => String(s || '').length * fs * k;

// Greedy word wrap with the estimate above; returns the lines.
export function wrap(s: string, fs: number, width: number, k = 0.56): string[] {
  const words = String(s || '').split(/\s+/).filter(Boolean); const out: string[] = []; let cur = '';
  for (const w of words) {
    const nxt = cur ? `${cur} ${w}` : w;
    if (cur && textW(nxt, fs, k) > width) { out.push(cur); cur = w; } else cur = nxt;
  }
  if (cur) out.push(cur);
  return out.length ? out : [''];
}

// Largest font size in [min, max] whose wrapped text fits `maxLines` lines and the box height.
export function fitFont(s: string, width: number, height: number, max: number, min: number, maxLines: number, lh = 1.15, k = 0.56): number {
  for (let fs = max; fs > min; fs -= 2) {
    const n = wrap(s, fs, width, k).length;
    if (n <= maxLines && n * fs * lh <= height) return fs;
  }
  return min;
}

export const overlaps = (a: Box, b: Box, m = 0) => a.x0 < b.x1 + m && b.x0 < a.x1 + m && a.y0 < b.y1 + m && b.y0 < a.y1 + m;
export const area = (a: Box, b: Box) => Math.max(0, Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0)) * Math.max(0, Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0));
export const union = (bs: Box[]): Box => bs.reduce((u, b) => ({ x0: Math.min(u.x0, b.x0), y0: Math.min(u.y0, b.y0), x1: Math.max(u.x1, b.x1), y1: Math.max(u.y1, b.y1) }),
  { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity });

// Uniform scale + offset that puts `bb` inside a w x h zone with padding, centred; never crops. Small diagrams may be
// enlarged a little (up to `grow`) so the stage is not half empty.
export function fitBox(bb: Box, w: number, h: number, pad = 16, grow = 1.12) {
  const bw = Math.max(1, bb.x1 - bb.x0), bh = Math.max(1, bb.y1 - bb.y0);
  const z = Math.min(grow, (w - 2 * pad) / bw, (h - 2 * pad) / bh);
  return { z, x: (w - bw * z) / 2 - bb.x0 * z, y: (h - bh * z) / 2 - bb.y0 * z };
}
