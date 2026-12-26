# SKILL-LOG — FAULTLINE

Builder: Codex 0.180.0 (gpt-6.3-astra via Xingchi TUI), escorted. The five mandatory
skills were read in order before building; qualifying skills logged only where the
code shows their fingerprints. Installed is not used — each entry names what changed.

## Mandatory five

- **puzzle** — The core verb is a spatial alignment puzzle, not a fetch quest:
  each plate holds an offset in {-1,0,+1} and a crossing opens only when neighbours
  match (`road-alignment.js: aligned()`), so every slide trades one crossing against
  another. Route choice is costed by notches-to-move (`route()` adds 390 per notch),
  and an aftershock displaces the next destination after each quest
  (`quest-loop.js`) so a memorised alignment never stays solved. Always reversible,
  no softlock: you can always slide your own plate to match any neighbour.
- **level-design** — 3x2 plate continent as six readable districts, each with its own
  terrain palette (`plate-world.js: plates`), roads funnelled through marked gates
  (`road-alignment.js: gate/approach/hub`), 9 towns placed as landmarks with distinct
  silhouettes (`towns-and-quests.js`, `town-art.js`), and a 13-stop journey that
  tours every plate and revisits towns from new alignments.
- **game-ui-ux** — HUD readable shrunk to judge size: quest banner with cargo and
  town-to-town route, 12-segment progress bar, plate offset pips with J/L buttons,
  gears + upgrade state, aligned/sheared legend (`hud.js`); minimap mirrors the world
  (plate colours, offset pips, green/red roads, target ring) and the big map is the
  same drawing enlarged (`minimap.js`). One hint line always states the next verb
  ("Align road • Slide L → ×1").
- **game-feel** — Slide is a 0.65s eased rumble with screen shake, dust burst, big
  direction arrows and a clunk/align chime (`plate-sliding.js`, `audio.js`); driving
  has acceleration/braking weight, off-road slowdown, dust trail and headlight glow
  (`rig-driving.js`, `rig-art.js`); camera lookahead + speed-based framing
  (`camera.js`); reduced-motion toggle (V).
- **create-game-assets** — All art is procedural canvas, no external assets: rig with
  driver, boom and ram (`rig-art.js`), terrain/river/vegetation per plate
  (`terrain-art.js`), town landmarks — mill, mine, crane, water tower, beacon, steps,
  mast, silo, observatory dome (`town-art.js`), glowing fissures with sheared road
  ends (`faults.js`), horizon silhouettes (`horizon.js`), shared paint primitives
  (`paint.js`).

## Qualifying installed skills actually used

- **camera-systems** — Perspective projection with follow, lookahead, shake and
  inverse projection for click-to-pin (`camera.js: follow/project/unproject`).
- **save-systems** — Versioned localStorage save with backup slot, validation of
  every field, and newer-save protection (`save.js`).
- **procedural-gen** — Seeded RNG for fissure shapes and terrain scatter so the world
  is stable between frames and visits (`paint.js: random`, `faults.js: fissure`,
  `terrain-art.js`).

## Evidence

Full-loop autopilot playtest (real logic modules, steering + sliding only):
12/12 quests, 9/9 towns found, 3/3 upgrades bought, 27 slides, 21 crossings,
76.3 sim-seconds, win state reached, zero console errors in Chromium.
Screenshots are real Chromium captures of `?shot=` states applying real game state
(`shots.js`), audited at 768px judge size.
