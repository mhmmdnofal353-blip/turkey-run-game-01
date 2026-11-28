# Gobble Dash — The Great Thanksgiving Escape

[![Bounty](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/bounty/turkey-run-game-01)
[![Rank](https://make.fun/badge/turkey-run-game-01/mhmmdnofal353-blip/turkey-run-game-01/rank.svg)](https://make.fun/bounty/turkey-run-game-01)
[![Reward](https://make.fun/badge/turkey-run-game-01/mhmmdnofal353-blip/turkey-run-game-01/reward.svg)](https://make.fun/bounty/turkey-run-game-01)

Biscuit the turkey has escaped the pen on Thanksgiving morning, and
Farmer Gus is coming with a net. Run her through the farmyard, the
barn and the kitchen — jumping fences and oven doors, ducking under
swinging carving knives, hiding in haystacks while Gus searches, and
gobbling corn for score — all the way to the forest. Entry for the
make.fun competition
[turkey-run-game-01](https://make.fun/bounty/turkey-run-game-01).

## Playing

- `Space` / `↑` / `W` (or tap the top of the screen) — jump
- `↓` / `S` (or hold the bottom of the screen) — duck; duck inside a
  haystack to hide while Farmer Gus searches
- `P` / `Esc` — pause, `R` / `Space` — restart after caught or escaped

The HUD shows score, corn, feathers (lives), stage progress, and how
close Farmer Gus is. Clean obstacle passes build a combo; every fifth
pays a bonus and buys a little room. Puddles slow Biscuit down and
let Gus gain. Lose all three feathers — or let the gap meter empty —
and Thanksgiving dinner is back on.

## Running it

The game is plain static files under `game/` with no build step and
no network requests. Serve the repository root and open
`game/index.html`, or run `node serve.ts` and open
http://localhost:8080. `node main.ts` (with `MAKEFUN_OUTPUT_DIR` set
locally) copies `game/` and `screenshots/` to the output directory
and writes the make.fun dossier.

## Layout

- `game/src/main.js` — game loop, stages, scoring, combos
- `game/src/turkey.js` — Biscuit's physics and drawing
- `game/src/farmer.js` — Farmer Gus: chase, search, corner
- `game/src/world.js` — stages, obstacles, corn, haystacks
- `game/src/render.js` — backgrounds, HUD, title and end screens
- `game/src/input.js` — keyboard, mouse and touch controls
- `game/src/audio.js` — synthesized WebAudio sound effects
- `game/src/shots.js` — deterministic states for the screenshots
