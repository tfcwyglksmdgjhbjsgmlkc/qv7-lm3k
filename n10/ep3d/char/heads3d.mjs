// Draws the 2D head of one track of the episode for every frame of its 3D scene: the head's angle to the camera comes from
// Blender (heads_<track>.json), the face acting and lips from acts.mjs and perf.mjs (the same 2D character as before).
// usage: CJ=... FPS=20 CARD_SIZE=600 node heads3d.mjs <track>
import fs from 'fs';
const CJ = process.env.CJ, [track] = process.argv.slice(2);
const R = await import('./rig.mjs'); const { build } = await import('./perf.mjs'); const { TRACKS } = await import('./acts.mjs');
const tr0 = TRACKS.find(t => t.name === track); if (!tr0) throw new Error('no track ' + track);
const ang = JSON.parse(fs.readFileSync(`${CJ}/char/heads_${track}.json`));
const frames = {}; for (const [fr, th] of Object.entries(ang)) frames[fr] = [0, 0, 0, 0, 0, 0, th];
const tr = { ...tr0, plan: { frames } };
const out = `${CJ}/char/frames/head_${track}`; fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
const NY = 60; let n = 0;
for (const [fr, P] of build(tr)) {
  if (!(fr in frames)) continue;
  P.noNeck = false; P.neckExt = 15; P.neckW = 8.5;
  fs.writeFileSync(`${out}/h_${String(fr).padStart(4, '0')}.png`, R.renderBox(R.headOnly(P, NY), -49, 47, NY - 20, NY + 74)); n++;
}
console.log('heads drawn', track, n);
