# Kit

Reusable pieces for every new piece of work: one character body, a drawn 2D head, props and sets, with the scripts that build
and render them. Nothing here belongs to one story.

## What is where

- `blend/toon3d.py`: the character. A jointed 3D body (hips, legs, arms, neck, head) in flat colours with an even ink outline.
  - `Toon(name, col)` builds it (`col` changes the outfit colours).
  - `animate(...)` walks it along a path: feet planted, heel strike and toe-off, arms swinging opposite the legs, the head leading turns.
  - `perform(...)` acts on the spot: sits on a chair, stands up, and plays poses from `POSES` (happy, laugh, sad, angry, surprised, scared, thinking). He never freezes. He always breathes and shifts his weight, every move winds up first and overshoots before it settles, the head and arms trail the body, and each emotion has its own action while it lasts.
- The uniform has breast pockets with flaps, shoulder straps, a stand collar, a belt with a buckle, cuffs and wrapped lower legs. `Toon(name, col)` recolours it.
  - The coat's skirt is real cloth, pinned at the belt. `collide(extra=[...])` makes the legs and any props (a chair seat) push it, and `bake_cloth(...)` simulates it once for the shot.
  - `head_angles(...)` and `face_card(...)` put the drawn 2D head on the body. The modelled head is hidden.
- `char/`: the 2D drawing. `rig.mjs` draws the head and face (`headOnly`, `renderBox`), `acting.mjs` holds the expression presets, `perf.mjs` adds blinks and springs, and `heads.mjs` draws one head per frame from the angles Blender wrote.
- `blend/props3d.py`: `chair(...)` and `table(...)`.
- `blend/eset.py` and `blend/jungle_set.py`: sets (`beach`, `jungle`, `night`, `camp`, `campfire`, `tent`, `log_seat`, `plane_model`, `leaflets`).
- `blend/lib.py`: the scene base (`reset`, `camera`, `cam_keys`, `finalize`, materials). `blend/render_range.py` renders frame ranges.
- `assets/`: the same pieces saved as Blender files (`character`, `chair`, `beach`, `jungle`, `night`). Append from these, or rebuild them with `blend/build_assets.py`.
- `demo/`: a complete scene (`acting_test.py`) and its expressions (`faces_E.mjs`).

## Making a shot with a character

1. Build the scene in a script: set, props, then `T = Toon("name")`, `T.collide(extra=[...])`, and `animate` or `perform`. Add camera keys, then call `finalize`.
2. Run it once with `HEADPASS=1`. This writes `char/heads_<scene>.json`, the head's angle to the camera on every frame.
3. Write `faces_<scene>.mjs`, which says the expression at each time. Then run `CARD_SIZE=600 node heads.mjs <scene> head_<scene>`, using a bigger size for HD.
4. Run the scene script again. It adds the drawn head card, bakes the cloth and saves `<scene>.blend`.
5. Render with `render_range.py FIRST LAST`, after setting `RW`, `RH`, `SPP`, `CJ` and `FPS`.

Asset builds and quick checks can run with `PLAN=1`, which skips the per-frame card metadata.

## Rules learned the hard way

- Keep the look flat: one colour per part, no shading, an even outline.
- Use the drawn 2D face, never a modelled one. Give each emotion a second face key (a glance, a shout) so the face keeps moving too.
- Never hold a pose still. Breathing, weight shift, wind-up, overshoot and overlap are always on.
- Make every turn real: the body truly turns, and the head leads it.
- Feet never slide.
- A seated figure sits on the seat, and the cloth lies over the thighs.
- Give the body its own slim neck in the face's skin colour. The drawn head has none, so there is never a second neck.
- Colours: Blender works in linear colour, so convert a drawing's sRGB colour (about value^2.2) before you match it.
- Cloth collides with hidden solid capsules, never with the outlined open tubes of the limbs.

## story3d.py
Clothes for more people (`person(name, kind)`: soldier, soldier_old, officer, officer_old in a suit and tie, backpacker), props
(`rifle`, `paper`, `free_paper`), poses solved from hand targets (`ARMS`: att, salute, ready, holdout, read, lap, handsup, open,
point, reach, toss, fist), `hold()` to carry a prop in both hands, slung on the back or resting in the set (moves blend smoothly),
`scale_keys()`, `gesture_from()` (carry a rifle while walking) and `finish()` (head angles, drawn heads, cloth bake, save).
