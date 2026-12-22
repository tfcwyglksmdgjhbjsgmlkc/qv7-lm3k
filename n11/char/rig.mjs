// Cochrane short rig: RicksClips-style cast (big round white heads, thick ink, dot eyes, solid outfits)
// with a full face rig: eyelids (blinks, squints), pupils (darts), two-part brows, viseme mouths.
// Card space: x -100..100, y -5..195 (cm). Characters face LEFT (-x); mirroring happens on the Blender card.
import { JSDOM } from 'jsdom';
const dom = new JSDOM('<!DOCTYPE html><body></body>');
globalThis.window = dom.window; globalThis.document = dom.window.document; globalThis.self = dom.window;
export const THREE = await import('three');
const { SVGRenderer } = await import('three/addons/renderers/SVGRenderer.js');
const { Resvg } = await import('@resvg/resvg-js');

export const SIZE = +(process.env.CARD_SIZE || 1400); const PX = SIZE / 200;
const INK = 0x16120f;
// skin: a warm light tone with a soft shade (the old pure white read too bright on screen)
export const SKIN = 0xefd8c2, SKIN_SH = 0xd6b49a;
export const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
export const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const V = (x, y) => new THREE.Vector2(x, y);
export const circ = (cx, cy, r, n = 40, sy = 1) => Array.from({ length: n }, (_, i) => [cx + Math.cos(i / n * 6.2832) * r, cy + Math.sin(i / n * 6.2832) * r * sy]);
export function fill(g, pts, color, z, ow = 1.2, smooth = true) {
  let p = pts.map(q => V(q[0], q[1])); if (smooth) p = new THREE.SplineCurve([...p, p[0]]).getPoints(p.length * 8);
  const m = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(p)), new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })); m.position.z = z; g.add(m);
  if (ow) line(g, [...p.map(q => [q.x, q.y]), [p[0].x, p[0].y]], z + 0.003, ow, INK, false);
}
export function line(g, pts, z, wcm = 3.0, color = INK, smooth = true) {
  let p = pts.map(q => V(q[0], q[1])); if (smooth && p.length > 2) p = new THREE.SplineCurve(p).getPoints(p.length * 8);
  g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(p.map(q => new THREE.Vector3(q.x, q.y, z))), new THREE.LineBasicMaterial({ color, linewidth: wcm * PX })));
}
function limb(g, pts, z, w, color) { line(g, pts, z, w + 2.4, INK, false); line(g, pts, z + 0.004, w, color, false); }
export function ik(a, b, l1, l2, s) {
  const dx = b[0] - a[0], dy = b[1] - a[1]; const d = Math.max(0.5, Math.min(Math.hypot(dx, dy), l1 + l2 - 0.05));
  const ang = Math.atan2(dy, dx), c = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  const e = [a[0] + Math.cos(ang + s * c) * l1, a[1] + Math.sin(ang + s * c) * l1];
  const L = Math.hypot(b[0] - e[0], b[1] - e[1]) || 1e-6;
  return [e, [e[0] + (b[0] - e[0]) * l2 / L, e[1] + (b[1] - e[1]) * l2 / L]];
}
const lerp = (a, b, k) => a + (b - a) * k;
// ---- turning: Q = how far the character faces us (0 = profile, 1 = front). At Q = 1 every part is drawn mirror-symmetric,
// so the left/right swap at the middle of a turn can't be seen. SY pulls a shape toward its symmetric version
// (point i pairs with point (s - i) mod n); SH folds a one-sided shading patch away into its outer edge.
let Q = 0, BK = 0, FV = 1;   // BK: 0 = front half, 1 = seen from straight behind; FV: how much of the face we still see
const SY = (pts, s) => { if (Q <= 0) return pts; const n = pts.length; s = s ?? n - 1;
  return pts.map((p, i) => { const m = pts[((s - i) % n + n) % n]; return [lerp(p[0], (p[0] - m[0]) / 2, Q), lerp(p[1], (p[1] + m[1]) / 2, Q)]; }); };
// right edge of a closed outline at height y (where its boundary crosses y)
const edgeX = (poly, y) => { let m = -1e9; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length];
  if ((a[1] - y) * (b[1] - y) <= 0 && a[1] !== b[1]) m = Math.max(m, a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1])); else if (a[1] === y) m = Math.max(m, a[0]); } return m; };
// fold a shading patch into the outline's right edge as the figure turns to face us (lim: a number, or the outline itself)
const SH = (pts, lim) => { if (Q <= 0) return pts; return pts.map(p => { const e = Array.isArray(lim) ? edgeX(lim, p[1]) - 0.8 : Math.min(lim ?? 1e9, Math.max(...pts.map(q => q[0])));
  const x = Math.min(p[0], e); return [e - (e - x) * (1 - Q), p[1]]; }); };
const maxX = pts => Math.max(...pts.map(p => p[0]));
// move a detail shape with the outline it sits on: each point takes the shift of the nearest outline point
const FOLLOW = (pts, orig, sym) => Q <= 0 ? pts : pts.map(p => { let bi = 0, bd = 1e9; orig.forEach((o, i) => { const d = (o[0] - p[0]) ** 2 + (o[1] - p[1]) ** 2; if (d < bd) { bd = d; bi = i; } });
  return [p[0] + sym[bi][0] - orig[bi][0], p[1] + sym[bi][1] - orig[bi][1]]; });

const SHADE = (c, k) => (Math.round(((c >> 16) & 255) * k) << 16) | (Math.round(((c >> 8) & 255) * k) << 8) | Math.round((c & 255) * k);
// ------------------------------------------------------------------ legs / locomotion
// Walk built on the classic keys: contact -> down (lowest, just after contact) -> passing -> up (highest, push off).
function legs(P) {
  const t = P.t, mode = P.loco ?? 'stand', HIPY = P.hipY ?? 76, LT = 37, LS = 37;
  let hipx = 0, hipy = HIPY, F = [[-6, 0, 0], [7, 0, 0]], bob = 0, twist = 0, p = 0;
  if (mode === 'walk') {
    const W = clamp(P.walkW ?? 1, 0, 1);                    // 0 -> standing, 1 -> full walk (eases starts and stops)
    const st = 0.6, v = Math.max(1, P.vcard ?? 70);
    const f = Math.max(P.cadence ?? 0.95, v * st / 44);     // cycles per second, raised if the stride would split the legs
    const L = v * st / f;                                   // planted foot sweeps exactly the card speed -> no sliding
    p = P.wphase ?? ((t * f) % 1);
    F = [0, 0.5].map(o => {
      const q = (p + o) % 1;
      if (q < st) { const u = q / st; return [lerp(-6 + 13 * o, -L / 2 + L * u, W), 0, W * (u < 0.12 ? 0.45 * (1 - u / 0.12) : (u > 0.72 ? -(u - 0.72) * 1.9 : 0))]; }
      const u = (q - st) / (1 - st), e = 0.5 - 0.5 * Math.cos(Math.PI * u);
      return [lerp(-6 + 13 * o, L / 2 - L * e, W), W * (12 * Math.sin(Math.PI * u) + (u < 0.3 ? u * 10 : 0)), W * (u < 0.25 ? -0.6 * (1 - u / 0.25) : (u > 0.75 ? 0.25 * (u - 0.75) / 0.25 : 0.12))];
    });
    // down pose a little after each contact (p=0 and p=0.5), up pose before the next contact
    bob = W * (-Math.cos(4 * Math.PI * (p - 0.09)) * 2.6); hipy = HIPY - 2.5 * W + bob; twist = W * Math.sin(2 * Math.PI * p);
    hipx = W * 1.2 * Math.sin(2 * Math.PI * p);
    // blend in the standing idle as the walk fades, so starting and stopping never pops
    const s0 = Math.sin(t * 1.1 + (P.seed ?? 0)) * (P.idle ?? 1);
    hipx += (1 - W) * s0 * 1.6; hipy += (1 - W) * (-1 + Math.sin(t * 2.3) * 0.45 - Math.abs(s0) * 0.5 + 2.5 * W);
  } else {
    // standing, sitting, or anywhere between (sitW 0..1 eases a sit-down or a stand-up, so it never pops)
    const sw = mode === 'sit' ? 1 : clamp(P.sitW ?? 0, 0, 1), k = sw * sw * (3 - 2 * sw);
    const s = Math.sin(t * 1.1 + (P.seed ?? 0)) * (P.idle ?? 1) * (1 - k);    // slow weight shift
    hipx = s * 1.6; hipy = lerp(HIPY - 1 + Math.sin(t * 2.3) * 0.45 - Math.abs(s) * 0.5, P.seatY ?? 46, k);
    F = [[lerp(-6, -30, k), 0, 0], [lerp(7, -24, k), 0, 0]];
  }
  if (Q > 0) { hipx *= 1 - 0.6 * Q; F = F.map((f, i) => [lerp(f[0], i ? 6 : -6, Q), f[1], f[2] * (1 - Q)]); }
  if (P.turnP !== undefined && mode !== 'walk') {   // the feet step round through the turn: back foot first, then the front one
    const u = P.turnP, lift = (a, b) => (u > a && u < b) ? Math.sin(Math.PI * (u - a) / (b - a)) : 0;
    const l0 = lift(0.04, 0.52), l1 = lift(0.42, 0.92);
    F = [[F[0][0] - l0 * 2.5, F[0][1] + l0 * 6, F[0][2] - l0 * 0.3], [F[1][0] + l1 * 2.5, F[1][1] + l1 * 6, F[1][2] - l1 * 0.3]];
    hipy -= 1.6 * Math.sin(Math.PI * u);
  }
  hipy -= (P.crouch ?? 0) * 14;
  return { hip: [hipx, hipy], F, bob, twist, p, LT, LS };
}

