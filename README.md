# LAST LIGHT ARCHIVE: spot 137 forgeries across 9 closing galleries before your 6 lamps burn out

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jackrichies/last-light-archive-spot/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jackrichies/last-light-archive-spot/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A spot-the-difference game with an irreversible price: every wrong click
permanently snuffs one of the gallery's 6 lamps and darkens that quarter of
the room in **both** panels, forever. There is no undo. When the lamps are
out, the run ends — even if forgeries remain.

- **9 closing galleries** — Portrait Gallery, Harbour at Dusk, Bakery
  Kitchen, Glasshouse, Night Train Carriage, Lantern Market, Observatory,
  Aquarium Vault, Forbidden Library — each a dense seeded scene of 56 named
  objects, night-teal and brass.
- **137 forgeries** (11+13+14+15+15+16+17+18+18), five ways a copy can lie:
  vanished, recoloured, recounted, reversed, shifted. Later galleries hide
  smaller, subtler lies under a shorter clock.
- **HUD that tells the stakes**: LAMPS x/6, a giant REMAIN counter, FOUND,
  COMBO x1-x5, TIMER, SCORE, and a lantern HINT that reveals one forgery but
  burns 30 seconds and breaks your combo — never free.
- Combo scoring, lamp-and-time completion bonuses, S/A/B/C medals per
  gallery, an atlas of all 9 galleries, and a final Archive Ledger.
- Mouse or keyboard (arrows + Enter, H hint, P pause, R restart, A atlas,
  L ledger, 1-9 enter a gallery). Procedural WebAudio, zero assets, zero
  network: open `game/index.html` and play offline.

## Run

Serve the folder statically and open `game/index.html`, or just open the file
in desktop Chrome. Hand-in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
(Node 22) copies `game/` + `screenshots/` and writes `dossier.json`.

## Source map

- `game/src/galleries.js` — the 9 galleries, palettes, forgery counts
- `game/src/scene-forge.js` — seeded deterministic scene generation
- `game/src/forgery-mutations.js` — the five mutation types
- `game/src/lamp-engine.js` — lamps, dark zones, hint cost, run state
- `game/src/ledger-score.js` — combo, bonuses, medals, accuracy
- `game/src/render.js` — canvas panels, brass markers, HUD, atlas, ledger
- `game/src/sound.js` — procedural WebAudio
- `game/src/main.js` — input, clock, screens, screenshot staging

MIT licensed. Built for the make.fun bounty linked in the badges above.
