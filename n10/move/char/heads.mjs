// Draws the 2D head for every frame of a 3D-body scene: the head's angle to the camera comes from Blender (heads_<scene>.json),
// the expressions are the 2D character's own (acting.mjs presets), blinking and springy brows from perf.mjs.
// usage: CJ=... FPS=20 CARD_SIZE=600 node heads.mjs <scene> <track>
import fs from 'fs';
const CJ = process.env.CJ, FPS = +process.env.FPS, [scene, track] = process.argv.slice(2);
const R = await import('./rig.mjs'); const { CAST } = await import('./cast.mjs'); const { build } = await import('./perf.mjs');
const { f } = await import('./acting.mjs'); const { FACES } = await import(`./faces_${scene}.mjs`);
const ang = JSON.parse(fs.readFileSync(`${CJ}/char/heads_${scene}.json`));
const frames = {}; for (const [fr, th] of Object.entries(ang)) frames[fr] = [0, 0, 0, 0, 0, 0, th];
const n = Object.keys(frames).length;
const tr = { name: track, outfit: CAST.soldier, t0: 0, t1: (n - 1) / FPS, speaker: null, plan: { frames }, blinkSeed: 3, seed: 2, keys: FACES(f) };
const out = `${CJ}/char/frames/${track}`; fs.mkdirSync(out, { recursive: true });
const NY = 60;
for (const [fr, P] of build(tr)) { P.noNeck = false; P.neckExt = 10; P.neckW = 8.5; fs.writeFileSync(`${out}/h_${String(fr).padStart(4, '0')}.png`, R.renderBox(R.headOnly(P, NY), -49, 47, NY - 20, NY + 74)); }
console.log('heads drawn', n);