// ------------------------------------------------------------------ character
export function character(P) {
  const root = new THREE.Group(), g = new THREE.Group(); root.add(g);
  const fl = P.flip ?? 1; Q = ease((1 - Math.abs(fl) - 0.1) / 0.8); BK = clamp(P.back ?? 0, 0, 1); FV = 1 - ease(BK / 0.35);
  root.scale.x = Math.sign(fl) || 1;   // 1 = faces left (as drawn), -1 = faces right; in between the rig turns through three-quarter and front views
  const t = P.t, O = P.outfit, skin = O.skin ?? SKIN;
  const L = legs(P);
  const lean = ((P.lean ?? 0) + (P.loco === 'walk' ? 3 * (P.walkW ?? 1) : 0)) * (1 - Q), la = lean * Math.PI / 180;
  const hip = [L.hip[0], L.hip[1]], sp = O.spine ?? 44;
  const breath = Math.sin(t * 2.2 + (P.seed ?? 0)) * 0.6;
  const neck = [hip[0] - Math.sin(la) * sp, hip[1] + Math.cos(la) * sp + breath * 0.5];
  const skirt = O.type === 'dress' || O.type === 'maid';
  // ---- legs (back leg first)
  for (const [i, z, back] of [[1, -1.2, true], [0, -0.9, false]]) {
    const f = L.F[i], hx = hip[0] + (i ? 3 : -3);
    const foot = [hip[0] + f[0], f[1]];
    const shoe = back ? 0x100c0a : (O.shoes ?? 0x1e1712);
    if (!skirt || O.hemY) {
      const sw = P.loco === 'sit' ? 1 : P.loco === 'walk' ? 0 : clamp(P.sitW ?? 0, 0, 1), k = sw * sw * (3 - 2 * sw), kI = ik([hx, hip[1]], foot, L.LT, L.LS, -1)[0];
      let kneeP = [lerp(kI[0], hx - 28, k), lerp(kI[1], hip[1] + 2, k)];
      if (Q > 0 && k > 0) kneeP = [lerp(kneeP[0], hx * 1.6, Q * k), lerp(kneeP[1], hip[1] - 5, Q * k)];   // seated, facing us: thighs come toward us (short), shins hang down
      limb(g, [[hx, hip[1] + 4], kneeP, foot], z, 6.4, back ? (O.trousersSh ?? SHADE(O.trousers ?? 0x2a2a30, 0.55)) : (O.trousers ?? 0x2a2a30));   // back leg clearly darker so left and right steps read
    }
    const a = f[2] || 0, ca = Math.cos(a), sa = Math.sin(a);
    const sh = SY([[3, 3.3], [-8.5, 3.0], [-10.5, -0.5], [3.5, -1.1]], 1).map(([x, y]) => [x * (1 - 0.45 * Q), y]).map(([x, y]) => [foot[0] + x * ca - y * sa, foot[1] + 1.4 + x * sa + y * ca]);
    if (!skirt || O.hemY || f[1] < 9) fill(g, sh, shoe, skirt && !O.hemY ? -1.5 + (back ? 0 : 0.1) : z + 0.01, 1.4);
  }
  // ---- arms: hand targets relative to the shoulders, blended upstream (no pose pops)
  const tw = (P.loco === 'walk' ? L.twist * 1.5 : 0) * (1 - Q);
  const ctr = P.loco === 'walk' ? Math.sin(2 * Math.PI * (L.p ?? 0)) * clamp(P.walkW ?? 1, 0, 1) * Q : 0;   // shoulder line tilts against the hips
  g.rotation.z = (P.turnRate ?? 0) * 0.07 * (1 - 0.5 * Q);   // a lean into the turn
  const shY = neck[1] - 6.5, shB = [neck[0] + lerp(7, 13, Q) - tw, shY], shF = [neck[0] + lerp(-6, -13, Q) + tw, shY];
  shB[1] += 1.8 * ctr; shF[1] -= 1.8 * ctr;
  const AL1 = 21, AL2 = 20, H = P.hands ?? { B: [4, -38, 1], F: [-3, -38, 1] };
  let tB = [shB[0] + H.B[0], shB[1] + H.B[1]], tF = [shF[0] + H.F[0], shF[1] + H.F[1]];
  if (Q > 0) {   // facing us or facing away: a forward/back swing is foreshortened, so its sideways part goes; the forward hand comes in and up a little instead
    const sB = P.swing?.B ?? 0, sF = P.swing?.F ?? 0; tB[0] += 38 * Math.sin(sB) * Q; tF[0] += 38 * Math.sin(sF) * Q;
    // a forward/back offset is foreshortened facing us, so each hand stays by its own shoulder; a 4th value moves it out to the side
    // (a wave); a raised hand stays raised (a salute, a wave) and the other hand is not pulled along with it
    const ym = (tB[1] + tF[1]) / 2;
    tB = [lerp(tB[0], shB[0] + (H.B[3] ?? 2), Q), tB[1]]; tF = [lerp(tF[0], shF[0] - (H.F[3] ?? 2), Q), tF[1]];
    const sw = a => { const fw = clamp(Math.sin(a) / 0.58, -1, 1); return [Math.max(0, fw) * 6 - Math.max(0, -fw) * 2, Math.abs(fw) * 3.5]; };
    const dB = sw(sB), dF = sw(sF); tB = [tB[0] - dB[0] * Q, tB[1] + dB[1] * Q]; tF = [tF[0] + dF[0] * Q, tF[1] + dF[1] * Q]; }
  // a plate held in both hands: facing us, the hands close in on its rim instead of spreading to the sides
  if (Q > 0 && (P.prop === 'plate' || P.prop === 'plate_chip')) { const cx = (tB[0] + tF[0]) / 2, hw = (tF[0] - tB[0]) / 2, nh = lerp(hw, Math.sign(hw || 1) * 9, Q); tB[0] = cx - nh; tF[0] = cx + nh; }
  // elbows: profile bend as keyed; facing us both elbows point outward; in between the elbow slides from one to the other
  const arm = (s, tt, bend, bendFront) => { const [e1, h1] = ik(s, tt, AL1, AL2, bend); if (Q <= 0) return [s, e1, h1];
    const [e2, h2] = ik(s, tt, AL1, AL2, bendFront); return [s, [lerp(e1[0], e2[0], Q), lerp(e1[1], e2[1], Q)], [lerp(h1[0], h2[0], Q), lerp(h1[1], h2[1], Q)]]; };
  let aB = arm(shB, tB, H.B[2] ?? 1, 1), aF = arm(shF, tF, H.F[2] ?? 1, -1);
  // walking toward or away from us, a swinging arm is foreshortened, not bent out at the elbow (no hands-on-hips look)
  if (Q > 0 && P.loco === 'walk') { const k = Q * clamp(P.walkW ?? 1, 0, 1), st = a => [a[0], [lerp(a[1][0], (a[0][0] + a[2][0]) / 2, k), lerp(a[1][1], (a[0][1] + a[2][1]) / 2, k)], a[2]]; aB = st(aB); aF = st(aF); }
  const sleeve = O.sleeve ?? O.top, sleeveSh = O.sleeveSh ?? O.topSh;
  const drawArm = (a, z, col, front) => {
    if (O.puff) fill(g, circ(a[0][0] + (front ? -1 : 1), a[0][1] - 2, 6.5, 18, 1.15), col, z - 0.002, 1.4);   // puffed sleeve head
    limb(g, a, z, O.armW ?? 5.6, col);
    if (O.cuff) line(g, [[lerp(a[1][0], a[2][0], 0.78), lerp(a[1][1], a[2][1], 0.78)], [lerp(a[1][0], a[2][0], 0.88), lerp(a[1][1], a[2][1], 0.88)]], z + 0.006, 6.2, O.cuff, false);
    if (O.bare) { const k = 0.35; limb(g, [[lerp(a[1][0], a[2][0], k), lerp(a[1][1], a[2][1], k)], a[2]], z + 0.007, 4.6, skin); }
    fill(g, circ(a[2][0], a[2][1], 3.5, 16), skin, z + 0.01, 1.2);
  };
  drawArm(aB, -0.6, sleeveSh, false);
  // ---- body
  body(g, P, O, hip, neck, L);
  // ---- props held in the front hand
  props(g, P, aB, aF);
  drawArm(aF, 0.6, sleeve, true);
  if (P.propFront) props(g, { ...P, prop: P.propFront }, aB, aF, 0.7);
  { const q0 = Q, b0 = BK, f0 = FV, flH = P.flipH ?? fl;
    Q = ease((1 - Math.abs(flH) - 0.1) / 0.8); BK = clamp(P.backH ?? BK, 0, 1); FV = 1 - ease(BK / 0.35);
    const hg = new THREE.Group(); g.add(hg); if (Math.sign(flH) !== Math.sign(fl)) { hg.scale.x = -1; hg.position.x = 2 * neck[0]; }
    head(hg, P, neck); Q = q0; BK = b0; FV = f0; }
  return root;
}

