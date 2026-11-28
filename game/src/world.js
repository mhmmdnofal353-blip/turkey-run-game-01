// The three escape stages — farmyard, barn, kitchen — with their obstacles:
// fences and hay bales to jump, swinging carving knives to duck, oven doors
// to clear, puddles that slow Biscuit down, corn to gobble, and haystacks
// to hide in while Farmer Gus searches.

import { turkeyBox } from './turkey.js';

export const STAGES = [
  { name: 'The Farmyard', banner: 'Stage 2 — Through the Barn!', goal: 700, speed: 300, theme: 'farm' },
  { name: 'The Barn', banner: 'Stage 3 — Into the Kitchen!', goal: 800, speed: 355, theme: 'barn' },
  { name: 'The Kitchen', banner: '', goal: 850, speed: 415, theme: 'kitchen' },
];

const GROUND = 452;

export function createWorld(stageIndex) {
  return {
    stageIndex,
    items: [],
    spawnIn: 1.1,
    scroll: 0,
    slowed: false,
    inHaystack: false,
  };
}

function pickKind(stageIndex) {
  const r = Math.random();
  if (stageIndex === 2) {
    if (r < 0.3) return 'oven';
    if (r < 0.55) return 'knife';
    if (r < 0.7) return 'crate';
    if (r < 0.85) return 'corn';
    return 'haystack';
  }
  if (r < 0.28) return stageIndex === 0 ? 'fence' : 'bale';
  if (r < 0.46) return 'knife';
  if (r < 0.58) return 'puddle';
  if (r < 0.74) return 'corn';
  if (r < 0.88) return 'haystack';
  return stageIndex === 0 ? 'crate' : 'bale';
}

function spawn(world) {
  const kind = pickKind(world.stageIndex);
  const item = { kind, x: 1020, passed: false, phase: Math.random() * 6.28 };
  if (kind === 'corn') item.y = GROUND - 70 - Math.random() * 60;
  world.items.push(item);
}

function itemBox(item) {
  switch (item.kind) {
    case 'fence': return { x: item.x - 8, y: GROUND - 52, w: 18, h: 52 };
    case 'bale': return { x: item.x - 26, y: GROUND - 44, w: 52, h: 44 };
    case 'crate': return { x: item.x - 22, y: GROUND - 46, w: 46, h: 46 };
    case 'oven': return { x: item.x - 30, y: GROUND - 62, w: 62, h: 62 };
    case 'knife': return { x: item.x - 10, y: GROUND - 96, w: 22, h: 44 };
    case 'puddle': return { x: item.x - 34, y: GROUND - 8, w: 70, h: 10 };
    case 'corn': return { x: item.x - 14, y: item.y - 16, w: 28, h: 32 };
    case 'haystack': return { x: item.x - 40, y: GROUND - 70, w: 82, h: 70 };
    default: return { x: item.x, y: GROUND, w: 10, h: 10 };
  }
}

