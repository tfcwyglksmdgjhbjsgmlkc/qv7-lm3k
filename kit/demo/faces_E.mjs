// the acting test's expressions, from the 2D character's presets (times match E.py)
export const FACES = f => [
  [0.0, f('calm', { look: 0 })],
  [2.0, f('delight', { look: 0 }), 0.35],
  [3.2, f('calm', { look: 0 }), 0.4],
  [4.4, f('delight', { look: 0 }), 0.3],                                                     // happy
  [5.8, f('joy', { look: 0, open: 0.95, lidL: 0.96, lidR: 0.96, teeth: 0 }), 0.25],           // laughing
  [7.2, f('sad', { look: 0 }), 0.45],                                                        // sad
  [8.6, f('angry', { look: 0, teeth: 1, open: 0.3, mwide: 0.6 }), 0.3],                      // angry
  [10.0, f('shock', { look: 0 }), 0.15],                                                     // surprised
  [11.3, f('worry', { look: 0, wide: 1, open: 0.45, smile: -0.6, teeth: 1 }), 0.3],          // scared
  [12.6, f('focus', { look: 0, gy: 1.0, gx: 0.6, browL: [2.6, 0.2], browR: [-0.6, 0.2], smirk: 0.5, smile: 0 }), 0.45],   // thinking
];