function body(g, P, O, hip, neck, L) {
  const t = P.t, hx = hip[0], nx = neck[0], ny = neck[1], wide = (O.bodyW ?? 1) * lerp(0.86, 1.07, Q);
  const bx = yy => hx + (nx - hx) * (yy - hip[1]) / (ny - hip[1]);
  if ((P.medalOn ?? 0) > 0.5) { const yy = ny - 13, x = bx(yy) - 4 * (1 - Q) - 5 * Q; fill(g, [[x - 2, yy + 4], [x + 2, yy + 4], [x + 1.6, yy], [x - 1.6, yy]], 0x9a1a6a, 0.12, 0.5, false); fill(g, circ(x, yy - 2.4, 2.4, 12), 0xd8c070, 0.13, 0.7); }
  const swing = (P.sway ?? 0) * (1 - Q);                                 // secondary motion (lags the body, computed upstream)
  if (O.type === 'dress' || O.type === 'maid') {
    const waistY = hip[1] + 14, wy = waistY, ww = 11 * wide;
    // skirt: bell to the floor, bustle at the back (+x), hem swings with a lag
    const hemL = -34 * wide + swing * 6 + (L.F[0][0] < -5 && L.F[0][1] > 0 ? -2 : 0), hemR = 30 * wide + swing * 5;
    const bust = (O.bustle ?? 1) * (1 - Q);
    let sk = [[bx(wy) - ww, wy], [bx(wy) - ww - 6, wy - 22], [hx + hemL + 3, 10], [hx + hemL, 1.5], [hx - 10 + swing * 5, -0.5 + Math.abs(swing) * 0.8], [hx + 10 + swing * 4, -0.5],
      [hx + hemR, 1.5], [hx + hemR + 2 + bust * 4, 16], [bx(wy) + ww + 13 * bust, wy - 14], [bx(wy) + ww + 4 * bust, wy - 2], [bx(wy) + ww, wy]];
    // a knee-length dress: the hem rises to hemY (floor-level points map up, nearer the legs)
    const hemMap = q => (O.hemY && q[1] < 26) ? [hx + (q[0] - hx) * 0.6, O.hemY + (q[1] - 1.5) * 0.5] : q;
    sk = sk.map(hemMap);
    // seated (sitW eases it): the skirt lies over the thighs to the knee, then hangs (to the knee, or to the ankle for a long dress)
    const sw = P.loco === 'sit' ? 1 : P.loco === 'walk' ? 0 : clamp(P.sitW ?? 0, 0, 1), ks = sw * sw * (3 - 2 * sw), hp = hip[1];
    if (ks > 0) {
      const lo = O.hemY ? hp - 7 : 3;
      const seat = [sk[0], [hx - 12, hp + 9], [hx - 27, hp + 5], [hx - 35, O.hemY ? hp - 1 : 8], [hx - 31, lo], [hx - 12, O.hemY ? lo : lo + 1],
        [hx + 7, O.hemY ? hp - 6 : hp - 12], [hx + 13, hp + 2], [bx(wy) + ww + 3, wy - 12], [bx(wy) + ww + 1, wy - 2], sk[10]];
      sk = sk.map((q, i) => [lerp(q[0], seat[i][0], ks), lerp(q[1], seat[i][1], ks)]);
    }
    // facing us: the skirt is a plain bell, the facing-side outline mirrored (the bustle point eases in between)
    const M = q => [-q[0], q[1]], skF = [sk[0], sk[1], sk[2], sk[3], sk[4], M(sk[4]), M(sk[3]), M(sk[2]), M(sk[1]), [-(sk[0][0] + sk[1][0]) / 2 + 1, (sk[0][1] + sk[1][1]) / 2], M(sk[0])];
    if (ks > 0) for (const i of [2, 3, 4, 5, 6, 7]) skF[i] = [skF[i][0] * (1 - 0.35 * ks), skF[i][1]];   // seated, facing us: knees together, not a wide bell
    const skS = Q > 0 ? sk.map((q, i) => [lerp(q[0], skF[i][0], Q), lerp(q[1], skF[i][1], Q)]) : sk; fill(g, skS, O.skirt, -0.2, 1.8);
    if (Q < 0.97 && ks < 0.02) { const shp = [[bx(wy) + 4, wy - 2], [bx(wy) + ww + 4 * bust, wy - 2], [bx(wy) + ww + 13 * bust, wy - 14], [hx + hemR + 2 + bust * 4, 16], [hx + hemR, 1.5], [hx + 6 + swing * 4, 0.5], [hx + 2 + swing * 3, 20]].map(hemMap);
      fill(g, SH(FOLLOW(shp, sk, skS), skS), O.skirtSh, -0.19, 0); }
    // pleat lines that move with the hem
    const pe = lerp(O.hemY ? O.hemY + 3 : 6, O.hemY ? hp - 3 : 8, ks);
    for (let k = -2; k <= 2; k++) line(g, [[bx(wy) + k * 3.4, wy - 3], [lerp(hx + k * (O.hemY ? 5.4 : 9) + swing * 4 * (1 + k * 0.1), hx - 14 + k * 5 * (1 - ks * 0.4), ks * (1 - Q)), pe]], -0.18, 0.8, INK, false);
    if (O.trim) line(g, SY([[hx + hemL + 1.5, 5], [hx - 10 + swing * 5, 3.5 + Math.abs(swing) * 0.8], [hx + 10 + swing * 4, 3.5], [hx + hemR - 0.5, 5]], 3), -0.17, 2.2, O.trim);
    if (O.apron) { fill(g, SY([[bx(wy) - ww + 1, wy - 1], [bx(wy) - ww - 7, 18], [hx - 18 + swing * 5, 9], [hx + 2 + swing * 4, 9], [bx(wy) + 5, 18], [bx(wy) + 2, wy - 1]], 5), O.apron, -0.15, 1.4);
      line(g, [[(bx(wy) - ww - 3) * (1 - Q), 24], [(hx - 14 + swing * 5) * (1 - Q), 13 + 11 * Q]], -0.14, 0.6, 0x9a958c); }
    // bodice
    const bod = [[nx - 8 * wide, ny + 1], [bx(ny - 9) - 12.5 * wide, ny - 9], [bx(wy + 6) - ww - 1, wy + 6], [bx(wy) - ww + 1, wy - 3], [bx(wy) + 3, wy - 6], [bx(wy) + ww, wy - 2], [bx(wy + 6) + ww + 1, wy + 6], [bx(ny - 9) + 12 * wide, ny - 9], [nx + 8 * wide, ny + 1], [nx, ny + 3]];
    const bodS = SY(bod, 8); fill(g, bodS, O.top, 0, 1.8);
    if (Q < 0.97) fill(g, SH(FOLLOW([[nx + 3, ny], [bx(ny - 9) + 11 * wide, ny - 9], [bx(wy + 6) + ww, wy + 6], [bx(wy) + ww - 1, wy - 1], [bx(wy) + 5, wy - 3], [bx(wy + 10) + 4, wy + 10]], bod, bodS), bodS), O.topSh, 0.01, 0);
    if (O.bib) fill(g, SY([[nx - 7, ny - 6], [nx + 5, ny - 6], [bx(wy) + 4, wy - 3], [bx(wy) - 8, wy - 2]], 1), O.bib, 0.02, 1.0);
    for (let k = 0; k < 4; k++) { const yy = ny - 8 - k * 7; fill(g, circ(bx(yy) - 2 * (1 - Q), yy, 1.1, 8), O.buttons ?? 0xd8c690, 0.03, 0.4); }
    // high collar + brooch
    fill(g, [[nx - 6, ny - 1], [nx - 6.5, ny + 6], [nx + 6.5, ny + 6], [nx + 6, ny - 1]], O.collar ?? 0xefe6d2, 0.9, 1.1, false);
    if (O.brooch) { fill(g, circ(nx - (1 - Q), ny - 2.5, 2.2, 12), O.brooch, 0.91, 0.8); fill(g, circ(nx - 1.6 * (1 - Q), ny - 1.9, 0.7, 8), 0xfff2c8, 0.92, 0); }
    for (let k = 0; k < 5; k++) line(g, [[nx - 5 + k * 2.5, ny + 5.8], [nx - 4.6 + k * 2.5, ny + 4.2]], 0.93, 0.5, 0xb8ad94, false);
  } else {
    // coat / jacket / shirt + waistcoat
    const hem = O.hem ?? 64, sway = Math.sin(t * 5.2 + 0.4) * (P.loco === 'walk' ? 2.2 : 0.4) + swing * 3;
    // seated (sitW eases it): the hem rises to the lap, and seen from the side its front lies forward along the thighs
    const swc = P.loco === 'sit' ? 1 : P.loco === 'walk' ? 0 : clamp(P.sitW ?? 0, 0, 1), kc = swc * swc * (3 - 2 * swc), fwd = -12 * kc * (1 - Q);
    const hemY = lerp(hip[1] - (76 - hem), hip[1] - 4, kc);
    const bd = [[nx - 11 * wide, ny + 1], [bx(ny - 10) - 16 * wide, ny - 10], [bx(hip[1] + 12) - 17 * wide, hip[1] + 12], [hx - 19 * wide + sway + fwd, hemY + 1],
      [hx - 4 + sway * 0.8 + fwd, hemY - 1.5], [hx + 12 * wide + sway * 0.6, hemY], [hx + 18 * wide + sway * 0.6, hemY + 2], [bx(hip[1] + 12) + 16 * wide, hip[1] + 12], [bx(ny - 10) + 15 * wide, ny - 10], [nx + 11 * wide, ny + 1], [nx, ny + 3]];
    const bdS = SY(bd, 9); fill(g, bdS, O.top, 0, 1.8);
    if (Q < 0.97) fill(g, SH(FOLLOW([[nx + 4, ny], [bx(ny - 10) + 14 * wide, ny - 10], [bx(hip[1] + 12) + 15 * wide, hip[1] + 12], [hx + 17 * wide + sway * 0.6, hemY + 3], [hx + 8 + sway * 0.6, hemY + 1.5], [bx(hip[1] + 20) + 6, hip[1] + 20]], bd, bdS), bdS), O.topSh, 0.02, 0);
    if (O.vest && FV > 0.1) fill(g, SY([[nx - 6, ny - 3], [bx(ny - 10) - 12 * wide, ny - 10], [bx(hip[1] + 8) - 13 * wide, hip[1] + 6], [bx(hip[1] + 8) + 2, hip[1] + 3], [bx(hip[1] + 8) + 12 * wide, hip[1] + 6], [bx(ny - 10) + 11 * wide, ny - 10], [nx + 6, ny - 3]], 6), O.vest, 0.03, 1.4);
    if (O.suspenders) for (const s of [-6, 5]) line(g, [[nx + s, ny - 1], [bx(hip[1] + 10) + s * 1.2, hip[1] + 8]], 0.04, 1.8, O.suspenders, false);
    if (O.double && FV > 0.08) for (let k = 0; k < 3; k++) for (const s of [-5, 3]) { const yy = ny - 12 - k * 9; fill(g, circ(bx(yy) + lerp(s, s < 0 ? -4 : 4, Q), yy, 1.3, 10), O.buttons ?? 0xdedad0, 0.05, 0.5); }
    else if (FV > 0.08) for (let k = 0; k < 3; k++) { const yy = ny - 12 - k * 10; fill(g, circ(bx(yy) + 1.5 * (1 - Q), yy, 1.3 * FV, 10), O.buttons ?? 0x3a2c20, 0.05, 0.4 * FV); }
    let sd = P.seed ?? 29; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    let px = 0, py = 0;
    for (let i = 0; i < 22; i++) { let yy = hemY + 4 + rnd() * (ny - hemY - 8); let x = bx(yy) - 13 * wide + rnd() * 26 * wide, sl = 0.6;
      if (i % 2) { x = lerp(x, -px, Q); yy = lerp(yy, py, Q); sl = lerp(0.6, -0.6, Q); } else { px = x; py = yy; }
      line(g, [[x, yy], [x + sl, yy - 1.8]], 0.06, 0.45, 0x000000, false); }
    fill(g, [[nx - 8, ny + 1], [nx, lerp(ny - 6, ny - 1.5, BK)], [nx + 8, ny + 1], [nx, ny + 3]], O.collar ?? 0xe9e3d3, 0.07, 1.0);
    if (O.tie && FV > 0.1) fill(g, [[nx - 1.6, ny - 2], [nx + 1.6, ny - 2], [bx(ny - 15) + 2.2, ny - 15], [bx(ny - 18), ny - 18], [bx(ny - 15) - 2.2, ny - 15]], O.tie, 0.08, 0.8);
    if (O.scarf) fill(g, SY([[nx - 7, ny + 1], [nx + 7, ny + 1], [nx + 5, ny - 4], [nx - 6, ny - 4]], 1), O.scarf, 0.09, 0.9, false);
  }
}

