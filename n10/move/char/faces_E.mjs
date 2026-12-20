// the acting test's expressions, from the 2D character's presets (times match E.py); a second key inside each emotion keeps
// the face moving (a glance, a shout, a mouth that chatters while laughing) instead of holding one drawing
export const FACES = f => [
  [0.0, f('calm', { look: 0 })],
  [1.0, f('calm', { look: 0, gx: -0.4 }), 0.25],
  [2.0, f('delight', { look: 0 }), 0.3],
  [2.7, f('delight', { look: 0, gx: 0.4, smile: 0.9 }), 0.25],
  [3.2, f('calm', { look: 0 }), 0.35],
  [4.4, f('delight', { look: 0 }), 0.25],                                                    // happy
  [5.1, f('joy', { look: 0, open: 0.3, teeth: 1 }), 0.25],
  [5.8, f('joy', { look: 0, open: 0.95, lidL: 0.96, lidR: 0.96, teeth: 0 }), 0.2],           // laughing
  [6.15, f('joy', { look: 0, open: 0.55, lidL: 0.96, lidR: 0.96, teeth: 0 }), 0.12],
  [6.4, f('joy', { look: 0, open: 1.0, lidL: 0.96, lidR: 0.96, teeth: 0 }), 0.12],
  [6.75, f('joy', { look: 0, open: 0.6, lidL: 0.96, lidR: 0.96, teeth: 0 }), 0.12],
  [7.2, f('sad', { look: 0 }), 0.4],                                                         // sad
  [7.9, f('sad', { look: 0, gy: -0.7, lidL: 0.55, lidR: 0.55 }), 0.4],
  [8.6, f('angry', { look: 0, teeth: 1, open: 0.3, mwide: 0.6 }), 0.22],                     // angry
  [9.15, f('angry', { look: 0, teeth: 1, open: 0.75, mwide: 0.8 }), 0.18],
  [10.0, f('shock', { look: 0 }), 0.12],                                                     // surprised
  [10.6, f('amazed', { look: 0 }), 0.3],
  [11.3, f('worry', { look: 0, wide: 1, open: 0.45, smile: -0.6, teeth: 1 }), 0.25],         // scared
  [11.9, f('worry', { look: 0, wide: 1, open: 0.3, smile: -0.6, teeth: 1, gx: -0.8 }), 0.2],
  [12.6, f('focus', { look: 0, gy: 1.0, gx: 0.6, browL: [2.6, 0.2], browR: [-0.6, 0.2], smirk: 0.5, smile: 0 }), 0.4],   // thinking
  [13.3, f('focus', { look: 0, gy: 0.9, gx: -0.5, browL: [2.6, 0.2], browR: [-0.6, 0.2], smirk: 0.7, smile: 0.1 }), 0.35],
];
