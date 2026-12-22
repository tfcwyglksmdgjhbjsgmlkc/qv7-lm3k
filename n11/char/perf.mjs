// Performance engine: turns sparse acting keys into a pose for every frame.
// Layers: keyed poses (eased) -> springs (brows overshoot, bun/skirt lag) -> walk from the Blender plan (feet never slide)
// -> auto blinks (2 close / 1 hold / 3 open, on look changes and every few seconds, held back in fear) -> lip sync from the voices.
import fs from 'fs';
const CJ = process.env.CJ ?? '/home/user/cj';
import { MOUTH } from './rig.mjs';
export const FPS = +(process.env.FPS ?? 30); const K = FPS / 30; const TURN = 0.48;   // seconds for a full 180 turn
const SPEECH = JSON.parse(fs.readFileSync(CJ + '/char/speech.json'));
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const smooth = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
const isNum = v => typeof v === 'number';

// flatten nested pose objects to paths: face.browL.0 etc.
function flat(o, pre = '', out = {}) {
  for (const [k, v] of Object.entries(o)) {
    const key = pre ? pre + '.' + k : k;
    if (Array.isArray(v)) v.forEach((x, i) => isNum(x) ? out[key + '.' + i] = x : null);
    else if (v && typeof v === 'object') flat(v, key, out);
    else out[key] = v;
  }
  return out;
}
function setPath(o, path, v) { const ks = path.split('.'); let c = o; for (let i = 0; i < ks.length - 1; i++) { const k = ks[i], nk = ks[i + 1]; if (c[k] == null) c[k] = /^\d+$/.test(nk) ? [] : {}; c = c[k]; } c[ks[ks.length - 1]] = v; }
function getPath(o, path) { let c = o; for (const k of path.split('.')) { if (c == null) return undefined; c = c[k]; } return c; }

const BASE = { face: { look: -0.2, tilt: 0, gx: 0, gy: 0, lidL: 0.08, lidR: 0.08, lidBL: 0, lidBR: 0, browL: [0, 0], browR: [0, 0], open: 0, smile: 0.1, mwide: 0, teeth: 0,
  press: 0, wide: 0, sq: 0, smirk: 0, blush: 0, hx: 0, hy: 0, nod: 0, nodX: 0 }, hands: { B: [4, -38, 1, 2], F: [-3, -38, 1, 2] }, lean: 0, crouch: 0, dir: -1, idle: 1 };

