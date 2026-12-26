# FAULTLINE: Slide the World, Align the Roads — 6 Plates, 9 Towns, 12 Quests

[![make.fun bounty](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/c/best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/chaidir63/faultline-open-world/rank.svg)](https://make.fun/c/best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/chaidir63/faultline-open-world/reward.svg)](https://make.fun/c/best-open-world-game-20261224-0000)

An open-world driving game about a continent that will not sit still. Six tectonic
plates — Basalt, Sand, Pine, Clay, Salt and Moss — carry nine towns, and every road
crossing a glowing fault line is sheared apart whenever neighbouring plates sit at
different offsets. You drive a seismic plate-shifter rig: slide the plate under your
tracks one notch at a time until the road ends snap into alignment and glow green,
then drive across. Red ends mean sheared; green means go.

Take 12 cargo quests town to town (drill bits, beacon lenses, star charts…), choosing
which plates to slide in which order — every slide that fixes one crossing can shear
another. Earn gears, discover all 9 towns, and fit 3 upgrades at workshop towns:
Engine (+35% speed), Power (quick slide), Ram (+2 gears per job). Link all 12 quests
to reconnect the continent. Free travel anywhere, any time; sliding is always
reversible and the rig rides its plate, so there is no softlock.

## Controls

- **WASD / arrows** — drive
- **J / L** (or **Shift+WASD**, or click the on-screen arrows) — slide your plate
- **E** — accept / complete a quest at a town
- **1 / 2 / 3** — fit upgrades at a workshop town
- **Click** — pin a route · **X** — clear pin
- **M** — big map · **P** — help / pause · **R** — restart · **V** — reduced motion

Progress saves to localStorage automatically.

## Run it

Static files, no build step, no network. Serve `game/` with any static server and
open it in a desktop browser:

```sh
npx serve game        # or: python3 -m http.server --directory game
```

Vanilla JS canvas, source split one job per file under `game/src/`
(plate-world, plate-sliding, road-alignment, towns-and-quests, quest-loop,
rig-driving, rig-art, terrain-art, town-art, faults, horizon, camera, minimap,
hud, upgrades, input, audio, save, shots, paint, main).

Built for the make.fun bounty
[Make the best open world game](https://make.fun/c/best-open-world-game-20261224-0000).
