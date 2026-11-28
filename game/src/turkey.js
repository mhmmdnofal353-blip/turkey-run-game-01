// Biscuit the turkey: running physics, jump/duck/hide states, and the
// hand-drawn bird herself — fanned tail, wattle, sprinting legs.

export function createTurkey() {
  return {
    x: 210,
    y: 452, // feet on the ground line
    vy: 0,
    ducking: false,
    hidden: false,
    invincible: 0,
    legPhase: 0,
    blink: 0,
  };
}

const GRAVITY = 2400;
const JUMP_V = -880;

export function turkeyBox(t) {
  const h = t.ducking ? 34 : 58;
  return { x: t.x - 26, y: t.y - h, w: 58, h };
}

export function updateTurkey(game, input, dt, audio) {
  const t = game.turkey;
  const onGround = t.y >= 452;

  t.ducking = input.held('duck') && onGround;
  t.hidden = t.ducking && game.world.inHaystack;

  if (input.pressed('jump') && onGround && !t.ducking) {
    t.vy = JUMP_V;
    audio.jump();
  }
  t.vy += GRAVITY * dt;
  t.y += t.vy * dt;
  if (t.y > 452) {
    t.y = 452;
    t.vy = 0;
  }

  if (t.y >= 452 && !t.hidden) t.legPhase += dt * (10 + game.speed * 0.02);
  if (t.invincible > 0) t.invincible -= dt;
  t.blink = (t.blink + dt) % 3.4;
}

export function drawTurkey(ctx, game) {
  const t = game.turkey;
  if (t.invincible > 0 && Math.floor(game.time * 14) % 2 === 0) ctx.globalAlpha = 0.45;

  const air = t.y < 452;
  const squash = t.ducking ? 0.62 : 1;
  ctx.save();
  ctx.translate(t.x, t.y);
  ctx.scale(1, squash);

  // tail fan
  const fanColors = ['#8a4b1d', '#b0621f', '#d98a2b', '#b0621f', '#8a4b1d'];
  ctx.save();
  ctx.translate(-18, -6);
  for (let i = 0; i < 5; i++) {
    const a = -1.35 + i * 0.25;
    ctx.save();
    ctx.rotate(a);
    ctx.fillStyle = fanColors[i];
    ctx.beginPath();
    ctx.ellipse(0, -30, 9, 27, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5d3212';
    ctx.beginPath();
    ctx.ellipse(0, -50, 6, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // legs
  ctx.strokeStyle = '#e0a32e';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  const swing = air ? 0.5 : Math.sin(t.legPhase) * 0.7;
  for (const s of [1, -1]) {
    ctx.beginPath();
    ctx.moveTo(2, -14);
    ctx.lineTo(2 + swing * s * 12, air ? -4 : 0);
    ctx.stroke();
  }

  // body
  const bodyGrad = ctx.createLinearGradient(0, -62, 0, -8);
  bodyGrad.addColorStop(0, '#a35a24');
  bodyGrad.addColorStop(1, '#7c3f16');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.ellipse(0, -32, 30, 24, -0.12, 0, Math.PI * 2);
  ctx.fill();
  // wing
  ctx.fillStyle = '#8a4b1d';
  ctx.beginPath();
  ctx.ellipse(-4, -30, 17, 12, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#5d3212';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(-4, -30, 17, 12, -0.3, 0.4, 2.4);
  ctx.stroke();

  // neck and head
  ctx.strokeStyle = '#7c3f16';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(20, -44);
  ctx.quadraticCurveTo(30, -58, 31, -66);
  ctx.stroke();
  ctx.fillStyle = '#5b7fa6';
  ctx.beginPath();
  ctx.arc(33, -70, 10, 0, Math.PI * 2);
  ctx.fill();
  // wattle
  ctx.fillStyle = '#c73e2e';
  ctx.beginPath();
  ctx.ellipse(38, -60, 4, 8, 0.2, 0, Math.PI * 2);
  ctx.fill();
  // beak
  ctx.fillStyle = '#e0a32e';
  ctx.beginPath();
  ctx.moveTo(41, -72);
  ctx.lineTo(54, -68);
  ctx.lineTo(41, -64);
  ctx.closePath();
  ctx.fill();
  // eye
  const worried = game.farmer.gap < 35;
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(35, -73, 4.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1d1206';
  ctx.beginPath();
  ctx.arc(36.5, -73, worried ? 2.6 : 2, 0, Math.PI * 2);
  ctx.fill();
  if (t.blink > 3.25) {
    ctx.strokeStyle = '#1d1206';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(31, -73);
    ctx.lineTo(39, -73);
    ctx.stroke();
  }

  ctx.restore();
  ctx.globalAlpha = 1;
}