// Track: { name, outfit, t0, t1, keys: [[t, pose, dur?]], speaker, plan (from Blender), blinkSeed, extra(t, P) }
export function build(tr) {
  const f0 = Math.round(tr.t0 * FPS) + 1, f1 = Math.round(tr.t1 * FPS) + 1, N = f1 - f0 + 1;
  // ---- keyed channels: each key eases from the value before it over its duration (default 0.3 s)
  const keys = [[tr.t0 - 1, BASE, 0], ...tr.keys].map(([t, p, d], i) => [t, flat(p), (i > 0 && t <= tr.t0 + 1e-6) ? 0 : (d ?? 0.3)]);   // the first pose holds from the first frame (no ease in from the base pose: a seated man never starts standing)
  const chans = new Set(); keys.forEach(k => Object.keys(k[1]).forEach(c => chans.add(c)));
  const discrete = new Set(); keys.forEach(k => Object.entries(k[1]).forEach(([c, v]) => (!isNum(v) || c === 'dir' || c === 'noblink') && discrete.add(c)));
  const raw = Array.from({ length: N }, () => ({}));
  for (const c of chans) {
    let prev = getPath(BASE, c) ?? (discrete.has(c) ? null : 0), cur = prev, kt = -1e9, kd = 0, from = prev, to = prev;
    const ks = keys.filter(k => k[1][c] !== undefined);
    let ki = 0;
    for (let i = 0; i < N; i++) {
      const t = (f0 + i - 1) / FPS;
      while (ki < ks.length && ks[ki][0] <= t) { from = discrete.has(c) ? to : (kd > 0 ? from + (to - from) * smooth((ks[ki][0] - kt) / kd) : to); to = ks[ki][1][c]; kt = ks[ki][0]; kd = ks[ki][2]; ki++; }
      if (discrete.has(c)) cur = to; else cur = kd > 0 ? from + (to - from) * smooth((t - kt) / kd) : to;
      raw[i][c] = cur;
    }
  }
  // ---- walk from the plan: speed weight, signed card speed, integrated stride phase
  const plan = tr.plan?.frames ?? {};
  let phase = 0, Wv = 0, dirS = getPath(raw[0], 'dir') ?? -1, turnS = { from: -(getPath(raw[0], 'dir') ?? -1), to: -(getPath(raw[0], 'dir') ?? -1), cur: -(getPath(raw[0], 'dir') ?? -1), t0: -99, d: 1 }, swayV = 0, sway = 0, bunV = 0, bun = 0, prevLook = raw[0]['face.look'] ?? 0, prevHx = 0, viewU = null, prevA0 = null, stepU = 0, prevTu = null;
  // springs for brows and secondary motion
  const springs = {}; const spr = (name, target, k = 260, damp = 20) => { const s = springs[name] ?? (springs[name] = { x: target, v: 0 }); const n = 12, dt = 1 / FPS / n; for (let j = 0; j < n; j++) { const a = k * (target - s.x) - damp * s.v; s.v += a * dt; s.x += s.v * dt; } return s.x; };
  // ---- blinks: auto every 2.5..4.5 s and right after big look changes; suppressed while eyes are wide (fear, shock)
  let seed = tr.blinkSeed ?? 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const blinkAt = new Set(); for (let t = tr.t0 + 0.6 + rnd(); t < tr.t1; t += 2.5 + rnd() * 2.0) blinkAt.add(Math.round(t * FPS) + 1);
  for (let i = 1; i < N; i++) if (Math.abs((raw[i]['face.look'] ?? 0) - (raw[i - 1]['face.look'] ?? 0)) > 0.06 && Math.abs((raw[i]['face.look'] ?? 0) - (raw[Math.max(0, i - Math.round(6 * K))]['face.look'] ?? 0)) > 0.35) blinkAt.add(f0 + i);
  for (const b of tr.blinks ?? []) blinkAt.add(Math.round(b * FPS) + 1);
  const BL0 = [0.55, 1, 1, 0.72, 0.38, 0.12];   // close 2, hold 1, open 3 (at 30 fps; resampled for other rates)
  const BL = Array.from({ length: Math.round(6 * K) }, (_, j) => { const x = j / K, a = Math.floor(x), b = Math.min(5, a + 1), u = x - a; return Math.max(BL0[a] * (1 - u) + BL0[b] * u, j === Math.round(1 * K) || j === Math.round(2 * K) ? 1 : 0); });
  const blink = new Float32Array(N); let lastB = -99;
  for (const fb of [...blinkAt].sort((a, b) => a - b)) {
    const i0 = fb - f0; if (i0 < 0 || i0 >= N || fb - lastB < Math.round(10 * K)) continue;
    if ((raw[i0]['face.wide'] ?? 0) > 0.45 || raw[i0]['noblink']) continue;
    lastB = fb; BL.forEach((v, j) => { if (i0 + j < N) blink[i0 + j] = Math.max(blink[i0 + j], v); });
  }
  const spk = tr.speaker ? SPEECH[tr.speaker] ?? {} : {};
  const out = [];
  for (let i = 0; i < N; i++) {
    const f = f0 + i, t = (f - 1) / FPS, R = raw[i];
    const P = { t, outfit: tr.outfit, seed: tr.seed ?? 0 };
    for (const [c, v] of Object.entries(R)) setPath(P, c, v);
    // keyed hand poses follow through a lightly underdamped spring: gestures overshoot a touch and settle, the hand drags
    // behind the arm (follow-through and overlap) and no pose change ever snaps; the walk's arm swing is added after, unfiltered
    if (P.hands) for (const s of ['B', 'F']) { const h = P.hands[s]; P.hands[s] = [spr('h' + s + 'x', h[0], 230, 21), spr('h' + s + 'y', h[1], 230, 21), h[2], spr('h' + s + 'o', h[3] ?? 2, 230, 21)]; }
    // walk
    const pf = plan[f] ?? plan[String(f)]; const vc = pf ? pf[0] : 0, ws = pf ? pf[1] : 0;
    Wv += (clamp(ws / 0.55, 0, 1) - Wv) * (1 - Math.pow(0.65, 1 / K));
    const W = smooth(Wv);
    if (W > 0.02) {
      const v = Math.max(1, Math.abs(vc)), st = 0.6, fr = Math.max(0.95, v * st / 44);
      phase = (phase + fr / FPS) % 1;
      P.loco = 'walk'; P.walkW = W; P.vcard = v; P.wphase = phase;
      if (Math.abs(vc) > 12) dirS = vc > 0 ? 1 : -1;
      // arms swing opposite to the legs, unless the hands are busy (carry: 1)
      // arms swing like pendulums from the shoulders, opposite to the legs: each arm is at its furthest at a contact
      // (p = 0 and 0.5, when the opposite leg is forward), lagging the legs a little (drag), the hand on an arc;
      // on the forward swing the elbow bends more, on the back swing the arm is nearly straight (animation guides: contact/down/passing/up)
      const carry = R['carry'] ?? 0, amp = 0.62 * W * (1 - carry), lagP = 0.03;
      const swing = Math.cos(2 * Math.PI * (phase - lagP));                       // +1 at p = 0: near leg forward -> near (front) arm back
      const handAt = th => { const fwd = Math.max(0, Math.sin(th)), r = 38 - 7 * fwd; return [-r * Math.sin(th) + 2, -r * Math.cos(th) + 4 * fwd]; };
      const thF = -amp * swing, thB = amp * swing;                                 // + = forward (the card faces -x)
      const hF = handAt(thF), hB = handAt(thB);
      P.hands = P.hands ?? { B: [4, -38, 1], F: [-3, -38, 1] };
      const k = W * (1 - carry);
      P.hands.B = [P.hands.B[0] * (1 - k) + (hB[0] + 2) * k, P.hands.B[1] * (1 - k) + hB[1] * k, P.hands.B[2] ?? 1, (P.hands.B[3] ?? 2) * (1 - k) + 2 * k];
      P.hands.F = [P.hands.F[0] * (1 - k) + (hF[0] - 3) * k, P.hands.F[1] * (1 - k) + hF[1] * k, P.hands.F[2] ?? 1, (P.hands.F[3] ?? 2) * (1 - k) + 2 * k];
      P.swing = { B: thB * k, F: thF * k };   // the rig needs the swing itself to show it from the front or back
    } else { dirS = R['dir'] ?? dirS; }
    if (W <= 0.02 && R['dir'] !== undefined) dirS = R['dir'];
    // turn: a real turn, not a mirror flip. flip runs -1..1 through 0 (= facing us) over TURN s, eased; the rig draws
    // three-quarter and front views on the way and the feet step through it (P.turnP = 0..1 while turning)
    const flipT = -dirS;
    if (flipT !== turnS.to) { turnS = { from: turnS.cur, to: flipT, t0: t, d: TURN * Math.max(0.5, Math.abs(flipT - turnS.cur) / 2) }; }
    { const u = clamp((t - turnS.t0) / turnS.d, 0, 1), e = u * u * (3 - 2 * u); turnS.cur = turnS.from + (turnS.to - turnS.from) * e;
      P.flip = turnS.cur; if (u > 0 && u < 1 && Math.abs(turnS.to - turnS.from) > 1) P.turnP = u; }
    // the view drawn comes from where the character faces in the 3D world and where the camera is (plan[6] = angle from
    // facing the camera, + toward screen right): profile, three-quarter or front, so a camera moving round a character
    // shows it from the side it really sees, and walking left or right always faces the way it goes. Smoothed, never popped.
    const th = pf ? pf[6] : null;
    if (th !== null && th !== undefined && tr.autoView !== false) {
      // a full 360: th runs past +-90 degrees into a true back view. The angle is unwrapped from frame to frame and
      // smoothed on that continuous angle, so going round through the back never jumps; then it maps to the drawing:
      // |a| <= 90: front half (flip -1..1, back 0); beyond 90: back half (flip goes back toward 0, back rises to 1 at 180)
      let tu = th; if (viewU !== null) tu = viewU + ((th - viewU + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; viewU = tu;
      // staggered turn (as a real body turns): the head leads (looks where it is going), the body follows a beat later
      const tv = prevTu === null ? 0 : (tu - prevTu) * FPS; prevTu = tu;
      const a0 = spr('viewA', tu, 200, 28.3), aH = spr('viewH', tu + clamp(tv * 0.14, -0.6, 0.6), 620, 49.8);
      const wrap = x => ((x + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
      const view = x => { const r = -wrap(x) / (Math.PI / 2), ar = Math.abs(r); let fl = ar <= 1 ? r : Math.sign(r) * (2 - ar); const bk = ar <= 1 ? 0 : ar - 1;
        if (Math.abs(fl) < 0.02) fl = (fl < 0 || (fl === 0 && r < 0)) ? -0.02 : 0.02; return [fl, bk]; };
      [P.flip, P.back] = view(a0); [P.flipH, P.backH] = view(aH);
      P.turnRate = clamp(spr('turnRate', tv, 90, 19) / 4, -1, 1);   // banks the body into a turn
      delete P.turnP;
      // turning on the spot: the feet step round with the turn (one step pair per quarter turn), never a turntable spin
      const om = prevA0 === null ? 0 : (a0 - prevA0) * FPS; prevA0 = a0;
      if (W < 0.15 && (Math.abs(om) > 0.8 || stepU > 0)) {
        stepU += Math.max(Math.abs(om), 2.5) / FPS / (Math.PI / 2);
        if (stepU >= 1) stepU = Math.abs(om) > 0.8 ? stepU - 1 : 0;
        if (stepU > 0) P.turnP = stepU;
      } else stepU = 0;
    }
    // secondary: skirt sway lags the card speed, bun lags the head
    sway = spr('sway', clamp(-vc / 160, -1, 1) * W + Math.sin(t * 1.3) * 0.08, 90, 9);
    P.sway = sway;
    const hx = (P.face.look ?? 0) * 8 + (P.face.hx ?? 0);
    P.face.bunLag = clamp(spr('bun', (hx - prevHx) * 3 * K + (W > 0.1 ? Math.sin(2 * Math.PI * phase * 2) * 0.4 * W : 0), 140, 10), -1.5, 1.5); prevHx = hx;
    // brows: underdamped springs (they pop and settle)
    for (const s of ['browL', 'browR']) P.face[s] = [spr(s + '0', P.face[s][0], 320, 16), spr(s + '1', P.face[s][1], 320, 16)];
    // lip sync
    const sp = spk[String(f)];
    if (sp) {
      const [vis, open, acc] = sp, m = MOUTH[vis] ?? [0, 0, 0], jaw = R['jaw'] ?? 1;
      P.face.open = Math.max(P.face.open ?? 0, open * m[0] * jaw * 1.05);
      P.face.mwide = (P.face.mwide ?? 0) * 0.5 + m[1] * open;
      if (m[2] && open > 0.25) P.face.teeth = 1;
      if (vis === 'MBP') { P.face.press = 1; P.face.open = Math.min(P.face.open, 0.05); }
      if (acc > 0.05 && !R['noaccent']) { P.face.browL[0] += acc * 1.6; P.face.browR[0] += acc * 1.6; }
    }
    // accent nods and head bobs, filtered
    const accN = sp ? sp[2] : 0;
    P.face.nod = (P.face.nod ?? 0) + spr('nod', accN * 1.8 * (R['noaccent'] ? 0 : 1), 160, 14);
    // blinks over the keyed lids
    if (blink[i] > 0) { P.face.lidL = Math.max(P.face.lidL ?? 0, blink[i]); P.face.lidR = Math.max(P.face.lidR ?? 0, blink[i]); }
    if (tr.extra) tr.extra(t, P, R);
    out.push([f, P]);
  }
  return out;
}
