// Farmer Gus: chases with a net, searches when Biscuit hides in a haystack,
// and corners her when the gap meter empties.

export function createFarmer() {
  return {
    gap: 62, // 0..100 — how far behind the turkey Gus is
    state: 'chase', // chase | search
    searchTime: 0,
    legPhase: 0,
    netSwing: 0,
  };
}

export function updateFarmer(game, dt, audio) {
  const f = game.farmer;
  const t = game.turkey;

  if (t.hidden) {
    if (f.state !== 'search') {
      f.state = 'search';
      f.searchTime = 2.4;
    }
    f.searchTime -= dt;
    f.gap = Math.min(100, f.gap + 14 * dt);
    if (f.searchTime <= 0) f.state = 'chase';
  } else {
    f.state = 'chase';
    // Gus gains slowly on clean ground, faster when Biscuit is slowed.
    const gain = game.world.slowed ? 7.5 : 2.1 + game.stageIndex * 0.7;
    f.gap = Math.max(0, f.gap - gain * dt);
  }

  f.legPhase += dt * (f.state === 'chase' ? 11 : 3);
  f.netSwing += dt * (f.gap < 30 ? 9 : 4);
  if (f.gap < 22 && Math.random() < dt * 0.5) audio.shout();
}

export function farmerX(game) {
  // Gap 100 -> off-screen left; gap 0 -> right on top of the turkey.
  return game.turkey.x - 90 - game.farmer.gap * 2.6;
}

export function drawFarmer(ctx, game) {
  const f = game.farmer;
  const x = farmerX(game);
  if (x < -140) return;
  const y = 452;
  ctx.save();
  ctx.translate(x, y);

  const run = f.state === 'chase';
  const swing = run ? Math.sin(f.legPhase) * 0.65 : Math.sin(f.legPhase) * 0.12;

  // legs (overalls)
  ctx.strokeStyle = '#33506e';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  for (const s of [1, -1]) {
    ctx.beginPath();
    ctx.moveTo(0, -44);
    ctx.lineTo(swing * s * 16, 0);
    ctx.stroke();
  }
  // boots
  ctx.fillStyle = '#3a2410';
  ctx.fillRect(swing * 16 - 4, -6, 16, 6);
  ctx.fillRect(-swing * 16 - 4, -6, 16, 6);

  // torso: plaid shirt + overall bib
  ctx.fillStyle = '#b8433a';
  ctx.beginPath();
  ctx.ellipse(0, -66, 17, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#33506e';
  ctx.fillRect(-12, -74, 24, 26);
  ctx.fillStyle = '#e8b13c';
  ctx.fillRect(-9, -70, 4, 4);
  ctx.fillRect(5, -70, 4, 4);

  // arm + net
  const armA = -0.5 + Math.sin(f.netSwing) * (f.gap < 30 ? 0.45 : 0.18);
  ctx.strokeStyle = '#b8433a';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(10, -78);
  ctx.lineTo(10 + Math.cos(armA) * 30, -78 + Math.sin(armA) * 30);
  ctx.stroke();
  const hx = 10 + Math.cos(armA) * 30;
  const hy = -78 + Math.sin(armA) * 30;
  ctx.strokeStyle = '#7a5a33';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(hx, hy);
  ctx.lineTo(hx + 34, hy - 20);
  ctx.stroke();
  ctx.strokeStyle = '#d8d2c4';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(hx + 52, hy - 28, 22, 15, -0.4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(hx + 36, hy - 36);
  ctx.lineTo(hx + 68, hy - 20);
  ctx.moveTo(hx + 44, hy - 42);
  ctx.lineTo(hx + 60, hy - 14);
  ctx.stroke();

  // head
  ctx.fillStyle = '#e8b58a';
  ctx.beginPath();
  ctx.arc(2, -100, 13, 0, Math.PI * 2);
  ctx.fill();
  // beard
  ctx.fillStyle = '#d8d2c4';
  ctx.beginPath();
  ctx.ellipse(6, -90, 10, 8, 0, 0, Math.PI);
  ctx.fill();
  // straw hat
  ctx.fillStyle = '#e0c05a';
  ctx.fillRect(-16, -112, 36, 5);
  ctx.beginPath();
  ctx.ellipse(2, -112, 12, 8, 0, Math.PI, 0);
  ctx.fill();
  // eye: searching looks around
  const look = f.state === 'search' ? Math.sin(game.time * 3) * 3 : 3;
  ctx.fillStyle = '#1d1206';
  ctx.beginPath();
  ctx.arc(7 + look, -102, 2, 0, Math.PI * 2);
  ctx.fill();

  if (f.state === 'search') {
    ctx.fillStyle = '#fff8e6';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText('?', 20, -118);
  } else if (f.gap < 30) {
    ctx.fillStyle = '#c73e2e';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText('!', 20, -118);
  }

  ctx.restore();
}
