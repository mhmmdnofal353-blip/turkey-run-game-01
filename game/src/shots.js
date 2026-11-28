// Deterministic screenshot states, selected with ?shot=<name>. Each one
// sets up a real game state (title, mid-escape, kitchen, caught) so the
// maker's screenshots are honest renders of the game itself.

import { createWorld } from './world.js';

export function applyShot(game, params) {
  const shot = params.get('shot');
  if (!shot) return;

  if (shot === 'title') {
    game.mode = 'title';
    game.world.scroll = 300;
    game.world.items = [
      { kind: 'corn', x: 620, y: 380, passed: false, phase: 1 },
      { kind: 'fence', x: 780, passed: false, phase: 0 },
    ];
    game.farmer.gap = 46;
    return;
  }

  if (shot === 'play') {
    game.mode = 'play';
    game.stageIndex = 0;
    game.world = createWorld(0);
    game.world.scroll = 1400;
    game.distance = 312;
    game.totalDistance = 312;
    game.score = 486;
    game.corn = 6;
    game.feathers = 3;
    game.farmer.gap = 34;
    game.turkey.y = 452;
    game.world.items = [
      { kind: 'fence', x: 560, passed: false, phase: 0 },
      { kind: 'corn', x: 680, y: 372, passed: false, phase: 2 },
      { kind: 'knife', x: 820, passed: false, phase: 1 },
      { kind: 'haystack', x: 950, passed: false, phase: 0 },
    ];
    return;
  }

  if (shot === 'kitchen') {
    game.mode = 'play';
    game.stageIndex = 2;
    game.world = createWorld(2);
    game.world.scroll = 2600;
    game.distance = 540;
    game.totalDistance = 2040;
    game.score = 1730;
    game.corn = 14;
    game.feathers = 2;
    game.farmer.gap = 40;
    game.turkey.y = 404;
    game.world.items = [
      { kind: 'oven', x: 540, passed: false, phase: 0 },
      { kind: 'knife', x: 700, passed: false, phase: 3 },
      { kind: 'corn', x: 820, y: 360, passed: false, phase: 1 },
      { kind: 'crate', x: 930, passed: false, phase: 0 },
    ];
    return;
  }

  if (shot === 'end') {
    game.mode = 'escaped';
    game.stageIndex = 2;
    game.world = createWorld(2);
    game.world.scroll = 3200;
    game.distance = 850;
    game.totalDistance = 2350;
    game.score = 2980;
    game.corn = 21;
    game.feathers = 2;
    game.farmer.gap = 72;
    game.world.items = [
      { kind: 'corn', x: 700, y: 370, passed: false, phase: 0 },
    ];
  }
}
