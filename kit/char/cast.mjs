// Outfits for the episode (a jungle island, 1945 and 1974). Characters face LEFT in card space; the view drawn comes from the 3D scene.
import { SKIN, SKIN_SH } from './rig.mjs';
const UNI = { type: 'coat', top: 0x8a8050, topSh: 0x6a6238, trousers: 0x7e7448, trousersSh: 0x5a5232, buttons: 0x4a4228, hem: 62, collar: 0x7a7046,
  hair: 'short', hairCol: 0x2a2018, headR: 23, hat: 'cap', hatColor: 0x7e7448, shoes: 0x2a2018 };
export const CAST = {
  soldier: UNI,                                                                                          // 1945: neat field uniform and cap
  soldier_old: { ...UNI, top: 0x6e6a44, topSh: 0x524e30, trousers: 0x64603e, trousersSh: 0x46422a, hatColor: 0x64603e, collar: 0x5e5a3a, moustache: 0x2a2620 },   // 1974: faded, patched, older
  officer: { type: 'coat', top: 0x5e5a3a, topSh: 0x423f28, trousers: 0x56522f, trousersSh: 0x3a371f, buttons: 0xc9a24a, hem: 64, collar: 0x4e4a30,
    hair: 'short', hairCol: 0x141210, moustache: 0x141210, hat: 'peaked', hatColor: 0x5e5a3a, hatBand: 0x8a1a1a, badge: 0xc9a24a, headR: 23 },
  officer_old: { type: 'coat', top: 0x3a3a40, topSh: 0x26262c, vest: 0xd8d4c8, trousers: 0x34343a, trousersSh: 0x222226, tie: 0x2a3a5a, hem: 50,
    hair: 'short', hairCol: 0xb8b4aa, glasses: 0x2a2420, headR: 23 },
  backpacker: { type: 'coat', top: 0xc8582a, topSh: 0xa0401c, trousers: 0x3a4a6a, trousersSh: 0x263046, hem: 70, collar: 0xc8582a,
    hair: 'short', hairCol: 0x2a1a10, beard: 0x2a1a10, headR: 23, shoes: 0x5a3a20 },
};
