// Episode acting for the drawn heads. Keys: [t, pose, ease s]; the 3D body does the arms.
import { CAST } from './cast.mjs';
import { f, mix, REST } from './acting.mjs';
export const TRACKS = [];
const K = (t, face, more = {}, e = 0.3) => [t, mix(f(face, { look: 0, ...more }), REST), e];
TRACKS.push({ name: 'eng_S', outfit: CAST.engineer, t0: 0, t1: 10.8, speaker: null, blinkSeed: 3, seed: 5, keys: [
  K(0, 'proud', { gy: 0.7 }), K(0.18, 'terror', { gy: 0.5 }, 0.1), K(0.85, 'pant', { gy: 0.4 }, 0.35), K(2.35, 'delight', { smirk: 0.3, sweat: 0.4 }, 0.35),
  K(3.85, 'terror', { gy: 0.6, sweat: 0.7 }, 0.15), K(4.6, 'amazed', { gy: 0.8, sweat: 0.5 }, 0.3), K(5.4, 'resolve', { gy: 0.5 }, 0.5)] });
TRACKS.push({ name: 'eng_D', outfit: CAST.engineer, t0: 10.85, t1: 30.2, speaker: null, blinkSeed: 4, seed: 5, keys: [
  K(10.85, 'proud', { gy: 0.5 }), K(13.2, 'delight', {}, 0.4), K(15.6, 'shock', { open: 0.5 }, 0.25), K(16.6, 'worry', { sweat: 0.6 }, 0.3),
  K(17.9, 'sad', { tear: 0.5 }, 0.5), K(18.7, 'cry', { tear: 0.85 }, 0.4), K(19.75, 'sly', { gy: 0.4 }, 0.5), K(20.2, 'joy', { gy: 0.6 }, 0.3), K(22.3, 'delight', {}, 0.35),
  K(24.9, 'sad', { tear: 0.3 }, 0.5), K(25.9, 'cry', {}, 0.5), K(27.6, 'angry', { tear: 0.45 }, 0.3), K(29.2, 'angry', { tear: 0.2, wide: 0.2 }, 0.4)] });
TRACKS.push({ name: 'boss_D', outfit: CAST.boss, t0: 10.85, t1: 30.2, speaker: 'boss', blinkSeed: 9, seed: 7, keys: [
  K(10.85, 'stern'), K(15.9, 'angry', {}, 0.3), K(17.5, 'angry', { wide: 0.3 }, 0.25), K(18.6, 'joy', { smirk: 0.5 }, 0.3), K(19.6, 'stern', { gy: 0.6 }, 0.4),
  K(22.4, 'shock', { gy: 0.4 }, 0.3), K(23.6, 'bored', { gy: 0.5 }, 0.4), K(25.0, 'smirk', {}, 0.4), K(26.9, 'joy', { gy: 0.5, tear: 0.4 }, 0.3), K(28.3, 'joy', { tear: 0.5 }, 0.3)] });
TRACKS.push({ name: 'tour1_D', outfit: CAST.tour1, t0: 10.85, t1: 30.2, speaker: null, blinkSeed: 2, seed: 3, keys: [
  K(10.85, 'calm'), K(24.2, 'amazed', { gy: 0.9 }, 0.3), K(24.9, 'joy', { gy: 0.7 }, 0.35), K(25.5, 'delight', { gy: 0.5 }, 0.4), K(27.6, 'joy', {}, 0.3), K(29.0, 'delight', {}, 0.4)] });
TRACKS.push({ name: 'tour2_D', outfit: CAST.tour2, t0: 10.85, t1: 30.2, speaker: null, blinkSeed: 6, seed: 8, keys: [
  K(10.85, 'calm'), K(24.5, 'amazed', { gy: 0.9 }, 0.3), K(24.9, 'delight', { gy: 0.7 }, 0.35), K(25.5, 'delight', { gy: 0.5 }, 0.4), K(27.6, 'joy', {}, 0.3), K(29.0, 'delight', {}, 0.4)] });
TRACKS.push({ name: 'eng_T', outfit: CAST.engineer, t0: 30.25, t1: 68.2, speaker: null, blinkSeed: 5, seed: 5, keys: [
  K(30.25, 'worry', { wide: 0.4, sweat: 0.5 }), K(31.0, 'terror', {}, 0.12), K(32.6, 'pant', {}, 0.4), K(35.6, 'worry', { wide: 0.5, sweat: 0.8 }, 0.3),
  K(38.75, 'terror', {}, 0.12), K(39.6, 'pant', { gy: 0.6 }, 0.35), K(40.5, 'terror', {}, 0.15), K(42.0, 'amazed', { gy: 0.8, sweat: 0.4 }, 0.25),
  K(44.6, 'delight', { gy: 0.6 }, 0.4), K(47.2, 'proud', {}, 0.4), K(51.4, 'focus', { gy: -0.5, sweat: 0.6 }, 0.5), K(57.0, 'relief', {}, 0.6),
  K(59.6, 'joy', { tear: 0.5 }, 0.5), K(61.5, 'smirk', { tear: 0.2 }, 0.4), K(63.7, 'joy', { tear: 0.45 }, 0.3), K(65.6, 'delight', {}, 0.4)] });
TRACKS.push({ name: 'boss_T', outfit: CAST.boss, t0: 30.25, t1: 68.2, speaker: 'boss', blinkSeed: 8, seed: 7, keys: [
  K(30.25, 'worry', { wide: 0.5, sweat: 0.6 }), K(31.0, 'terror', {}, 0.12), K(33.4, 'worry', { wide: 0.6, sweat: 0.9 }, 0.4), K(36.4, 'terror', {}, 0.3),
  K(38.75, 'terror', {}, 0.12), K(39.5, 'shock', { gy: 0.8, open: 0.5, sweat: 0.8 }, 0.3), K(40.5, 'shock', { open: 0.7 }, 0.2), K(41.3, 'angry', { sweat: 0.7 }, 0.25), K(42.0, 'terror', { gy: 0.8 }, 0.25),
  K(45.0, 'amazed', { gy: 0.6, sweat: 0.5 }, 0.4), K(47.4, 'pant', {}, 0.5), K(51.5, 'worry', { gy: 0.3, sweat: 0.4 }, 0.5), K(57.0, 'relief', {}, 0.5),
  K(60.3, 'cry', {}, 0.5), K(61.3, 'cry', { tear: 1, open: 0.2 }, 0.3), K(62.4, 'delight', { tear: 0.6 }, 0.3), K(64.0, 'joy', { tear: 0.45 }, 0.3), K(66.0, 'delight', {}, 0.4)] });
