# Lantern of the Last Tide — a point and click story

[![make.fun competition](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![make.fun rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/mrsaepudin40/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![make.fun reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/mrsaepudin40/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

Entry for make.fun [`best-point-and-click-game-20261206-2000`](https://make.fun/c/best-point-and-click-game-20261206-2000):
a complete, original point and click game that plays offline in a desktop
browser from its own static files — no network, no account, no download.

## The game

Storm night in the lighthouse keeper's cottage. You are **Pip**, the young
tide-watcher. **Old Tomas** has kept the lamp for fifty years, but his lame
knee will not carry him up. The brass lamp is cold, and the supply ship
**Kestrel** rides the dawn tide, steering by its light.

> "The lamp's cold, Pip. No light, no Kestrel."

- **Three hotspots that answer back:** the cold brass lamp, the locked sea
  chest, and Old Tomas himself — each labelled, each with a cursor that says
  what will happen ("Use oil can on cold brass lamp").
- **A story puzzle, not combinatorics:** oil first, then the spare wick from
  the sea chest (the brass key is in your pocket), then one spark from the
  flint striker. Wrong orders get story answers, not dead ends.
- **An NPC who remembers:** Tomas notices the oil ("You remembered the oil.
  Your father never did."), steadies you at the wick ("One spark, Pip. Make
  it count."), and answers the lit lamp.
- **Click to walk:** Pip walks to what you click, then acts. Examine with
  **E**, continue dialogue with **Space**, restart with **R**.
- **A painted cottage:** hearth fire, rain on the window, Kestrel offshore,
  tide table, keeper's shelf — and a dawn candle that fills as you work.
- **Generated sound:** rain, hearth hush, pour, chest, spark and Kestrel's
  answering horn, all WebAudio, no files.

## Run it

Open `game/index.html` in a desktop browser, or serve the folder:

```
node serve.ts   # then http://localhost:8080
```

`node main.ts` copies `game/` and `screenshots/` to `/output` (or
`$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json`.

## Source layout

One job per file under `game/src/`: `config` (tables), `scene` (painted
cottage), `character` (Pip + Tomas), `dialogue` (lines + memory),
`inventory` (strip + item icons), `puzzles` (oil → wick → spark),
`cursor` (labels + verb cursor), `audio` (generated sound), `render`
(HUD/dialogue/title/ending), `shots` (staged screenshots), `main`
(click-to-walk loop).

MIT licensed. An original story — no commercial game material.
