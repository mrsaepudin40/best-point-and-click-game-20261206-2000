// Frame composition: HUD, painted scene, characters, dialogue, inventory.
import { PAL } from './config.js';
import { drawRoom, rr } from './scene.js';
import { drawPip, drawTomas } from './character.js';
import { drawInventory } from './inventory.js';
import { drawHotspotLabels, drawCursor, drawSparks } from './cursor.js';
import { progress } from './puzzles.js';

export function render(c, s, dt) {
  drawRoom(c, s);
  drawTomas(c, s);
  drawPip(c, s);
  drawSparks(c, s, dt);
  if (s.mode !== 'title') drawHotspotLabels(c, s);
  drawHud(c, s);
  drawDialogue(c, s);
  drawInventory(c, s);
  if (s.mode === 'title') drawTitle(c, s);
  if (s.lit && s.mode === 'play') drawEnding(c, s);
  drawCursor(c, s);
}
function drawHud(c, s) {
  const g = c.createLinearGradient(0, 0, 0, 64);
  g.addColorStop(0, '#1d2c42'); g.addColorStop(1, '#122034');
  c.fillStyle = g; c.fillRect(0, 0, 1280, 64);
  c.fillStyle = PAL.gold; c.fillRect(0, 64, 1280, 3);
  c.fillStyle = PAL.gold; c.font = 'bold 21px Georgia'; c.textAlign = 'left';
  c.fillText('🏮 LANTERN OF THE LAST TIDE', 22, 30);
  c.fillStyle = PAL.cream; c.font = 'bold 16px Georgia';
  c.fillText('OBJECTIVE: RELIGHT THE LAMP BEFORE DAWN', 22, 54);
  // progress chips
  progress(s).forEach(([name, done], i) => {
    const x = 600 + i * 132;
    c.fillStyle = done ? '#2e5a2e' : '#26344a'; rr(c, x, 12, 118, 40, 10); c.fill();
    c.strokeStyle = done ? PAL.green : '#5a6d84'; c.lineWidth = 2; rr(c, x, 12, 118, 40, 10); c.stroke();
    c.fillStyle = done ? '#c9f0b8' : PAL.muted; c.font = 'bold 17px Georgia'; c.textAlign = 'center';
    c.fillText((done ? '✓ ' : '○ ') + name, x + 59, 38);
  });
  // dawn candle
  const frac = s.lit ? 1 : Math.min(0.92, 0.18 + s.steps * 0.05 + (s.oil ? 0.18 : 0) + (s.wickIn ? 0.18 : 0));
  c.fillStyle = PAL.cream; c.font = 'bold 14px Georgia'; c.textAlign = 'left';
  c.fillText('🌅 DAWN', 1010, 26);
  c.fillStyle = '#26344a'; rr(c, 1010, 34, 240, 16, 8); c.fill();
  const dg = c.createLinearGradient(1010, 0, 1250, 0);
  dg.addColorStop(0, '#31556e'); dg.addColorStop(1, '#f2b64f');
  c.fillStyle = dg; rr(c, 1010, 34, 240 * frac, 16, 8); c.fill();
  c.fillStyle = PAL.cream; c.font = 'bold 13px Georgia';
  c.fillText(s.lit ? 'KESTREL SAFE' : 'KESTREL DUE AT DAWN', 1090, 26);
}
function drawDialogue(c, s) {
  c.fillStyle = 'rgba(14,22,36,.96)'; c.fillRect(0, 638, 1280, 74);
  c.fillStyle = PAL.gold; c.fillRect(0, 638, 1280, 3);
  // speaker portrait chip
  const isTomas = s.speaker.includes('TOMAS');
  c.fillStyle = isTomas ? PAL.teal : '#e8a93c'; rr(c, 22, 650, 150, 50, 12); c.fill();
  c.fillStyle = isTomas ? PAL.cream : '#17202e'; c.font = 'bold 17px Georgia'; c.textAlign = 'center';
  c.fillText(isTomas ? '🧓 OLD TOMAS' : '🧒 PIP', 97, 682);
  c.fillStyle = PAL.cream; c.font = 'italic bold 25px Georgia'; c.textAlign = 'left';
  c.fillText('“' + s.line + '”', 196, 685);
  c.fillStyle = '#8fa3ba'; c.font = '13px Georgia'; c.textAlign = 'right';
  c.fillText('click a hotspot · Space ▸', 1258, 658);
}
function drawTitle(c, s) {
  c.fillStyle = 'rgba(8,14,26,.55)'; c.fillRect(0, 64, 1280, 574);
  c.textAlign = 'center';
  c.fillStyle = 'rgba(14,22,36,.88)'; rr(c, 250, 120, 780, 330, 24); c.fill();
  c.strokeStyle = PAL.gold; c.lineWidth = 3; rr(c, 250, 120, 780, 330, 24); c.stroke();
  c.fillStyle = PAL.gold; c.font = 'bold 58px Georgia';
  c.fillText('LANTERN OF', 640, 196);
  c.fillText('THE LAST TIDE', 640, 258);
  c.fillStyle = PAL.cream; c.font = 'italic 21px Georgia';
  c.fillText('A point-and-click story in one storm-lit cottage', 640, 300);
  c.font = '18px Georgia'; c.fillStyle = PAL.muted;
  c.fillText('You are Pip, tide-watcher. Old Tomas cannot climb. The lamp is cold,', 640, 340);
  c.fillText('the ship Kestrel rides the dawn tide — oil, wick, spark, in that order.', 640, 368);
  const pulse = 0.75 + Math.sin(s.t * 3) * 0.25;
  c.globalAlpha = pulse; c.fillStyle = PAL.gold; c.font = 'bold 26px Georgia';
  c.fillText('▶  CLICK TO BEGIN', 640, 422); c.globalAlpha = 1;
}
function drawEnding(c, s) {
  c.fillStyle = 'rgba(8,14,26,.38)'; c.fillRect(0, 64, 1280, 574);
  c.textAlign = 'center';
  c.fillStyle = 'rgba(14,22,36,.9)'; rr(c, 84, 138, 548, 224, 24); c.fill();
  c.strokeStyle = PAL.gold; c.lineWidth = 3; rr(c, 84, 138, 548, 224, 24); c.stroke();
  c.fillStyle = PAL.gold; c.font = 'bold 42px Georgia';
  c.fillText('THE LAMP IS LIT', 358, 202);
  c.fillStyle = PAL.cream; c.font = 'bold 26px Georgia';
  c.fillText('KESTREL IS SAFE', 358, 244);
  c.font = '17px Georgia'; c.fillStyle = PAL.muted;
  c.fillText('Oil remembered · wick set true · one spark, made to count.', 358, 284);
  c.fillText('Steps taken: ' + s.steps + '   ·   Tomas remembers all of it.', 358, 312);
  c.fillStyle = PAL.gold; c.font = 'bold 20px Georgia';
  c.fillText('Press R or click to play again', 358, 346);
}
