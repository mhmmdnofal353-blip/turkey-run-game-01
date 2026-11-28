// Gobble Dash — The Great Thanksgiving Escape.
// A turkey named Biscuit bolts from the farmyard on Thanksgiving morning.
// Run, jump, duck and hide through the farmyard, the barn and the kitchen
// while Farmer Gus gives chase with a net. Reach the forest to escape.

import { createTurkey, updateTurkey, drawTurkey } from './turkey.js';
import { createFarmer, updateFarmer, drawFarmer } from './farmer.js';
import { createWorld, updateWorld, drawWorld, STAGES } from './world.js';
import { drawBackground, drawHud, drawTitle, drawEnd, drawPaused } from './render.js';
import { createInput } from './input.js';
import { createAudio } from './audio.js';
import { applyShot } from './shots.js';

export const VIEW_W = 960;
export const VIEW_H = 540;
export const GROUND_Y = 452;

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const input = createInput(canvas);
const audio = createAudio();

export function createGame() {
  return {
    mode: 'title', // title | play | paused | caught | escaped
    time: 0,
    stageIndex: 0,
    distance: 0, // metres run in the current stage
    totalDistance: 0,
    score: 0,
    corn: 0,
    combo: 0,
    bestCombo: 0,
    feathers: 3,
    speed: 0,
    shake: 0,
    flash: 0,
    message: '',
    messageTime: 0,
    turkey: createTurkey(),
    farmer: createFarmer(),
    world: createWorld(0),
    particles: [],
  };
}

let game = createGame();
applyShot(game, new URLSearchParams(location.search));

function startRun() {
  game = createGame();
  game.mode = 'play';
  audio.start();
  audio.gobble();
}

function stage() {
  return STAGES[game.stageIndex];
}

function say(text) {
  game.message = text;
  game.messageTime = 2.2;
}

function burst(x, y, color, n) {
  for (let i = 0; i < n; i++) {
    game.particles.push({
      x, y,
      vx: (Math.random() - 0.5) * 260,
      vy: -Math.random() * 220 - 40,
      life: 0.5 + Math.random() * 0.5,
      color,
      size: 2 + Math.random() * 4,
    });
  }
}

function loseFeather(why) {
  if (game.turkey.invincible > 0) return;
  game.combo = 0;
  game.feathers -= 1;
  game.turkey.invincible = 1.2;
  game.shake = 0.35;
  game.flash = 0.25;
  game.farmer.gap = Math.max(0, game.farmer.gap - 26);
  burst(game.turkey.x, game.turkey.y - 30, '#e8dcc3', 10);
  audio.hurt();
  if (game.feathers <= 0) {
    game.mode = 'caught';
    audio.caught();
  } else {
    say(why);
  }
}

function updatePlay(dt) {
  const st = stage();
  game.time += dt;
  game.speed = st.speed + Math.min(90, game.distance * 0.05);
  const run = game.speed * dt;
  game.distance += run / 12;
  game.totalDistance += run / 12;
  game.score += run / 12;

  updateTurkey(game, input, dt, audio);
  updateWorld(game, dt, run, {
    loseFeather,
    burst,
    say,
    audio,
    onPass(kind) {
      // Clean obstacle passes build a combo; every fifth pays a bonus and
      // buys Biscuit a little more room from Farmer Gus.
      game.combo += 1;
      game.bestCombo = Math.max(game.bestCombo, game.combo);
      if (game.combo % 5 === 0) {
        game.score += 50;
        game.farmer.gap = Math.min(100, game.farmer.gap + 6);
        say(`Combo x${game.combo}! +50`);
        audio.corn();
      }
    },
  });
  updateFarmer(game, dt, audio);

  if (game.farmer.gap <= 0 && game.mode === 'play') {
    game.mode = 'caught';
    audio.caught();
  }

  if (game.distance >= st.goal && game.mode === 'play') {
    if (game.stageIndex >= STAGES.length - 1) {
      game.mode = 'escaped';
      game.score += 500;
      audio.win();
    } else {
      game.stageIndex += 1;
      game.distance = 0;
      game.world = createWorld(game.stageIndex);
      game.farmer.gap = Math.min(100, game.farmer.gap + 25);
      game.feathers = Math.min(3, game.feathers + 1);
      say(stage().banner);
      audio.stage();
    }
  }

  for (const p of game.particles) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 520 * dt;
    p.life -= dt;
  }
  game.particles = game.particles.filter((p) => p.life > 0);
  if (game.shake > 0) game.shake -= dt;
  if (game.flash > 0) game.flash -= dt;
  if (game.messageTime > 0) game.messageTime -= dt;
}

function draw() {
  ctx.save();
  if (game.shake > 0) {
    ctx.translate((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 8);
  }
  drawBackground(ctx, game);
  drawWorld(ctx, game);
  drawFarmer(ctx, game);
  drawTurkey(ctx, game);
  for (const p of game.particles) {
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 2));
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.restore();

  if (game.flash > 0) {
    ctx.fillStyle = `rgba(190, 30, 20, ${game.flash * 0.9})`;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }

  if (game.mode === 'title') drawTitle(ctx, game);
  else {
    drawHud(ctx, game);
    if (game.mode === 'paused') drawPaused(ctx, game);
    if (game.mode === 'caught' || game.mode === 'escaped') drawEnd(ctx, game);
  }
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.033, (now - last) / 1000);
  last = now;

  if (input.pressed('start')) {
    if (game.mode === 'title' || game.mode === 'caught' || game.mode === 'escaped') startRun();
    else if (game.mode === 'paused') game.mode = 'play';
  }
  if (input.pressed('pause')) {
    if (game.mode === 'play') game.mode = 'paused';
    else if (game.mode === 'paused') game.mode = 'play';
  }
  if (game.mode === 'play') updatePlay(dt);
  else game.time += dt;

  draw();
  input.endFrame();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