function props(g, P, aB, aF, z = 0.62) {
  const pr = P.prop; if (!pr) return;
  const h = aF[2], hb = aB[2], c = [(h[0] + hb[0]) / 2, (h[1] + hb[1]) / 2];
  const plate = (x, y, r, chip, shine) => {
    fill(g, circ(x, y, r, 40, 0.42), 0xf6f3ec, z, 1.4); fill(g, circ(x, y + 0.2, r * 0.72, 32, 0.42), 0xffffff, z + 0.005, 0);
    line(g, circ(x, y, r * 0.86, 40, 0.42).concat([[x + r * 0.86, y]]), z + 0.006, 1.1, 0x2c5aa8, false);
    for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; fill(g, circ(x + Math.cos(a) * r * 0.86, y + Math.sin(a) * r * 0.86 * 0.42, 0.9, 6), 0x2c5aa8, z + 0.007, 0); }
    if (chip) fill(g, [[x - r * 0.5, y + r * 0.38], [x - r * 0.3, y + r * 0.28], [x - r * 0.2, y + r * 0.42]], 0x9a8f80, z + 0.008, 0.8, false);
    if (shine) for (let k = 0; k < 3; k++) { const a = shine * 6 + k * 2.1; line(g, [[x + Math.cos(a) * r * 1.2, y + Math.sin(a) * r * 0.6], [x + Math.cos(a) * r * 1.6, y + Math.sin(a) * r * 0.8]], z + 0.01, 1.2, 0xfff6c0, false); }
  };
  if (pr === 'plate') plate(c[0] - 4, c[1] + 2, 10, false);
  if (pr === 'plate_chip') plate(c[0] - 4, c[1] + 2, 10, true);
  if (pr === 'plate_up') plate(h[0] - 2, h[1] + 8, 11, false, (P.t * 2) % 1);
  if (pr === 'cloth') fill(g, [[h[0] - 5, h[1] + 3], [h[0] + 4, h[1] + 4], [h[0] + 5, h[1] - 8], [h[0] - 2, h[1] - 11], [h[0] - 6, h[1] - 6]], 0xe8e2d0, z, 1.1);
  if (pr === 'tape') {   // measuring tape stretched between the hands
    line(g, [hb, h], z, 2.0, 0xe8c84a, false); for (let k = 1; k < 12; k++) { const q = [lerp(hb[0], h[0], k / 12), lerp(hb[1], h[1], k / 12)]; line(g, [[q[0], q[1] + 1], [q[0], q[1] - 0.4]], z + 0.01, 0.5, INK, false); }
    fill(g, circ(hb[0] + 1, hb[1], 3.6, 16), 0x8a5c2a, z + 0.02, 1.1); }
  if (pr === 'wire') {   // a bent wire rack: a few loops between the hands
    const pts = []; for (let k = 0; k <= 24; k++) { const u = k / 24; pts.push([lerp(hb[0], h[0], u), lerp(hb[1], h[1], u) + Math.sin(u * Math.PI * 4 + P.t * 2) * 4 * Math.sin(u * Math.PI)]); }
    line(g, pts, z, 1.0, 0x8a8f96, false); line(g, pts.map(q => [q[0], q[1] + 7]), z, 1.0, 0x8a8f96, false);
    for (let k = 0; k <= 6; k++) line(g, [pts[k * 4], [pts[k * 4][0], pts[k * 4][1] + 7]], z, 0.9, 0x8a8f96, false); }
  if (pr === 'rifle' || pr === 'rifle_slung') {   // a long bolt-action rifle: held across the body in both hands, or slung on the back
    let a, b;
    if (pr === 'rifle') { const dx = h[0] - hb[0], dy = h[1] - hb[1], L = Math.hypot(dx, dy) || 1, ux = L > 4 ? dx / L : -0.8, uy = L > 4 ? dy / L : 0.6;
      a = [hb[0] - ux * 16, hb[1] - uy * 16]; b = [h[0] + ux * 30, h[1] + uy * 30]; }
    else { const sh = aB[0]; a = [sh[0] + 9, sh[1] - 40]; b = [sh[0] - 1, sh[1] + 22]; z = -0.9; }
    const ux = b[0] - a[0], uy = b[1] - a[1], L = Math.hypot(ux, uy) || 1, nx = -uy / L, ny = ux / L, at = (k, w) => [a[0] + ux * k + nx * w, a[1] + uy * k + ny * w];
    fill(g, [at(0, -2.6), at(0.3, -1.6), at(0.62, -1.3), at(0.62, 1.3), at(0.3, 1.8), at(0, 3.2)], 0x6a3e1e, z, 1.2, false);   // wooden stock and fore-end
    line(g, [at(0.28, 0), at(1, 0)], z + 0.01, 1.6, 0x1e1e22, false);                                                               // steel barrel
    line(g, [at(0.36, 1.2), at(0.36, 3.4)], z + 0.02, 1.0, 0x2a2a2e, false);                                                       // the bolt handle
  }
  if (pr === 'letter') {   // a bill or letter held up in the front hand
    fill(g, [[h[0] - 9, h[1] - 2], [h[0] + 3, h[1] - 3], [h[0] + 4, h[1] + 13], [h[0] - 8, h[1] + 14]], 0xf2ead6, z, 1.1);
    for (let k = 0; k < 4; k++) line(g, [[h[0] - 6.5, h[1] + 10 - k * 3], [h[0] + 1.5 - (k % 2) * 2, h[1] + 9.6 - k * 3]], z + 0.01, 0.5, 0x6a6470, false);
    fill(g, circ(h[0] - 2, h[1] + 1.5, 1.6, 10), 0xa0201c, z + 0.02, 0.4); }
  if (pr === 'case') {   // a leather travelling case hanging from the front hand
    const x = h[0], y = h[1]; fill(g, [[x - 14, y - 4], [x + 12, y - 4], [x + 12.5, y - 25], [x - 14.5, y - 25]], 0x5a3420, z, 1.5, false);
    fill(g, [[x - 14, y - 4], [x + 12, y - 4], [x + 12, y - 8], [x - 14, y - 8]], 0x3e2416, z + 0.005, 0.8, false);
    for (const s of [-9, 7]) fill(g, [[x + s - 1.3, y - 3.5], [x + s + 1.3, y - 3.5], [x + s + 1.3, y - 25], [x + s - 1.3, y - 25]], 0x2a1a10, z + 0.006, 0, false);
    fill(g, [[x - 3, y - 3.6], [x + 2, y - 3.6], [x + 2, y - 5.8], [x - 3, y - 5.8]], 0xc9a24a, z + 0.008, 0.5, false);
    line(g, [[x - 4, y - 4], [x - 4, y + 1.5], [x + 3, y + 1.5], [x + 3, y - 4]], z + 0.004, 1.6, 0x2a1a10, false); }
  if (pr === 'phone') { const x = h[0], y = h[1]; limb(g, [[x - 2, y - 1], [x + 3, y + 9]], z, 2.6, 0x161414); fill(g, circ(x - 2.5, y - 2, 3, 10), 0x161414, z + 0.01, 1.0); fill(g, circ(x + 3.5, y + 10, 3, 10), 0x161414, z + 0.01, 1.0); }
  if (pr === 'medal') { const x = h[0] - 2, y = h[1] + 3; fill(g, [[x - 2, y + 4], [x + 2, y + 4], [x + 1.5, y], [x - 1.5, y]], P.medalRibbon ?? 0xa0201c, z, 0.6, false); fill(g, circ(x, y - 2.5, 2.8, 12), P.medalCol ?? 0xc9a24a, z + 0.01, 0.8); }
  if (pr === 'ironcross') { const x = h[0] - 2, y = h[1] + 4; fill(g, [[x - 1.2, y + 4], [x + 1.2, y + 4], [x + 1.2, y + 1], [x - 1.2, y + 1]], 0xa0201c, z, 0.5, false);
    fill(g, [[x - 1.4, y], [x + 1.4, y], [x + 1.4, y - 2.2], [x + 3.6, y - 1], [x + 3.6, y - 6], [x + 1.4, y - 4.8], [x + 1.4, y - 7], [x - 1.4, y - 7], [x - 1.4, y - 4.8], [x - 3.6, y - 6], [x - 3.6, y - 1], [x - 1.4, y - 2.2]], 0x141414, z + 0.01, 0.7, false); }
  if (pr === 'newspaper') { const x = c[0] - 2, y = c[1] + 4; fill(g, [[x - 14, y - 9], [x + 12, y - 10], [x + 13, y + 9], [x - 13, y + 10]], 0xe6dfcc, z, 1.2, false);
    fill(g, [[x - 11, y + 7], [x + 10, y + 6.5], [x + 10, y + 3.5], [x - 11, y + 4]], 0x2a2a2a, z + 0.01, 0, false);
    for (let k = 0; k < 5; k++) line(g, [[x - 11, y + 1 - k * 2.2], [x + 9 - (k % 2) * 3, y + 0.6 - k * 2.2]], z + 0.01, 0.5, 0x6a6470, false);
    fill(g, [[x + 1, y - 1], [x + 9, y - 1.3], [x + 9, y - 8], [x + 1, y - 7.7]], 0x8a8478, z + 0.012, 0, false); }
  if (pr === 'photo') { const x = h[0] - 3, y = h[1] + 5; fill(g, [[x - 5, y - 6], [x + 5, y - 6], [x + 5, y + 6], [x - 5, y + 6]], 0xf0ead8, z, 1.0, false); fill(g, [[x - 3.8, y - 2], [x + 3.8, y - 2], [x + 3.8, y + 4.8], [x - 3.8, y + 4.8]], 0x8a7a62, z + 0.01, 0, false); fill(g, circ(x, y + 2.4, 1.6, 10), 0x3a3028, z + 0.02, 0); }
  if (pr === 'glass') { const x = h[0] - 1, y = h[1] + 2; fill(g, [[x - 2.6, y + 8], [x + 2.6, y + 8], [x + 1.6, y + 2], [x - 1.6, y + 2]], 0x7a1a2a, z, 0.8, false); line(g, [[x, y + 2], [x, y - 2]], z, 0.7, 0xd8d8e0, false); line(g, [[x - 2, y - 2], [x + 2, y - 2]], z, 0.7, 0xd8d8e0, false); }
  if (pr === 'pencil') { limb(g, [[h[0] - 1, h[1] - 1], [h[0] - 9, h[1] + 5]], z, 1.0, 0xd8a43a); }
}

