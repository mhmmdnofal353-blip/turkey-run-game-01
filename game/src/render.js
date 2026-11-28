// Backgrounds for the three stages (autumn farmyard, barn interior, kitchen),
// the HUD with score, feathers, stage progress and the farmer-gap meter,
// and the title, pause and end screens.

import { STAGES } from './world.js';
import { farmerX } from './farmer.js';

const W = 960;
const H = 540;
const GROUND = 452;

function leaves(ctx, scroll, time, color, n, yBase) {
  ctx.fillStyle = color;
  for (let i = 0; i < n; i++) {
    const x = ((i * 173 - scroll * 0.55) % 1100 + 1100) % 1100 - 70;
    const y = yBase + Math.sin(time * 1.3 + i * 1.7) * 14 + (i % 4) * 18;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(time + i);
    ctx.beginPath();
    ctx.ellipse(0, 0, 6, 3.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawFarm(ctx, game) {
  const sky = ctx.createLinearGradient(0, 0, 0, GROUND);
  sky.addColorStop(0, '#f9d976');
  sky.addColorStop(0.65, '#f7b267');
  sky.addColorStop(1, '#e8833a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, GROUND);
  // sun
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath();
  ctx.arc(830, 86, 34, 0, Math.PI * 2);
  ctx.fill();
  // hills
  ctx.fillStyle = '#c96f2e';
  ctx.beginPath();
  ctx.ellipse(180, GROUND, 420, 90, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#b85f24';
  ctx.beginPath();
  ctx.ellipse(760, GROUND, 460, 70, 0, Math.PI, 0);
  ctx.fill();
  // barn silhouette
  const bx = ((640 - game.world.scroll * 0.25) % 1300 + 1300) % 1300 - 170;
  ctx.fillStyle = '#9c3b2e';
  ctx.fillRect(bx, GROUND - 150, 150, 150);
  ctx.beginPath();
  ctx.moveTo(bx - 12, GROUND - 150);
  ctx.lineTo(bx + 75, GROUND - 205);
  ctx.lineTo(bx + 162, GROUND - 150);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7c2d22';
  ctx.fillRect(bx + 55, GROUND - 95, 42, 95);
  ctx.strokeStyle = '#e8dcc3';
  ctx.lineWidth = 4;
  ctx.strokeRect(bx + 55, GROUND - 95, 42, 95);
  // fence line
  ctx.fillStyle = '#8a5a33';
  const off = -(game.world.scroll % 64);
  for (let x = off - 64; x < W + 64; x += 64) {
    ctx.fillRect(x, GROUND - 44, 8, 44);
  }
  ctx.fillRect(0, GROUND - 36, W, 6);
  ctx.fillRect(0, GROUND - 18, W, 6);
  // ground
  ctx.fillStyle = '#a86a2c';
  ctx.fillRect(0, GROUND, W, H - GROUND);
  ctx.fillStyle = '#8a5522';
  const goff = -(game.world.scroll % 90);
  for (let x = goff - 90; x < W + 90; x += 90) ctx.fillRect(x, GROUND + 26, 34, 5);
  leaves(ctx, game.world.scroll, game.time, '#c7532a', 10, 120);
}

function drawBarn(ctx, game) {
  ctx.fillStyle = '#6e451c';
  ctx.fillRect(0, 0, W, GROUND);
  ctx.fillStyle = '#5d3814';
  const off = -(game.world.scroll * 0.4 % 120);
  for (let x = off - 120; x < W + 120; x += 120) ctx.fillRect(x, 0, 10, GROUND);
  // beams
  ctx.fillStyle = '#4a2c0e';
  ctx.fillRect(0, 60, W, 16);
  ctx.fillRect(0, 190, W, 12);
  // window light
  ctx.fillStyle = 'rgba(249, 217, 118, 0.5)';
  const wx = ((420 - game.world.scroll * 0.3) % 1200 + 1200) % 1200 - 120;
  ctx.fillRect(wx, 90, 90, 90);
  ctx.strokeStyle = '#3a2208';
  ctx.lineWidth = 5;
  ctx.strokeRect(wx, 90, 90, 90);
  ctx.beginPath();
  ctx.moveTo(wx + 45, 90);
  ctx.lineTo(wx + 45, 180);
  ctx.moveTo(wx, 135);
  ctx.lineTo(wx + 90, 135);
  ctx.stroke();
  // hay floor
  ctx.fillStyle = '#c9a13c';
  ctx.fillRect(0, GROUND, W, H - GROUND);
  ctx.strokeStyle = '#a87f24';
  ctx.lineWidth = 2;
  const goff = -(game.world.scroll % 70);
  for (let x = goff - 70; x < W + 70; x += 70) {
    ctx.beginPath();
    ctx.moveTo(x, GROUND + 30);
    ctx.lineTo(x + 30, GROUND + 24);
    ctx.stroke();
  }
}

function drawKitchen(ctx, game) {
  ctx.fillStyle = '#e8d9b8';
  ctx.fillRect(0, 0, W, GROUND);
  // tiles
  ctx.strokeStyle = '#cbb98e';
  ctx.lineWidth = 2;
  const off = -(game.world.scroll * 0.35 % 60);
  for (let x = off - 60; x < W + 60; x += 60) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, GROUND - 120);
    ctx.stroke();
  }
  for (let y = 40; y < GROUND - 120; y += 60) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  // hanging pans and knives rail
  ctx.fillStyle = '#6e451c';
  ctx.fillRect(0, 108, W, 8);
  const poff = -(game.world.scroll * 0.5 % 210);
  for (let x = poff - 210; x < W + 210; x += 210) {
    ctx.fillStyle = '#8a8a94';
    ctx.beginPath();
    ctx.arc(x + 60, 150, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x + 56, 112, 8, 18);
    ctx.fillStyle = '#b8433a';
    ctx.beginPath();
    ctx.arc(x + 140, 146, 16, 0, Math.PI * 2);
    ctx.fill();
  }
  // counter
  ctx.fillStyle = '#7a4a22';
  ctx.fillRect(0, GROUND - 118, W, 118);
  ctx.fillStyle = '#96622f';
  ctx.fillRect(0, GROUND - 118, W, 14);
  // floor
  ctx.fillStyle = '#9c7a4a';
  ctx.fillRect(0, GROUND, W, H - GROUND);
  ctx.strokeStyle = '#7c5f36';
  const goff = -(game.world.scroll % 80);
  for (let x = goff - 80; x < W + 80; x += 80) {
    ctx.beginPath();
    ctx.moveTo(x, GROUND);
    ctx.lineTo(x - 18, H);
    ctx.stroke();
  }
}

export function drawBackground(ctx, game) {
  const theme = STAGES[game.stageIndex].theme;
  if (theme === 'farm') drawFarm(ctx, game);
  else if (theme === 'barn') drawBarn(ctx, game);
  else drawKitchen(ctx, game);
}

function panel(ctx, x, y, w, h) {
  ctx.fillStyle = 'rgba(43, 22, 8, 0.82)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.fill();
  ctx.strokeStyle = '#e8b13c';
  ctx.lineWidth = 2;
  ctx.stroke();
}

export function drawHud(ctx, game) {
  const st = STAGES[game.stageIndex];
  panel(ctx, 14, 12, 300, 86);
  ctx.fillStyle = '#ffe9b8';
  ctx.font = 'bold 21px Georgia, serif';
  ctx.fillText(`Score ${Math.floor(game.score)}`, 28, 40);
  ctx.font = '16px Georgia, serif';
  ctx.fillText(`Corn ${game.corn}   ${st.name}`, 28, 64);
  if (game.combo >= 3) {
    ctx.fillStyle = '#f2c53d';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillText(`Combo x${game.combo}`, 190, 64);
    ctx.fillStyle = '#ffe9b8';
  }
  // feathers (lives)
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = i < game.feathers ? '#e8b13c' : 'rgba(232,177,60,0.25)';
    ctx.save();
    ctx.translate(40 + i * 26, 86);
    ctx.rotate(-0.5);
    ctx.beginPath();
    ctx.ellipse(0, 0, 5, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // stage progress
  panel(ctx, 620, 12, 326, 86);
  ctx.fillStyle = '#ffe9b8';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText(`Escape: ${Math.floor(game.distance)} / ${st.goal} m`, 636, 38);
  ctx.fillStyle = 'rgba(255,233,184,0.25)';
  ctx.fillRect(636, 48, 294, 12);
  ctx.fillStyle = '#7fc24a';
  ctx.fillRect(636, 48, 294 * Math.min(1, game.distance / st.goal), 12);
  // farmer gap meter
  ctx.fillStyle = '#ffe9b8';
  ctx.font = '15px Georgia, serif';
  ctx.fillText('Farmer Gus', 636, 82);
  ctx.fillStyle = 'rgba(255,233,184,0.25)';
  ctx.fillRect(720, 72, 210, 11);
  const gap = game.farmer.gap;
  ctx.fillStyle = gap < 30 ? '#e04a3a' : gap < 55 ? '#e8b13c' : '#7fc24a';
  ctx.fillRect(720, 72, 210 * (gap / 100), 11);
  if (game.farmer.state === 'search') {
    ctx.fillStyle = '#ffe9b8';
    ctx.fillText('searching…', 636, 96);
  }
  // spotted warning
  if (gap < 30 && game.mode === 'play') {
    ctx.fillStyle = '#e04a3a';
    ctx.font = 'bold 22px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('GUS IS CLOSE!', W / 2, 44);
    ctx.textAlign = 'left';
  }
  if (game.messageTime > 0 && game.message) {
    ctx.fillStyle = 'rgba(43,22,8,0.85)';
    ctx.font = 'bold 24px Georgia, serif';
    ctx.textAlign = 'center';
    const w = ctx.measureText(game.message).width + 36;
    ctx.beginPath();
    ctx.roundRect(W / 2 - w / 2, 118, w, 40, 10);
    ctx.fill();
    ctx.fillStyle = '#ffe9b8';
    ctx.fillText(game.message, W / 2, 146);
    ctx.textAlign = 'left';
  }
}

export function drawTitle(ctx, game) {
  ctx.fillStyle = 'rgba(43, 22, 8, 0.55)';
  ctx.fillRect(0, 0, W, H);
  panel(ctx, 180, 70, 600, 380);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f2c53d';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.fillText('GOBBLE DASH', W / 2, 150);
  ctx.fillStyle = '#ffe9b8';
  ctx.font = 'italic 21px Georgia, serif';
  ctx.fillText('The Great Thanksgiving Escape', W / 2, 186);
  ctx.font = '17px Georgia, serif';
  ctx.fillText('Biscuit the turkey has escaped the pen on Thanksgiving morning.', W / 2, 228);
  ctx.fillText('Farmer Gus wants her on the table. Run her to the forest!', W / 2, 254);
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.fillText('SPACE / ↑  jump      ↓  duck & hide in haystacks', W / 2, 300);
  ctx.fillText('Dodge fences, oven doors and carving knives. Gobble corn!', W / 2, 330);
  ctx.fillText('Farmyard → Barn → Kitchen → Freedom', W / 2, 360);
  ctx.fillStyle = '#7fc24a';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText('Press SPACE or click to run!', W / 2, 414);
  ctx.textAlign = 'left';
}

export function drawPaused(ctx) {
  ctx.fillStyle = 'rgba(43, 22, 8, 0.6)';
  ctx.fillRect(0, 0, W, H);
  panel(ctx, 320, 200, 320, 130);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe9b8';
  ctx.font = 'bold 32px Georgia, serif';
  ctx.fillText('Paused', W / 2, 252);
  ctx.font = '17px Georgia, serif';
  ctx.fillText('P or SPACE to keep running', W / 2, 292);
  ctx.textAlign = 'left';
}

export function drawEnd(ctx, game) {
  const escaped = game.mode === 'escaped';
  ctx.fillStyle = escaped ? 'rgba(30, 60, 20, 0.55)' : 'rgba(60, 16, 10, 0.6)';
  ctx.fillRect(0, 0, W, H);
  panel(ctx, 230, 120, 500, 300);
  ctx.textAlign = 'center';
  ctx.fillStyle = escaped ? '#a8e063' : '#ff9a8a';
  ctx.font = 'bold 42px Georgia, serif';
  ctx.fillText(escaped ? 'ESCAPED!' : 'CAUGHT!', W / 2, 196);
  ctx.fillStyle = '#ffe9b8';
  ctx.font = '19px Georgia, serif';
  ctx.fillText(
    escaped
      ? 'Biscuit reached the forest. Thanksgiving is saved!'
      : 'Farmer Gus got his turkey after all…',
    W / 2, 238,
  );
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText(`Score ${Math.floor(game.score)}`, W / 2, 286);
  ctx.font = '18px Georgia, serif';
  ctx.fillText(`Distance ${Math.floor(game.totalDistance)} m   Corn ${game.corn}`, W / 2, 318);
  ctx.fillStyle = '#7fc24a';
  ctx.font = 'bold 23px Georgia, serif';
  ctx.fillText('Press SPACE or click to run again', W / 2, 378);
  ctx.textAlign = 'left';
}

export { farmerX };