function overlaps(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export function updateWorld(game, dt, run, fx) {
  const world = game.world;
  world.scroll += run;
  world.slowed = false;
  world.inHaystack = false;

  world.spawnIn -= dt;
  if (world.spawnIn <= 0) {
    spawn(world);
    world.spawnIn = 0.85 + Math.random() * 0.9 - world.stageIndex * 0.08;
  }

  const box = turkeyBox(game.turkey);
  for (const item of world.items) {
    item.x -= run;
    const ib = itemBox(item);

    if (item.kind === 'haystack' && overlaps(box, ib)) world.inHaystack = true;
    if (item.kind === 'puddle' && overlaps(box, ib) && game.turkey.y >= GROUND) {
      world.slowed = true;
      if (Math.random() < dt * 6) fx.burst(game.turkey.x, GROUND - 4, '#7fa8c9', 2);
    }

    if (!item.passed && item.x < game.turkey.x - 40) {
      item.passed = true;
      if (item.kind !== 'corn' && item.kind !== 'haystack' && item.kind !== 'puddle') {
        game.score += 10;
        game.farmer.gap = Math.min(100, game.farmer.gap + 3);
        if (fx.onPass) fx.onPass(item.kind);
      }
    }

    if (overlaps(box, ib)) {
      if (item.kind === 'corn') {
        item.x = -9999;
        game.corn += 1;
        game.score += 25;
        game.farmer.gap = Math.min(100, game.farmer.gap + 4);
        fx.burst(game.turkey.x + 20, game.turkey.y - 50, '#f2c53d', 7);
        fx.audio.corn();
      } else if (['fence', 'bale', 'crate'].includes(item.kind)) {
        item.x = -9999;
        fx.loseFeather('Ouch! Watch the fences!');
      } else if (item.kind === 'oven') {
        item.x = -9999;
        fx.loseFeather('Too close to the oven!');
      } else if (item.kind === 'knife' && !game.turkey.ducking) {
        item.x = -9999;
        fx.loseFeather('Duck under the carving knife!');
      }
    }
  }
  world.items = world.items.filter((i) => i.x > -120);
}

function drawFence(ctx, x) {
  ctx.fillStyle = '#8a5a33';
  ctx.fillRect(x - 5, GROUND - 56, 10, 56);
  ctx.fillRect(x - 16, GROUND - 48, 34, 7);
  ctx.fillRect(x - 16, GROUND - 26, 34, 7);
}

function drawBale(ctx, x) {
  ctx.fillStyle = '#e0b84e';
  ctx.beginPath();
  ctx.ellipse(x, GROUND - 22, 27, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#b98f2e';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(x, GROUND - 22, 17, 13, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(x, GROUND - 22, 7, 5, 0, 0, Math.PI * 2);
  ctx.stroke();
}

function drawCrate(ctx, x) {
  ctx.fillStyle = '#a4713a';
  ctx.fillRect(x - 23, GROUND - 46, 46, 46);
  ctx.strokeStyle = '#6e451c';
  ctx.lineWidth = 3;
  ctx.strokeRect(x - 23, GROUND - 46, 46, 46);
  ctx.beginPath();
  ctx.moveTo(x - 23, GROUND - 46);
  ctx.lineTo(x + 23, GROUND);
  ctx.moveTo(x + 23, GROUND - 46);
  ctx.lineTo(x - 23, GROUND);
  ctx.stroke();
}

function drawOven(ctx, x, time) {
  ctx.fillStyle = '#4a4a52';
  ctx.fillRect(x - 32, GROUND - 66, 64, 66);
  ctx.fillStyle = '#2c2c33';
  ctx.fillRect(x - 24, GROUND - 56, 48, 34);
  const flick = 0.75 + Math.sin(time * 11 + x) * 0.25;
  ctx.fillStyle = `rgba(242, 120, 40, ${flick})`;
  ctx.beginPath();
  ctx.moveTo(x - 16, GROUND - 22);
  ctx.quadraticCurveTo(x - 6, GROUND - 44, x, GROUND - 30);
  ctx.quadraticCurveTo(x + 7, GROUND - 46, x + 16, GROUND - 22);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8b13c';
  ctx.beginPath();
  ctx.moveTo(x - 8, GROUND - 22);
  ctx.quadraticCurveTo(x, GROUND - 36, x + 8, GROUND - 22);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c9c9d2';
  ctx.fillRect(x - 26, GROUND - 64, 52, 5);
}

function drawKnife(ctx, item, time) {
  const swing = Math.sin(time * 3.2 + item.phase) * 0.35;
  ctx.save();
  ctx.translate(item.x, GROUND - 150);
  ctx.rotate(swing);
  ctx.strokeStyle = '#6e451c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, -40);
  ctx.lineTo(0, 0);
  ctx.stroke();
  // blade
  ctx.fillStyle = '#dfe6ee';
  ctx.beginPath();
  ctx.moveTo(-6, 0);
  ctx.lineTo(8, 0);
  ctx.lineTo(4, 44);
  ctx.quadraticCurveTo(-2, 54, -6, 44);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#9fb2c4';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  // handle
  ctx.fillStyle = '#5d3212';
  ctx.fillRect(-5, -14, 10, 15);
  ctx.restore();
}

function drawPuddle(ctx, x) {
  ctx.fillStyle = '#7fa8c9';
  ctx.beginPath();
  ctx.ellipse(x, GROUND - 3, 36, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#a8c8e2';
  ctx.beginPath();
  ctx.ellipse(x - 10, GROUND - 5, 14, 3, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawCorn(ctx, item, time) {
  const bob = Math.sin(time * 4 + item.phase) * 4;
  ctx.save();
  ctx.translate(item.x, item.y + bob);
  ctx.fillStyle = '#f2c53d';
  ctx.beginPath();
  ctx.ellipse(0, 0, 9, 15, 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c79a1e';
  ctx.lineWidth = 1.5;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 5 - 2, -12);
    ctx.lineTo(i * 5 + 2, 12);
    ctx.stroke();
  }
  ctx.fillStyle = '#5d8a3c';
  ctx.beginPath();
  ctx.moveTo(-6, 10);
  ctx.quadraticCurveTo(-16, 18, -10, 24);
  ctx.quadraticCurveTo(-4, 18, 0, 14);
  ctx.quadraticCurveTo(4, 18, 10, 24);
  ctx.quadraticCurveTo(16, 18, 6, 10);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawHaystack(ctx, x, hiding) {
  ctx.fillStyle = '#e8c85a';
  ctx.beginPath();
  ctx.moveTo(x - 44, GROUND);
  ctx.quadraticCurveTo(x - 30, GROUND - 74, x, GROUND - 78);
  ctx.quadraticCurveTo(x + 32, GROUND - 72, x + 44, GROUND);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#c49a2e';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(x - 34 + i * 6, GROUND - 8 - i * 12);
    ctx.quadraticCurveTo(x, GROUND - 20 - i * 13, x + 34 - i * 6, GROUND - 8 - i * 12);
    ctx.stroke();
  }
  if (hiding) {
    ctx.fillStyle = '#7c5a10';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('hidden!', x, GROUND - 88);
    ctx.textAlign = 'left';
  }
}

export function drawWorld(ctx, game) {
  for (const item of game.world.items) {
    switch (item.kind) {
      case 'fence': drawFence(ctx, item.x); break;
      case 'bale': drawBale(ctx, item.x); break;
      case 'crate': drawCrate(ctx, item.x); break;
      case 'oven': drawOven(ctx, item.x, game.time); break;
      case 'knife': drawKnife(ctx, item, game.time); break;
      case 'puddle': drawPuddle(ctx, item.x); break;
      case 'corn': drawCorn(ctx, item, game.time); break;
      case 'haystack': drawHaystack(ctx, item.x, game.turkey.hidden); break;
    }
  }
}
