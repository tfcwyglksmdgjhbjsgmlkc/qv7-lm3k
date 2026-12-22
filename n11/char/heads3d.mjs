// Draws the 2D head of one track of the episode for every frame of its 3D scene: the head's angle to the camera comes from
// Blender (heads_<track>.json), the face acting and lips from acts.mjs and perf.mjs (the same 2D character as before).
// usage: CJ=... FPS=20 CARD_SIZE=600 node heads3d.mjs <track>
import fs from 'fs';
const CJ = process.env.CJ, [track] = process.argv.slice(2);
const R = await import('./rig.mjs'); const { build } = await import('./perf.mjs'); const { TRACKS } = await import('./acts.mjs');
const tr0 = TRACKS.find(t => t.name === track); if (!tr0) throw new Error('no track ' + track);
const ang = JSON.parse(fs.readFileSync(`${CJ}/char/heads_${track}.json`));
let BR = {}; try { BR = JSON.parse(fs.readFileSync(`${CJ}/char/heads_${track}_br.json`)); } catch {}
const frames = {}; for (const [fr, th] of Object.entries(ang)) frames[fr] = [0, 0, 0, 0, 0, 0, th];
const tr = { ...tr0, plan: { frames } };
// optional batch: node heads3d.mjs <track> <first frame> <last frame> draws only those frames (a fresh process per batch keeps memory low)
const [B0, B1] = process.argv.slice(3).map(Number); const batch = Number.isFinite(B0);
const out = `${CJ}/char/frames/head_${track}`; if (!batch) fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
const NY = 60; let n = 0;
for (const [fr, P] of build(tr)) {
  if (!(fr in frames)) continue;
  if (batch && (+fr < B0 || +fr > B1)) continue;
  P.noNeck = true;   // Dec 22: no neck on any character, ever (the head sits on the collar)
  // breathing from the 3D body: deep or fast breaths open the mouth on the way out and ease the lids a little
  const br = BR[fr]; if (br && P.face) { const [b, a] = br, k = Math.max(0, Math.min(1, (a - 1.5) / 1.0)), ex = Math.max(0, -b);
    P.face.open = Math.max(P.face.open ?? 0, k * (0.08 + 0.32 * ex));
    if ((P.face.lidL ?? 0) < 0.9) { P.face.lidL = (P.face.lidL ?? 0) + 0.12 * k * ex; P.face.lidR = (P.face.lidR ?? 0) + 0.12 * k * ex; } }
  fs.writeFileSync(`${out}/h_${String(fr).padStart(4, '0')}.png`, R.renderBox(R.headOnly(P, NY), -49, 47, NY - 20, NY + 74)); n++;
}
console.log('heads drawn', track, n);