// ------------------------------------------------------------------ head + face
const MOUTH = { REST: [0, 0, 0], MBP: [0, 0, 0], A: [1, 0.2, 1], E: [0.62, 0.85, 1], O: [0.75, -0.75, 0], U: [0.35, -1, 0], T: [0.38, 0.45, 1], K: [0.48, 0.15, 0],
  SH: [0.38, -0.35, 1], R: [0.36, -0.5, 0], FV: [0.18, 0.3, 1] };
export { MOUTH };
function head(g, P, neck) {
  const t = P.t, O = P.outfit, R = O.headR ?? 23, skin = O.skin ?? SKIN, skinSh = O.skinSh ?? SKIN_SH, F = { ...P.face };
  if (Q > 0) {   // facing us: centre the face and even out anything one-sided so the turn's left/right swap is invisible
    for (const k of ['tilt', 'hx', 'gx', 'smirk', 'nodX', 'bunLag']) F[k] = (F[k] ?? 0) * (1 - Q);
    for (const [a, b] of [['lidL', 'lidR'], ['lidBL', 'lidBR']]) { const m = ((F[a] ?? 0) + (F[b] ?? 0)) / 2; F[a] = lerp(F[a] ?? 0, m, Q); F[b] = lerp(F[b] ?? 0, m, Q); }
    const bl = F.browL ?? [0, 0], br = F.browR ?? [0, 0], mh = (bl[0] + br[0]) / 2, ma = (bl[1] - br[1]) / 2;
    F.browL = [lerp(bl[0], mh, Q), lerp(bl[1], ma, Q)]; F.browR = [lerp(br[0], mh, Q), lerp(br[1], -ma, Q)];
  }
  const turn = clamp(F.look - 0.5 * (1 - Q), -1, 1) * (1 - Q), sq = F.sq ?? 0;   // seen from the side the face turns the way the body faces (a true side view), easing to centred as it turns to us
  if (P.noNeck === false) { const np_ = [[neck[0], neck[1] - (P.neckExt ?? 2)], [neck[0] - 0.5, neck[1] + 7]], nw_ = P.neckW ?? 3.4; line(g, np_, -0.1, nw_ + (P.neckInk ?? 2.4), INK, false); line(g, np_, -0.096, nw_, skin, false); }   // no neck unless asked for (Dec 22: "Remove neck always")
  const H = new THREE.Group(); H.position.set(neck[0] - 1 + (F.hx ?? 0), neck[1] + 4 + (F.hy ?? 0), 1.0); H.rotation.z = -(F.tilt ?? 0); H.scale.set(1 - sq * 0.1, 1 + sq * 0.12, 1); g.add(H);
  const hy = R - 1, fx = turn * 8.5 + (F.nodX ?? 0), fy = (F.nod ?? 0);   // nod: features slide down a little (head pitch)
  // hair behind the head (bun, long back hair)
  const hair = O.hair;
  if (hair === 'bun') { const bl = F.bunLag ?? 0, bxx = (R * 0.62 - turn * 6) * (1 - Q); fill(H, circ(bxx + bl * 2.5, hy + R * 0.78 + bl * 0.6, 8.5, 28), O.hairCol, -0.05, 2.2); line(H, circ(bxx + bl * 2.5, hy + R * 0.78 + bl * 0.6, 5, 20).concat([[bxx + bl * 2.5 + 5, hy + R * 0.78 + bl * 0.6]]), -0.04, 0.6, 0x000000, false); }
  if (hair === 'long') {
    const bl = F.bunLag ?? 0;
    const pr = [[-R * 0.55, hy + R * 0.95], [R * 0.6, hy + R * 0.92], [R * 1.08, hy + R * 0.3], [R * 1.12 + bl * 1.5, hy - R * 0.7], [R * 1.0 + bl * 2.5, hy - R * 1.5], [R * 0.45 + bl * 2, hy - R * 1.55], [R * 0.3, hy - R * 0.7], [-R * 0.2, hy - R * 0.2]];
    const fr = [[-R * 0.85, hy + R * 0.85], [R * 0.85, hy + R * 0.85], [R * 1.1, hy], [R * 1.08, hy - R * 1.3], [R * 0.6, hy - R * 1.35], [-R * 0.6, hy - R * 1.35], [-R * 1.08, hy - R * 1.3], [-R * 1.1, hy]];
    // long back hair hangs BEHIND the neck and body (its own group, far back), never over the neck or chest
    const HB = new THREE.Group(); HB.position.set(H.position.x, H.position.y, -1.9); HB.rotation.z = H.rotation.z; HB.scale.copy(H.scale); g.add(HB);
    fill(HB, pr.map((q, i) => [lerp(q[0], fr[i][0], Q), lerp(q[1], fr[i][1], Q)]), O.hairCol, 0, 2.0);
  }
  fill(H, circ(0, hy, R, 72), skin, 0, 3.4, false);
  // no shading patch on the face: on a turning head it read as a dirty shadow sliding across the face
  if (false) fill(H, SH([[R * 0.25, hy - R * 0.96], [R * 0.86, hy - R * 0.5], [R * 0.98, hy + R * 0.05], [R * 0.8, hy + R * 0.55], [R * 0.72, hy + R * 0.05], [R * 0.5, hy - R * 0.6]]), skinSh, 0.01, 0, true);
  if (turn < -0.25 && BK < 0.08) fill(H, circ(R - 2 + fx * 0.2, hy - 1, 3.6, 16, 1.2), skin, -0.05, 1.2);
  // hair on top of the head
  if (hair === 'bun' || hair === 'maid' || hair === 'long') {
    const p = turn * 5;
    fill(H, SY([[-R * 0.98, hy + 2], [-R * 0.9, hy + R * 0.55], [-R * 0.4, hy + R * 0.97], [R * 0.2, hy + R * 1.03], [R * 0.75, hy + R * 0.72], [R * 0.99, hy + 2], [R * 0.85, hy + 4], [R * 0.55, hy + R * 0.42], [p + 4, hy + R * 0.62], [p - 2, hy + R * 0.5], [-R * 0.5, hy + R * 0.42], [-R * 0.85, hy + 5]], 5), O.hairCol, 0.05, 2.0);
    const mir = q => q.map(([x, y]) => [-x, y]);
    for (let k = 0; k < 5; k++) {   // hair strands; facing us they part evenly from the middle
      let Ls = [[p - 2 - k * 4, hy + R * 0.86 - k * 1.2], [-R * 0.6 - k * 0.8, hy + R * 0.3 - k * 2.4]];
      if (k === 4) { if (Q < 0.95) line(H, Ls.map(([x, y]) => [lerp(x, -R * 0.5, Q), y]), 0.06, 0.6, 0x000000); continue; }
      let Rs = [[p + 3 + k * 4, hy + R * 0.86 - k * 1.5], [R * 0.6 + k * 1.2, hy + R * 0.32 - k * 2.6]];
      if (Q > 0) { const avg = Ls.map((q, j) => [(q[0] - Rs[j][0]) / 2, (q[1] + Rs[j][1]) / 2]); Ls = Ls.map((q, j) => [lerp(q[0], avg[j][0], Q), lerp(q[1], avg[j][1], Q)]); Rs = Rs.map((q, j) => [lerp(q[0], -avg[j][0], Q), lerp(q[1], avg[j][1], Q)]); }
      line(H, Ls, 0.06, 0.6, 0x000000); line(H, Rs, 0.06, 0.6, 0x000000);
    }
  }
  if (hair === 'short') fill(H, SY([[-R * 0.96, hy + 5], [-R * 0.75, hy + R * 0.72], [0, hy + R * 1.04], [R * 0.75, hy + R * 0.72], [R * 0.97, hy + 6], [R * 0.6, hy + R * 0.5], [turn * 5, hy + R * 0.66], [-R * 0.6, hy + R * 0.45]], 4), O.hairCol, 0.05, 1.8);
  // seen from behind: the back of the head is hair, growing down from the hairline as he turns away
  if (BK > 0.01 && (hair === 'short' || hair === 'long' || hair === 'bun')) {   // comes in from the back of the head (+x) as the face goes round to the far side
    const xb = lerp(R * 0.97, -R * 0.97, BK), nape = x => hy - R * (0.84 - 0.34 * (x / R) ** 2), inC = (x, y) => Math.max(y, hy - Math.sqrt(Math.max(0, R * R - x * x)) + 1.2);
    // the inner edge is a meridian of the head (curved like the side of a ball), from under the cap down to the nape
    const mer = y => xb * Math.sqrt(Math.max(0, 1 - ((y - hy) / R) ** 2)), yN = y0 => { let y = y0; for (let i = 0; i < 4; i++) y = nape(mer(y)); return y; };
    const top = hy + 5, bot = yN(hy - R * 0.6), hp = [];
    for (let k = 0; k <= 10; k++) { const y = lerp(top, bot, k / 10); hp.push([mer(y), y]); }
    for (let k = 1; k <= 12; k++) { const x = lerp(mer(bot), R * 0.97, k / 12); hp.push([x, inC(x, nape(x))]); }
    hp.push([R * 0.97, top]);
    fill(H, hp, O.hairCol, 0.055, 1.2);
    if (BK > 0.08 && BK < 0.9) fill(H, circ(mer(hy - 1) + 1.2, hy - 1, 3.6, 16, 1.25), skin, 0.06, 1.2); }   // the ear sits on the hair's edge
  // the face folds away to the far edge as he turns his back (features foreshorten, never pop)
  const FG = new THREE.Group(); FG.scale.x = Math.max(FV, 0.001); FG.position.x = -R * 0.9 * (1 - FV); if (FV > 0.04) H.add(FG);
  // ---------- eyes: socket fixed, dot (pupil) moves with the gaze, lids cover from above/below
  const wide = F.wide ?? 0, eyeY = hy + 2 + wide * 0.5 - fy;
  const socket = [-7.5, 7.5].map(sx => sx * (1 - Math.abs(turn) * 0.28) + fx);
  const lidT = [F.lidL ?? 0.1, F.lidR ?? 0.1], lidB = [F.lidBL ?? 0, F.lidBR ?? 0];
  for (let i = 0; i < 2; i++) {
    const ex = socket[i], ry = 3.9 + wide * 1.1, rx = 3.0 + wide * 0.8, gx = (F.gx ?? 0) * 1.5, gy = (F.gy ?? 0) * 1.3;
    const top = eyeY + ry, bot = eyeY - ry, lt = clamp(lidT[i], 0, 1), lb = clamp(lidB[i], 0, 1);
    const lidCol = skin;
    if (lt > 0.93) {   // closed: a lash curve (happy closed eyes curve up)
      const hp = (F.smile ?? 0) > 0.4; line(FG, [[ex - 3.6, eyeY + (hp ? -0.6 : 0.4)], [ex, eyeY + (hp ? 1.6 : -1.0)], [ex + 3.6, eyeY + (hp ? -0.6 : 0.4)]], 0.3, 1.3, INK, false); continue;
    }
    fill(FG, circ(ex + gx, eyeY + gy, rx, 22, ry / rx), INK, 0.3, 0);
    fill(FG, circ(ex + gx + 1.0, eyeY + gy + 1.5, 0.95, 8), 0xffffff, 0.31, 0);
    if (lt > 0.04) {   // upper lid: skin shape whose lower edge comes down; follows the pupil a little
      const edge = top + 0.6 - lt * (2 * ry + 0.8) + gy * 0.3, w = rx + 1.6;
      // the lid slants with the brow: inner end up for sad/worry, down for anger (reads the emotion even under a hat brim)
      const bA = i === 0 ? (F.browL ?? [0, 0])[1] : -(F.browR ?? [0, 0])[1], inner = i === 0 ? 1 : -1, sl = clamp(bA, -1.5, 1.5) * 0.9 * Math.min(1, lt / 0.2);
      const yR = edge + 0.4 + sl * inner, yL = edge + 0.4 - sl * inner;
      fill(FG, [[ex - w, top + 2.2], [ex + w, top + 2.2], [ex + w, yR], [ex, edge - 0.6], [ex - w, yL]], lidCol, 0.32, 0, false);
      line(FG, [[ex - w + 0.4, yL], [ex, edge - 0.6], [ex + w - 0.4, yR]], 0.33, 1.0, INK, false);
    }
    if (lb > 0.04) {   // lower lid: rises in a smile or squint, curved up
      const edge = bot - 0.6 + lb * (ry * 1.25), w = rx + 1.6;
      fill(FG, [[ex - w, bot - 2.2], [ex + w, bot - 2.2], [ex + w, edge - 0.6], [ex, edge + 0.6], [ex - w, edge - 0.6]], lidCol, 0.32, 0, false);
      if (lb > 0.25) line(FG, [[ex - w + 0.8, edge - 0.6], [ex, edge + 0.6], [ex + w - 0.8, edge - 0.6]], 0.33, 0.7, INK, false);
    }
  }
  // ---------- brows: each side has height and inner/outer tilt (+ang = inner end up: worry/sad, -ang: angry)
  const bb = [F.browL ?? [0, 0], F.browR ?? [0, 0]];
  for (let i = 0; i < 2; i++) {
    const ex = socket[i], by = bb[i][0], ang = i === 0 ? bb[i][1] : -bb[i][1], inner = i === 0 ? 1 : -1;   // browR tilt is mirrored (library uses -x for the right brow)   // left eye's inner end is +x
    const hatted = ['top', 'bowler', 'cap', 'fedora', 'peaked', 'helmet', 'hardhat'].includes(O.hat), base = eyeY + 6.8 + (hatted ? wide * 0.6 + by * 0.35 - 2.4 : wide * 1.8 + by);   // under a brim: brows sit lower and move less so they stay visible
    const xi = ex + inner * 3.4, xo = ex - inner * 4.6, yi = base + ang * 1.2, yo = base - ang * 0.35, ym = (yi + yo) / 2 + 0.9 - Math.abs(ang) * 0.15;
    fill(FG, [[xo, yo], [ex, ym], [xi, yi], [xi, yi + 1.9], [ex, ym + 2.3], [xo, yo + 1.0]], INK, 0.35, 0, true);
  }
  if (O.glasses) {   // round spectacles
    for (const sx of socket) line(FG, [...circ(sx, eyeY + 0.5, 5.6, 20), [sx + 5.6, eyeY + 0.5]], 0.46, 0.9, O.glasses, false);
    line(FG, [[socket[0] + 5.4, eyeY + 1.2], [socket[1] - 5.4, eyeY + 1.2]], 0.46, 0.8, O.glasses, false); }
  // ---------- mouth (viseme + emotion)
  const mx = fx * 0.9, my = hy - 10.2 - fy * 0.6;
  if (O.moustache) { /* drawn after mouth */ }
  const op = clamp(F.open ?? 0, 0, 1.2), wd = F.mwide ?? 0, sm = F.smile ?? 0, teeth = F.teeth ?? 0, press = F.press ?? 0;
  const W = 4.4 * (1 + 0.38 * wd) + Math.max(0, sm) * 1.2, Hm = op * 8.2, cu = sm * 2.4;
  if (Hm < 0.9) {
    // closed: a line bent by the emotion; pressed lips are thicker with a small chin crease
    const pts = []; for (let k = 0; k <= 10; k++) { const u = k / 10 * 2 - 1; pts.push([mx + u * W * (press ? 0.85 : 1), my + cu * u * u - cu * 0.3 + (F.smirk ?? 0) * u * 1.5]); }
    line(FG, pts, 0.42, press ? 1.6 : 1.2, INK, false);
    if (press) line(FG, [[mx - 1.6, my - 2.6], [mx + 1.6, my - 2.6]], 0.42, 0.6, 0x8a8790, false);
    if (sm > 0.55) for (const s of [-1, 1]) line(FG, [[mx + s * (W + 0.4), my + cu * 0.9], [mx + s * (W + 1.4), my + cu * 0.6 - 0.6]], 0.42, 0.7, INK, false);
  } else {
    const top = [], botm = [];
    for (let k = 0; k <= 16; k++) { const u = k / 16 * 2 - 1, s = Math.pow(1 - u * u, 0.75);
      top.push([mx + u * W, my + cu * u * u - cu * 0.3 + Hm * 0.22 * s]); botm.push([mx + u * W, my + cu * u * u - cu * 0.3 - Hm * 0.78 * s]); }
    const poly = [...top, ...botm.slice(1, -1).reverse()];
    fill(FG, poly, 0x3b1517, 0.42, 1.15, false);
    if (Hm > 3.2) fill(FG, circ(mx, my - Hm * 0.62 - cu * 0.2, W * 0.55, 14, Math.min(0.6, Hm * 0.05)), 0xc4545a, 0.43, 0);
    if (teeth > 0.3) fill(FG, [[mx - W * 0.7, my + Hm * 0.18 - cu * 0.3 + cu * 0.45], [mx + W * 0.7, my + Hm * 0.18 - cu * 0.3 + cu * 0.45], [mx + W * 0.6, my + Hm * 0.18 - cu * 0.3 + cu * 0.45 - Math.min(1.8, Hm * 0.25)], [mx - W * 0.6, my + Hm * 0.18 - cu * 0.3 + cu * 0.45 - Math.min(1.8, Hm * 0.25)]], 0xffffff, 0.44, 0, false);
  }
  if (O.beard) {   // full beard: cheeks, jaw and chin, mouth left clear; sits under the moustache
    const bx = fx * 0.9, b = O.beard;
    const pts = [[R * 0.7, hy + 1], [R * 0.45 + bx * 0.3, hy - 5], [bx + 5.6, my + 1.8], [bx + 4.4, my - 1.9], [bx, my - 2.9], [bx - 4.4, my - 1.9], [bx - 5.6, my + 1.8],
      [-R * 0.97 + bx * 0.15, hy - R * 0.2], [-R * 0.86, hy - R * 0.8], [-R * 0.38 + bx * 0.4, hy - R * 1.22], [R * 0.2 + bx * 0.2, hy - R * 1.12], [R * 0.66, hy - R * 0.72], [R * 0.86, hy - R * 0.2]];
    // facing us: a symmetric full beard, point for point with the side shape so the turn morphs smoothly
    const fr = [[R * 0.88, hy + 1], [(R * 0.88 + 5.6) / 2, (hy + 1 + my + 1.8) / 2], [5.6, my + 1.8], [4.4, my - 1.9], [0, my - 2.9], [-4.4, my - 1.9], [-5.6, my + 1.8],
      [-R * 0.88, hy + 1], [-R * 0.93, hy - R * 0.55], [-R * 0.42, hy - R * 1.18], [R * 0.42, hy - R * 1.18], [R * 0.93, hy - R * 0.55], [R * 0.92, hy - R * 0.2]];
    fill(FG, pts.map((p, i) => [lerp(p[0], fr[i][0], Q), lerp(p[1], fr[i][1], Q)]), b, 0.2, 1.6);
    for (let k = 0; k < 7; k++) { const u = -0.8 + k * 0.27, x0 = bx + u * R * 0.9, y0 = hy - R * 0.62 - Math.abs(u) * -2;   // a few ink strands
      line(FG, [[x0, y0], [x0 + 0.6, y0 - 4.5 - (k % 2) * 1.5]], 0.21, 0.5, 0x000000, false); }
  }
  if (O.moustache) fill(FG, [[mx, my + 4.5], [mx - 5, my + 4.3], [mx - 9.5, my + 0.8], [mx - 3, my + 2.4], [mx, my + 3], [mx + 3, my + 2.4], [mx + 9.5, my + 0.8], [mx + 5, my + 4.3]], O.moustache, 0.45, 0.5);
  if ((F.blush ?? 0) > 0.05) for (const s of socket) fill(FG, circ(s - 1 + (s > fx ? 2 : -2), eyeY - 6, 3.2, 14, 0.55), 0xf2b8b0, 0.29, 0);
  // ---------- tears and sweat (drama): tear 0..1 wells on the lower lid, then runs down the cheek with drops falling;
  // sweat 0..1 beads at the temples and slides down. Each drop grows in and shrinks out (never pops).
  const drop = (x, y, r, col, z) => { if (r < 0.15) return; const pts = [[x, y + 2.3 * r]];
    for (let k = 0; k <= 18; k++) { const a = (35 - k * 250 / 18) * Math.PI / 180; pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); }
    fill(FG, pts, col, z, 0.55, false); fill(FG, circ(x - r * 0.35, y + r * 0.3, r * 0.28, 8), 0xffffff, z + 0.004, 0); };
  const TEAR = 0x8fd6ff, tr_ = clamp(F.tear ?? 0, 0, 1), sw_ = clamp(F.sweat ?? 0, 0, 1);
  if (tr_ > 0.08) for (let i = 0; i < 2; i++) {
    const ex = socket[i], ry = 3.9 + wide * 1.1, rx = 3.0 + wide * 0.8, bot = eyeY - ry, side = i ? 1 : -1;
    const pool = Math.min(1, tr_ / 0.4);
    fill(FG, circ(ex, bot - 1.0, (rx + 0.6) * pool, 18, 0.3), TEAR, 0.336, 0.5);
    if (tr_ > 0.4) {   // the stream down the cheek
      const k = (tr_ - 0.4) / 0.6, L = 3 + 11 * k, x0 = ex + side * 1.6, wv = 0.6 + 0.5 * k;
      const st = []; for (let j = 0; j <= 8; j++) { const u = j / 8; st.push([x0 + side * 1.2 * u + Math.sin(u * 3 + i) * 0.4, bot - 0.8 - L * u]); }
      const poly = [...st.map(([x, y], j) => [x - wv * (1 - 0.3 * j / 8), y]), ...st.slice().reverse().map(([x, y], j) => [x + wv * (0.7 + 0.3 * j / 8), y])];
      fill(FG, poly, TEAR, 0.337, 0.45, false);
      const per = 1.15, u = (((t ?? 0) + i * 0.47) % per) / per, end = st[8];
      const r = 1.3 * k * Math.min(1, u / 0.15) * Math.min(1, (1 - u) / 0.15);
      drop(end[0] + side * 0.4 * u, end[1] - 1.2 - u * 7, r, TEAR, 0.338);
    }
  }
  if (sw_ > 0.08) for (const [i, side] of [[0, -1], [1, 1]]) {
    const per = 1.7, u = (((t ?? 0) + i * 0.8) % per) / per, r = 2.3 * sw_ * Math.min(1, u / 0.2) * Math.min(1, (1 - u) / 0.2);
    const x = fx * 0.6 + side * R * (0.78 - 0.05 * u) * (1 - Math.abs(turn) * 0.2), y = hy + R * 0.18 - u * 8;
    drop(x, y, r, 0xb8e8ff, 0.339);
  }
  // hats
  const hc = O.hatColor ?? 0x3a2a1e;
  if (O.hat === 'maid') { fill(H, SY([[-R * 0.75, hy + R * 0.62], [-R * 0.45, hy + R * 1.02], [R * 0.15, hy + R * 1.1], [R * 0.6, hy + R * 0.92], [R * 0.82, hy + R * 0.6], [0, hy + R * 0.7]], 4), 0xffffff, 0.5, 1.4);
    for (let k = 0; k < 7; k++) fill(H, circ(-R * (0.7 + 0.05 * Q) + k * R * 0.25, hy + R * 0.66 + Math.sin(k) * 0.6 * (1 - Q), 2.0, 8), 0xffffff, 0.51, 0.7); }
  if (O.hat === 'cap') { fill(H, [[-R - 1, hy + 7], [-R + 2, hy + 16], [-6, hy + 23.5], [9, hy + 22.5], [R + 1, hy + 13], [R - 1, hy + 7], [0, hy + 9]], hc, 0.5, 1.6); fill(FG, [[-R - 4 + fx, hy + 8.5], [-R - 3 + fx, hy + 6.2], [fx * 0.5 + 6, hy + 6.5], [fx * 0.5 + 7, hy + 9.5]], 0x241810, 0.52, 1.2, false); }
  if (O.hat === 'toque') { fill(H, [[-R * 0.8, hy + R * 0.7], [-R * 1.0, hy + R * 1.6], [-R * 0.5, hy + R * 2.0], [0, hy + R * 1.8], [R * 0.5, hy + R * 2.05], [R * 1.0, hy + R * 1.6], [R * 0.8, hy + R * 0.7]], 0xffffff, 0.5, 1.8); line(H, [[-R * 0.8, hy + R * 0.85], [R * 0.8, hy + R * 0.85]], 0.51, 1.0, 0xb0aaa0); }
  if (O.hat === 'bowler') { fill(H, [[-R - 6, hy + 10], [R + 6, hy + 10], [R + 5, hy + 14], [-R - 5, hy + 14]], hc, 0.52, 1.4, false); fill(H, [[-16, hy + 12], [-15, hy + 25], [-6, hy + 31], [6, hy + 31], [15, hy + 25], [16, hy + 12]], hc, 0.5, 1.6); }
  if (O.hat === 'top') { fill(H, [[-R - 6, hy + 11], [R + 6, hy + 11], [R + 5, hy + 14], [-R - 5, hy + 14]], hc, 0.52, 1.4, false); fill(H, [[-13, hy + 13], [-12, hy + 44], [12, hy + 44], [13, hy + 13]], hc, 0.5, 1.6, false); fill(H, [[-12.6, hy + 15], [12.6, hy + 15], [12.5, hy + 20], [-12.5, hy + 20]], O.hatBand ?? 0x8a1c1c, 0.51, 0, false); }
  if (O.hat === 'lady') { fill(H, [[-R - 8, hy + 12], [R + 8, hy + 12], [R + 6, hy + 16], [-R - 6, hy + 16]], hc, 0.52, 1.4, false); fill(H, [[-14, hy + 15], [-12, hy + 26], [12, hy + 26], [14, hy + 15]], hc, 0.5, 1.4, false); fill(H, circ(8, hy + 27, 5, 16), O.hatFlower ?? 0xd84a6a, 0.53, 1.0); }
  if (O.hat === 'fedora') {   // 1940s felt hat: wide brim dipping at the front, pinched crown, dark band
    const fd = turn < 0 ? -1 : 1, dip = 2.2 * (1 - Q);
    fill(H, [[-R - 8, hy + 11 + (fd < 0 ? -dip : 0)], [R + 8, hy + 11 + (fd > 0 ? -dip : 0)], [R + 7, hy + 14.5], [-R - 7, hy + 14.5]], hc, 0.52, 1.4, true);
    fill(H, [[-15.5, hy + 13], [-14.5, hy + 25], [-9, hy + 29.5], [-3 + fx * 0.3, hy + 27], [3 + fx * 0.3, hy + 29.5], [10, hy + 29], [14.5, hy + 25], [15.5, hy + 13]], hc, 0.5, 1.6);
    fill(H, [[-15.2, hy + 14], [15.2, hy + 14], [15, hy + 18.5], [-15, hy + 18.5]], O.hatBand ?? 0x141214, 0.51, 0, false);
    line(H, [[-6 + fx * 0.3, hy + 26.5], [-3 + fx * 0.3, hy + 22]], 0.515, 0.7, INK, false); }
  if (O.hat === 'peaked') {   // officer's peaked cap: flared crown, dark band with a badge, black visor toward the face
    fill(H, [[-R + 1, hy + 9], [-R - 5, hy + 21], [-R - 2, hy + 25], [R + 2, hy + 25.5], [R + 5, hy + 21.5], [R - 1, hy + 9]], hc, 0.5, 1.6);
    fill(H, [[-R + 1, hy + 9], [R - 1, hy + 9], [R - 0.5, hy + 15], [-R + 0.5, hy + 15]], O.hatBand ?? 0x1e1e1a, 0.51, 1.0, false);
    fill(FG, circ(fx * 0.7, hy + 19.5, 2.6, 12), O.badge ?? 0xc9a24a, 0.52, 0.6);
    fill(FG, [[-R - 5 + fx * 1.1, hy + 9.5], [-R - 3 + fx * 1.1, hy + 6.4], [fx * 0.6 + 8, hy + 6.8], [fx * 0.6 + 9, hy + 10]], 0x101010, 0.53, 1.1, false); }
  if (O.hat === 'helmet') {   // steel helmet with the flared skirt over the ears
    fill(H, [[-R - 4, hy + 4], [-R - 3, hy + 9], [-R + 0.5, hy + 19], [-8, hy + 27], [8, hy + 27], [R - 0.5, hy + 19], [R + 3, hy + 9], [R + 4, hy + 4], [R - 3, hy + 6.5], [-R + 3, hy + 6.5]], hc, 0.5, 1.7);
    line(H, [[-R + 1, hy + 10.5], [R - 1, hy + 10.5]], 0.51, 0.8, 0x2a2e26, false); }
  if (O.hat === 'hardhat') {   // a builder's hard hat: a smooth dome with a raised ridge, and a brim all round
    fill(H, [[-R - 1, hy + 9], [-R + 1.5, hy + 19], [-9, hy + 27], [9, hy + 27], [R - 1.5, hy + 19], [R + 1, hy + 9]], hc, 0.5, 1.7);
    fill(H, [[-2.6, hy + 9.5], [-2.6, hy + 27.2], [2.6, hy + 27.2], [2.6, hy + 9.5]], O.hatBand ?? 0xd9a000, 0.505, 0.9, false);
    fill(H, [[-R - 7, hy + 6.2], [R + 7, hy + 6.2], [R + 6, hy + 10], [-R - 6, hy + 10]], hc, 0.51, 1.5); }
  if (O.headset) {   // radio headphones: band over the head, a cup on the ear we see
    line(H, [[-R * 0.95, hy + 2], [-R * 0.7, hy + R * 0.75], [0, hy + R * 1.05], [R * 0.7, hy + R * 0.75], [R * 0.95, hy + 2]], 0.54, 1.6, 0x2a2420, true);
    const ex = (turn < 0 ? 1 : -1) * R * 0.97;   // on the ear at the edge of the head, never over the eye (Part 2 glitch)
    fill(H, circ(ex, hy + 1, 5.2, 16), 0x2a2420, 0.55, 1.2); fill(H, circ(ex, hy + 1, 2.4, 12), 0x5a4a3a, 0.56, 0); }
}

