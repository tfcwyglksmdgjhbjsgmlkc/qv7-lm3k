// Render character cards: node render.mjs <names|all|crowd> [step=2] [resH=768]
// Each track gets one PNG per rendered frame (named by the global frame number) and an entry in meta.json.
// Card resolution comes from the Blender plan: big enough for the closest framing, capped for the preview.
import fs from 'fs';
const CJ = process.env.CJ ?? '/home/user/cj';
const args = process.argv.slice(2);
const want = args[0] ?? 'all', step = +(args[1] ?? 2), RH = +(args[2] ?? 768), CAP = +(process.env.CARD_CAP ?? 2200);
const { TRACKS } = await import('./acts.mjs');
const { build, FPS } = await import('./perf.mjs');
const plans = {}; for (const n of fs.readdirSync(CJ + '/char').filter(x => /^plan_.*\.json$/.test(x))) { try { Object.assign(plans, JSON.parse(fs.readFileSync(`${CJ}/char/${n}`))); } catch {} }
const OUT = CJ + '/char/frames/', META = CJ + '/char/meta.json';
// several tracks draw at once and share meta.json, so it is written whole by rename and a read that catches a half-written file tries again
const readMeta = () => { for (let i = 0; i < 50; i++) { try { return fs.existsSync(META) ? JSON.parse(fs.readFileSync(META, 'utf8')) : {}; } catch { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 100); } } return {}; };
const writeMeta = (m) => { const tmp = `${META}.${process.pid}.tmp`; fs.writeFileSync(tmp, JSON.stringify(m, null, 1)); fs.renameSync(tmp, META); };
const meta = readMeta();

function neededSize(names) {
  let need = 0;
  for (const n of names) {
    const p = plans[n]; if (!p) continue;
    for (const fr of Object.values(p.frames)) {
      const [, , fx, fy, hy, z] = fr;
      if (z <= 0 || fx < -0.4 || fx > 1.4 || hy < -0.1 || fy > 1.1) continue;
      need = Math.max(need, (hy - fy) * RH * 200 / 175);
    }
  }
  return Math.min(CAP, Math.max(500, Math.ceil(need / 50) * 50));
}
const odd = f => step === 1 || f % 2 === 1;
const LO = +(process.env.FR_LO ?? 0), HI = +(process.env.FR_HI ?? 1e9);   // render only this frame range (keeps memory low)

async function renderTrack(tr, size) {
  process.env.CARD_SIZE = String(size);
  const { character, renderPNG } = await import(`./rig.mjs?size=${size}`);
  const dir = OUT + tr.name; fs.mkdirSync(dir, { recursive: true });
  const frames = build(tr); let n = 0;
  for (const [f, P] of frames) {
    if (!odd(f) || f < LO || f > HI) continue;
    fs.writeFileSync(`${dir}/c_${String(f).padStart(4, '0')}.png`, renderPNG(character(P))); n++;
  }
  console.log(tr.name, 'size', size, 'frames', n);
}

for (const tr of TRACKS) {
  if (want !== 'all' && !want.split(',').includes(tr.name)) continue;
  const size = neededSize([tr.name]);
  await renderTrack(tr, size);
  const m2 = readMeta();   // read again: other tracks may render at the same time
  m2[tr.name] = { t0: tr.t0, t1: tr.t1, scale: plans[tr.name]?.scale ?? 1, size };
  writeMeta(m2);
}
