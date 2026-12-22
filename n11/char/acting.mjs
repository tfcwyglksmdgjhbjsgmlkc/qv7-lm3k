// Shared acting vocabulary: faces, hand targets, pose mixing. Keys are [t, pose, ease s]; hands [dx, dy, elbow] from the shoulders in card cm.
import fs from 'fs';
const CJ = process.env.CJ ?? '/home/user/cj';
export const PLAN = n => { try { return JSON.parse(fs.readFileSync(`${CJ}/char/plan_${n}.json`)); } catch { return {}; } };
export const F = {
  calm:   { look: -0.3, smile: 0.25, browL: [0.9, 0.08], browR: [0.9, -0.08], lidL: 0, lidR: 0, wide: 0, open: 0, sq: 0, press: 0, smirk: 0, teeth: 0, lidBL: 0, lidBR: 0, gy: 0, gx: 0, tilt: 0, blush: 0, tear: 0, sweat: 0 },
  shock:  { smile: -0.4, browL: [4, 0.2], browR: [4, -0.2], wide: 1, open: 0.8, lidL: 0, lidR: 0, sq: 0, press: 0 },
  angry:  { smile: -0.6, browL: [-2.2, -0.7], browR: [-2.2, 0.7], wide: 0.15, sq: 0.35, lidL: 0.22, lidR: 0.22, open: 0 },
  stern:  { smile: -0.4, browL: [-1, -0.35], browR: [-1, 0.35], wide: 0, sq: 0.1, lidL: 0.2, lidR: 0.2, open: 0 },
  worry:  { smile: -0.35, browL: [1.6, 0.8], browR: [1.6, -0.8], wide: 0.25, sq: 0, lidL: 0.05, lidR: 0.05 },
  sad:    { smile: -0.5, browL: [1.2, 0.7], browR: [1.2, -0.7], wide: 0, lidL: 0.42, lidR: 0.42, sq: 0, open: 0 },
  resolve:{ smile: 0.1, browL: [-1, -0.35], browR: [-1, 0.35], wide: 0, lidL: 0.22, lidR: 0.22, press: 1, sq: 0.05 },
  focus:  { smile: 0.05, browL: [-0.6, -0.2], browR: [-0.4, 0.15], lidL: 0.3, lidR: 0.3, gy: -0.6, smirk: 0.25, press: 0 },
  delight:{ smile: 0.75, browL: [2.2, 0.1], browR: [2.2, -0.1], wide: 0.35, lidL: 0, lidR: 0, teeth: 1, press: 0, smirk: 0, sq: 0 },
  amazed: { smile: 0.45, browL: [3.2, 0.25], browR: [3.2, -0.25], wide: 0.75, lidL: 0, lidR: 0, open: 0.2, press: 0 },
  joy:    { smile: 1.0, browL: [2.5, 0.2], browR: [2.5, -0.2], wide: 0.2, lidBL: 0.5, lidBR: 0.5, teeth: 1, blush: 0.8, open: 0.25 },
  proud:  { smile: 0.6, browL: [0.8, 0], browR: [0.8, 0], lidL: 0.15, lidR: 0.15, wide: 0, blush: 0, open: 0, teeth: 0, lidBL: 0.2, lidBR: 0.2 },
  smirk:  { smile: 0.35, smirk: 0.8, browL: [3, 0.2], browR: [-0.6, 0.2], lidL: 0, lidR: 0.28, wide: 0, open: 0, teeth: 0 },
  sly:    { smile: 0.3, smirk: 0.9, browL: [1.8, 0.1], browR: [-0.8, 0.3], lidL: 0.3, lidR: 0.38, wide: 0, open: 0, teeth: 0, gx: 0.3 },
  cry:    { smile: -0.85, browL: [3.0, 1.5], browR: [3.0, -1.5], wide: 0.2, lidL: 0.25, lidR: 0.25, lidBL: 0.2, lidBR: 0.2, open: 0.3, sq: 0.2, press: 0, teeth: 0, tear: 1 },
  terror: { smile: -0.6, browL: [4.2, 0.9], browR: [4.2, -0.9], wide: 1, open: 0.65, lidL: 0, lidR: 0, sq: 0.3, press: 0, teeth: 1, sweat: 1 },
  relief: { smile: 0.6, browL: [2.4, 1.1], browR: [2.4, -1.1], wide: 0, lidL: 0.95, lidR: 0.95, lidBL: 0.3, lidBR: 0.3, open: 0.3, teeth: 0, tear: 0.6 },
  pant:   { smile: -0.3, browL: [2.4, 0.7], browR: [2.4, -0.7], wide: 0.5, open: 0.45, lidL: 0, lidR: 0, sq: 0.1, sweat: 0.8 },
  bored:  { smile: -0.15, browL: [-0.2, 0], browR: [-0.2, 0], lidL: 0.45, lidR: 0.45, wide: 0, open: 0, press: 0.4 },
};
export const f = (base, more = {}) => ({ face: { ...F.calm, ...F[base], ...more } });
const H4 = h => h.length >= 4 ? h : [h[0], h[1], h[2] ?? 1, 2];   // 4th value: how far out to the side the hand sits when facing us
export const H = (B, Fh, extra = {}) => ({ hands: { B: H4(B), F: H4(Fh) }, ...extra });
export const mix = (...ps) => { const o = {}; for (const p of ps) for (const [k, v] of Object.entries(p)) o[k] = (v && typeof v === 'object' && !Array.isArray(v) && o[k]) ? { ...o[k], ...v } : v; return o; };
export const REST = H([4, -38, 1], [-3, -38, 1]);
export const HIPS = H([10, -22, -1], [-10, -22, -1]);          // hands on hips
export const POCKETS = H([6, -30, 1], [-6, -30, 1]);
export const DESK = H([12, -22, 1], [-14, -22, 1]);           // hands resting forward on a desk
export const WRITE = H([10, -20, 1], [-16, -18, 1]);          // writing
export const POINT = H([4, -38, 1], [-30, 6, 1]);             // pointing forward
export const SHRUG = H([16, -14, 1], [-16, -14, 1]);
export const OPEN = H([14, -20, 1], [-18, -18, 1]);           // palms open, explaining
export const ear = H([4, -38, 1], [-17, 10, 1]);              // front hand to the ear (headphones, telephone), beside the head, never over the eye
// talk gestures: small hand beats while speaking, from t0 to t1
export const beats = (P, t, t0, t1, amp = 4, hz = 1.7) => { if (t > t0 && t < t1) { const w = Math.min(1, (t - t0) / 0.3, (t1 - t) / 0.3); P.hands.F[1] += Math.sin((t - t0) * 2 * Math.PI * hz) * amp * w; P.hands.F[0] += Math.cos((t - t0) * 2 * Math.PI * hz * 0.5) * amp * 0.4 * w; } };