export function renderPNG(obj) {
  const scene = new THREE.Scene(); scene.add(obj);
  const cam = new THREE.OrthographicCamera(-100, 100, 195, -5, -50, 50); cam.position.z = 10;
  const r = new SVGRenderer(); r.setSize(SIZE, SIZE); r.setClearColor(0x000000, 0); r.render(scene, cam);
  const svg = r.domElement.outerHTML.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
  return new Resvg(svg, { fitTo: { mode: 'width', value: SIZE }, background: 'rgba(0,0,0,0)' }).render().asPng();
}

// ------------------------------------------------------------------ the drawn 2D head alone (for a 3D body)
// The head, cap and face exactly as the 2D character draws them, for the view the 3D head has (flip/back from its angle to the
// camera). Drawn with the neck at (0, neckY); mirrored for the other side like the full character.
export function headOnly(P, neckY = 60) {
  const root = new THREE.Group(), g = new THREE.Group(); root.add(g);
  const fl = P.flipH ?? P.flip ?? 1;
  Q = ease((1 - Math.abs(fl) - 0.1) / 0.8); BK = clamp(P.backH ?? P.back ?? 0, 0, 1); FV = 1 - ease(BK / 0.35);
  root.scale.x = Math.sign(fl) || 1;
  head(g, P, [0, neckY]);
  return root;
}
// render only a box of the drawing (l..r, b..t in drawing units) at the same line weight per unit as a full card
export function renderBox(obj, l, r, b, t) {
  const scene = new THREE.Scene(); scene.add(obj);
  const cam = new THREE.OrthographicCamera(l, r, t, b, -50, 50); cam.position.z = 10;
  const w = Math.round((r - l) * PX), h = Math.round((t - b) * PX);
  const rr = new SVGRenderer(); rr.setSize(w, h); rr.setClearColor(0x000000, 0); rr.render(scene, cam);
  const svg = rr.domElement.outerHTML.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
  return new Resvg(svg, { fitTo: { mode: 'width', value: w }, background: 'rgba(0,0,0,0)' }).render().asPng();
}
